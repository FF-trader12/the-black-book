"""Paragi Ltd command dashboard."""

import hashlib
import hmac
import logging
import os
import secrets
from datetime import timedelta
from functools import wraps

from flask import Flask, Response, abort, current_app, jsonify, redirect, render_template, request, session, url_for
from werkzeug.middleware.proxy_fix import ProxyFix

from .lockout import Lockout

from . import accounts, sources

VERSION = "1.0.0"
log = logging.getLogger("paragi")

MAX_FAILS = 5
LOCKOUT_SECONDS = 15 * 60


def create_app(config=None):
    app = Flask(__name__)
    secret = os.getenv("SECRET_KEY", "").strip()
    if not secret:
        # Fall back to a key derived from the admin password so every worker
        # agrees on it (a random key per worker would break logins).
        pw = os.getenv("ADMIN_PASSWORD_HASH", "") or os.getenv("ADMIN_PASSWORD", "")
        if pw:
            log.warning("SECRET_KEY is not set; deriving one from the admin password. Set SECRET_KEY in Render.")
            secret = hashlib.sha256(b"paragi-session-key:" + pw.encode()).hexdigest()
        else:
            secret = secrets.token_hex(32)
    app.config.update(
        SECRET_KEY=secret,
        SESSION_COOKIE_HTTPONLY=True,
        SESSION_COOKIE_SAMESITE="Lax",
        SESSION_COOKIE_SECURE=os.getenv("PARAGI_INSECURE_COOKIES", "") != "1",
        SESSION_COOKIE_NAME="paragi_session",
        PERMANENT_SESSION_LIFETIME=timedelta(hours=12),
    )
    if config:
        app.config.update(config)

    # Render's proxy appends the real visitor address to X-Forwarded-For. Only trust that many hops from the right:
    # the left-most value is whatever the visitor typed, so it must never decide who gets locked out.
    try:
        hops = max(0, int(os.getenv("PARAGI_PROXY_HOPS", "1")))
    except ValueError:
        hops = 1
    if hops:
        app.wsgi_app = ProxyFix(app.wsgi_app, x_for=hops, x_proto=hops)

    # Failed logins are counted in one file shared by every gunicorn worker on the machine.
    lockout = app.config.get("LOCKOUT") or Lockout(max_fails=MAX_FAILS, window=LOCKOUT_SECONDS)

    def client_ip():
        return request.remote_addr or "?"

    def locked_out(ip):
        return lockout.locked(ip)

    def record_fail(ip):
        lockout.fail(ip)

    def login_configured():
        return accounts.owner_configured()

    def csrf_token():
        if "csrf" not in session:
            session["csrf"] = secrets.token_urlsafe(32)
        return session["csrf"]

    def check_csrf():
        sent = request.form.get("csrf", "")
        if not sent or not hmac.compare_digest(sent, session.get("csrf", "")):
            abort(400)

    app.jinja_env.globals["csrf_token"] = csrf_token
    # Other Paragi tools (e.g. the Paragi HQ blueprint) get a top-bar link when registered.
    app.jinja_env.globals["has_blueprint"] = lambda name: name in current_app.blueprints

    @app.before_request
    def refresh_account():
        # Every request re-checks the signed-in admin against the current settings, so removing someone from
        # PARAGI_USERS (or changing what they can see) takes effect at once, not when their cookie runs out.
        if not session.get("admin"):
            return
        name = session.get("user") or accounts.owner_name()  # sessions from before multi-admin are the owner's
        acct = accounts.find(name)
        if acct is None or (session.get("role", "owner") == "owner") != (acct["role"] == "owner"):
            session.clear()
            return
        session["user"], session["role"] = acct["name"], acct["role"]

    def require_login(view, money=False):
        @wraps(view)
        def wrapped(*args, **kwargs):
            if not session.get("admin"):
                if request.path.startswith("/api/"):
                    return jsonify(error="login required"), 401
                return redirect(url_for("login"))
            if money and not accounts.sees_money(session.get("role")):
                if request.path.startswith("/api/"):
                    return jsonify(error="your login doesn't include the money figures"), 403
                return redirect(url_for("hq.page") if has_hq() else url_for("login"))
            return view(*args, **kwargs)
        return wrapped

    def require_money(view):
        return require_login(view, money=True)

    def require_owner(view):
        @wraps(view)
        def wrapped(*args, **kwargs):
            if not session.get("admin"):
                return redirect(url_for("login"))
            if session.get("role") != "owner":
                abort(403)
            return view(*args, **kwargs)
        return wrapped

    @app.after_request
    def security_headers(resp):
        resp.headers["X-Frame-Options"] = "DENY"
        resp.headers["X-Content-Type-Options"] = "nosniff"
        resp.headers["Referrer-Policy"] = "no-referrer"
        resp.headers["X-Robots-Tag"] = "noindex, nofollow"
        resp.headers["Content-Security-Policy"] = (
            "default-src 'self'; img-src 'self' data:; style-src 'self'; script-src 'self'; "
            "connect-src 'self'; frame-ancestors 'none'; base-uri 'none'; form-action 'self'"
        )
        if request.path != "/health" and not request.path.startswith("/static/"):
            resp.headers["Cache-Control"] = "no-store"
        return resp

    def has_hq():
        return "hq.page" in current_app.view_functions

    @app.route("/login", methods=["GET", "POST"])
    def login():
        # When Paragi HQ is installed it shows its own login card and posts here
        # with from=hq; login.html is the fallback.
        from_hq = request.form.get("from") == "hq" and has_hq()
        error, code = None, None
        if not login_configured():
            error = "Login isn't set up yet. Add ADMIN_PASSWORD in Render's environment settings."
        elif request.method == "GET":
            if has_hq():
                return redirect(url_for("hq.page"))
        else:
            check_csrf()
            ip = client_ip()
            if locked_out(ip):
                error, code = "Too many tries. Wait 15 minutes and try again.", "locked"
            elif (acct := accounts.check(request.form.get("username", ""), request.form.get("password", ""))):
                session.clear()
                session.permanent = True
                session["admin"] = True
                session["user"], session["role"] = acct["name"], acct["role"]
                return redirect(url_for("hq.page" if has_hq() else "dashboard"))
            else:
                record_fail(ip)
                error, code = "That username or password isn't right.", "1"
            if from_hq:
                return redirect(url_for("hq.page", err=code))
        return render_template("login.html", error=error, configured=login_configured()), (401 if error and request.method == "POST" else 200)

    @app.route("/logout", methods=["POST"])
    def logout():
        check_csrf()
        session.clear()
        if request.form.get("from") == "lock" and has_hq():
            # Lock = signed out, then HQ's standby screen until the password is entered again.
            return redirect(url_for("hq.page", standby="1"))
        return redirect(url_for("login"))

    @app.route("/")
    @require_money
    def dashboard():
        # Owner (2 Dec 2026): once logged in it is only Paragi HQ.
        if has_hq():
            return redirect(url_for("hq.page"))
        return render_template("dashboard.html", data=sources.summary(), version=VERSION)

    @app.route("/money")
    @require_money
    def money():
        # The money deck: money in and out per business, this week vs last. Opened from inside Paragi HQ
        # (login still lands on HQ, owner 2 Dec 2026).
        return render_template("dashboard.html", data=sources.summary(), version=VERSION)

    @app.route("/api/summary")
    @require_money
    def api_summary():
        fresh = request.args.get("fresh") == "1"
        return jsonify(sources.summary(use_cache=not fresh))

    @app.route("/admins", methods=["GET", "POST"])
    @require_owner
    def admins():
        """Owner only: add or remove extra admins. Builds the new PARAGI_USERS value to paste into Render; nothing is
        stored here because Render's free disk is wiped on every deploy."""
        users = accounts.extra_users()
        error, new_value, done = None, None, None
        form = {"name": "", "access": "team"}
        if request.method == "POST":
            check_csrf()
            action = request.form.get("action")
            if action == "add":
                form = {"name": request.form.get("name", "").strip(), "access": request.form.get("access", "team")}
                pw = request.form.get("password", "")
                error = accounts.validate_new(form["name"], form["access"], pw, users)
                if not error:
                    line = accounts.entry(form["name"], form["access"], pw)
                    new_value = (accounts.serialise(users) + ";" if users else "") + line
                    done = f"Ready to add {form['name']}."
                    form = {"name": "", "access": "team"}
            elif action == "remove":
                key = request.form.get("name", "").lower()
                if key in users:
                    gone = users.pop(key)["name"]
                    new_value = accounts.serialise(users)
                    done = f"Ready to remove {gone}."
        return render_template("admins.html", users=list(accounts.extra_users().values()), owner=accounts.owner_name(),
                               error=error, new_value=new_value, done=done, form=form)

    @app.route("/health")
    def health():
        # Deliberately says nothing about the businesses.
        return jsonify(ok=True, version=VERSION)

    @app.route("/robots.txt")
    def robots():
        return Response("User-agent: *\nDisallow: /\n", mimetype="text/plain")

    return app
