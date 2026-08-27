import os
from datetime import datetime, timezone
from functools import wraps

import requests
from flask import Flask, request, redirect, url_for, session, flash, jsonify, get_flashed_messages
from flask_sqlalchemy import SQLAlchemy
from werkzeug.security import generate_password_hash, check_password_hash

APP_NAME = "The Black Book of Memes"
VERSION = "0.3.0"

app = Flask(__name__)
app.secret_key = os.getenv("SECRET_KEY", "change-this-in-render")

ADMIN_USERNAME = os.getenv("ADMIN_USERNAME", "admin")
ADMIN_PASSWORD = os.getenv("ADMIN_PASSWORD", "change-me")
STARTING_SOL = float(os.getenv("STARTING_SOL", "100"))
SOLANA_DEVNET_RPC = os.getenv("SOLANA_DEVNET_RPC", "https://api.devnet.solana.com")

DATABASE_URL = os.getenv("DATABASE_URL", "sqlite:///blackbook.db")
if DATABASE_URL.startswith("postgres://"):
    DATABASE_URL = DATABASE_URL.replace("postgres://", "postgresql://", 1)

app.config["SQLALCHEMY_DATABASE_URI"] = DATABASE_URL
app.config["SQLALCHEMY_TRACK_MODIFICATIONS"] = False
db = SQLAlchemy(app)


def utcnow():
    return datetime.now(timezone.utc)


class AdminUser(db.Model):
    id = db.Column(db.Integer, primary_key=True)
    username = db.Column(db.String(80), unique=True, nullable=False)
    password_hash = db.Column(db.String(255), nullable=False)


class BotState(db.Model):
    id = db.Column(db.Integer, primary_key=True)
    mode = db.Column(db.String(20), default="paper", nullable=False)
    scanner_enabled = db.Column(db.Boolean, default=True, nullable=False)
    trader_enabled = db.Column(db.Boolean, default=True, nullable=False)
    new_entries_enabled = db.Column(db.Boolean, default=True, nullable=False)
    starting_sol = db.Column(db.Float, default=100.0, nullable=False)
    cash_sol = db.Column(db.Float, default=100.0, nullable=False)
    realized_pnl_sol = db.Column(db.Float, default=0.0, nullable=False)


class StrategySetting(db.Model):
    id = db.Column(db.Integer, primary_key=True)
    key = db.Column(db.String(100), unique=True, nullable=False)
    value = db.Column(db.String(255), nullable=False)
    category = db.Column(db.String(40), nullable=False)


class WatchToken(db.Model):
    id = db.Column(db.Integer, primary_key=True)
    symbol = db.Column(db.String(40), nullable=False)
    status = db.Column(db.String(30), default="WATCHLIST", nullable=False)
    bbm_score = db.Column(db.Float, default=0.0)
    price_usd = db.Column(db.Float, default=0.0)
    liquidity_usd = db.Column(db.Float, default=0.0)
    volume_1h_usd = db.Column(db.Float, default=0.0)
    age_minutes = db.Column(db.Integer, default=0)
    note = db.Column(db.String(255), nullable=True)


class Position(db.Model):
    id = db.Column(db.Integer, primary_key=True)
    symbol = db.Column(db.String(40), nullable=False, index=True)
    status = db.Column(db.String(20), default="OPEN", nullable=False)
    cost_sol = db.Column(db.Float, default=0.0, nullable=False)
    token_amount = db.Column(db.Float, default=0.0, nullable=False)
    avg_price_sol = db.Column(db.Float, default=0.0, nullable=False)
    current_price_sol = db.Column(db.Float, default=0.0, nullable=False)
    current_layer = db.Column(db.Integer, default=0, nullable=False)
    opened_at = db.Column(db.DateTime(timezone=True), default=utcnow, nullable=False)
    closed_at = db.Column(db.DateTime(timezone=True), nullable=True)
    close_price_sol = db.Column(db.Float, nullable=True)
    realized_pnl_sol = db.Column(db.Float, nullable=True)
    exit_reason = db.Column(db.String(100), nullable=True)


class PositionLayer(db.Model):
    id = db.Column(db.Integer, primary_key=True)
    position_id = db.Column(db.Integer, db.ForeignKey("position.id"), nullable=False)
    layer_number = db.Column(db.Integer, nullable=False)
    reason = db.Column(db.String(100), nullable=False)
    spend_sol = db.Column(db.Float, nullable=False)
    price_sol = db.Column(db.Float, nullable=False)
    token_amount = db.Column(db.Float, nullable=False)
    created_at = db.Column(db.DateTime(timezone=True), default=utcnow, nullable=False)


class SystemEvent(db.Model):
    id = db.Column(db.Integer, primary_key=True)
    level = db.Column(db.String(20), default="INFO", nullable=False)
    category = db.Column(db.String(40), default="SYSTEM", nullable=False)
    message = db.Column(db.String(500), nullable=False)
    created_at = db.Column(db.DateTime(timezone=True), default=utcnow, nullable=False)


DEFAULT_SETTINGS = {
    "entry_size_sol": ("0.10", "entry"),
    "layer_1_drop_pct": ("10", "layers"),
    "layer_1_size_sol": ("0.20", "layers"),
    "layer_2_drop_pct": ("20", "layers"),
    "layer_2_size_sol": ("0.30", "layers"),
    "layer_3_drop_pct": ("35", "layers"),
    "layer_3_size_sol": ("0.50", "layers"),
    "basket_take_profit_pct": ("5", "exit"),
    "max_basket_sol": ("1.10", "risk"),
    "max_open_baskets": ("5", "risk"),
    "max_total_exposure_sol": ("5.50", "risk"),
    "max_daily_loss_sol": ("2.00", "risk"),
    "max_account_drawdown_pct": ("15", "risk"),
    "min_liquidity_usd": ("100000", "scanner"),
    "min_volume_1h_usd": ("250000", "scanner"),
    "min_token_age_minutes": ("30", "scanner"),
    "max_token_age_hours": ("168", "scanner"),
    "min_bbm_score": ("70", "scanner"),
}


STYLE = '''
<style>
:root{--bg:#05080a;--panel:#0d1419;--border:#1c3037;--text:#eef7f7;--muted:#80969d;--green:#66ff7b;--cyan:#3bd9ef;--red:#ff6b73}
*{box-sizing:border-box}
body{margin:0;background:radial-gradient(circle at 50% 0%,#0c2227 0,#05080a 35%);color:var(--text);font-family:Inter,system-ui,-apple-system,BlinkMacSystemFont,"Segoe UI",sans-serif}
.shell{display:grid;grid-template-columns:240px minmax(0,1fr);min-height:100vh}
.sidebar{background:#080d11;border-right:1px solid var(--border);padding:24px 16px}
.brand{display:flex;gap:12px;align-items:center;margin-bottom:28px}.brand strong,.brand span{display:block}.brand span{color:var(--green);font-size:12px;letter-spacing:.14em}
.mark{width:44px;height:44px;border-radius:12px;display:grid;place-items:center;border:1px solid #2c656c;background:#0c171b;color:var(--green);font-weight:900}
nav{display:grid;gap:6px}nav a{color:#b8c8cc;text-decoration:none;padding:11px 12px;border-radius:10px}nav a:hover{background:#101920;color:#fff}.logout{margin-top:18px;color:#ee8b8b!important}
.content{padding:28px;min-width:0}.topbar{display:flex;justify-content:space-between;gap:20px;align-items:center;margin-bottom:20px}.eyebrow{color:var(--green);font-size:11px;letter-spacing:.15em}.topbar h1{margin:5px 0 0;font-size:30px}
.mode{border:1px solid #236445;padding:9px 12px;border-radius:999px;font-size:12px;font-weight:800;background:#0a2114;color:var(--green)}
.status-strip{display:flex;flex-wrap:wrap;gap:18px;background:#0a1014;border:1px solid var(--border);padding:12px 15px;border-radius:12px;margin-bottom:14px;color:var(--muted);font-size:12px}.ok,.positive{color:var(--green)}.bad,.negative{color:var(--red)}
.cards{display:grid;gap:12px;margin-bottom:12px}.cards.four{grid-template-columns:repeat(4,1fr)}.cards.three{grid-template-columns:repeat(3,1fr)}
.card,.panel{background:linear-gradient(180deg,#0f171d,#0a0f13);border:1px solid var(--border);border-radius:16px;padding:18px}.card small{display:block;color:var(--muted);font-size:11px}.card strong{display:block;font-size:23px;margin-top:8px}
.grid{display:grid;gap:12px;margin-bottom:12px}.grid.two{grid-template-columns:1fr 1fr}.grid.three{grid-template-columns:repeat(3,1fr)}
.panel h2{margin:0 0 14px;font-size:17px}.panel-title{display:flex;justify-content:space-between;align-items:center;gap:10px}.panel-title a{color:var(--cyan);text-decoration:none;font-size:13px}
.table-scroll{overflow:auto}table{width:100%;border-collapse:collapse}th,td{text-align:left;padding:11px 8px;border-bottom:1px solid #16242a;font-size:13px;white-space:nowrap}th{color:var(--muted);font-size:10px;text-transform:uppercase}
.muted{color:var(--muted)}.score{display:inline-grid;place-items:center;min-width:34px;padding:4px 7px;border-radius:999px;background:#11261a;color:var(--green);border:1px solid #244c33}
.feed{display:grid;gap:7px}.feed div{display:grid;grid-template-columns:150px 90px 1fr;gap:10px;font-size:12px;color:#b9c8cb;border-bottom:1px solid #122027;padding:7px 0}.feed span{color:var(--muted)}.feed b{color:var(--cyan)}
label{display:block;color:var(--muted);font-size:12px;margin:12px 0 6px}input{width:100%;border:1px solid #223840;background:#070c10;color:#fff;border-radius:10px;padding:11px;font-size:15px}
button{border:1px solid #2e6d4a;background:#102b1c;color:var(--green);border-radius:10px;padding:11px 14px;font-weight:800;cursor:pointer;margin-top:12px}.primary{background:var(--green);color:#061009;border-color:var(--green)}
.callout{border:1px solid #31535c;background:#0b161a;color:#b9ced2;padding:13px 15px;border-radius:12px;margin-bottom:12px}.flash{padding:12px;border-radius:10px;margin-bottom:12px}.flash.success{background:#0d2a19;color:var(--green)}.flash.danger{background:#2c1114;color:#ff9aa0}
.login-wrap{min-height:80vh;display:grid;place-items:center;padding:20px}.login-card{width:min(420px,100%);background:#0d1419;border:1px solid var(--border);border-radius:18px;padding:30px}.login-card h2{text-align:center}.login-card p{text-align:center;color:var(--muted)}.mark.large{width:72px;height:72px;margin:auto;font-size:22px}
@media(max-width:900px){.shell{grid-template-columns:1fr}.sidebar{border-right:0;border-bottom:1px solid var(--border)}nav{grid-template-columns:repeat(2,minmax(0,1fr))}.cards.four,.cards.three,.grid.two,.grid.three{grid-template-columns:1fr 1fr}.content{padding:18px}}
@media(max-width:560px){.cards.four,.cards.three,.grid.two,.grid.three{grid-template-columns:1fr}.topbar{align-items:flex-start;flex-direction:column}.feed div{grid-template-columns:1fr}.content{padding:14px}.sidebar{padding:16px}}
</style>
'''


def bot():
    return BotState.query.first()


def settings():
    found = {r.key: r.value for r in StrategySetting.query.all()}
    out = {}
    for key, (default, _) in DEFAULT_SETTINGS.items():
        try:
            out[key] = float(found.get(key, default))
        except Exception:
            out[key] = float(default)
    return out


def log(message, category="SYSTEM", level="INFO"):
    db.session.add(SystemEvent(message=message, category=category, level=level))
    db.session.commit()


def floating(position):
    value = position.token_amount * position.current_price_sol
    pnl = value - position.cost_sol
    pct = pnl / position.cost_sol * 100 if position.cost_sol else 0
    return value, pnl, pct


def recovery(position):
    s = settings()
    if position.current_price_sol <= 0:
        return 0
    tp = position.avg_price_sol * (1 + s["basket_take_profit_pct"] / 100)
    return (tp / position.current_price_sol - 1) * 100


def portfolio():
    state = bot()
    total = state.cash_sol
    for p in Position.query.filter_by(status="OPEN").all():
        total += p.token_amount * p.current_price_sol
    return total


def exposure():
    return sum(p.cost_sol for p in Position.query.filter_by(status="OPEN").all())


def require_login(view):
    @wraps(view)
    def wrapped(*args, **kwargs):
        if not session.get("user_id"):
            return redirect(url_for("login"))
        return view(*args, **kwargs)
    return wrapped


def render_page(title, body):
    state = bot()
    flash_html = ""
    for category, message in get_flashed_messages(with_categories=True):
        flash_html += f'<div class="flash {category}">{message}</div>'
    return f'''<!doctype html>
<html><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>{APP_NAME}</title>{STYLE}</head>
<body><div class="shell">
<aside class="sidebar">
<div class="brand"><div class="mark">BBM</div><div><strong>BLACK BOOK</strong><span>OF MEMES</span></div></div>
<nav>
<a href="/">Command Centre</a><a href="/scanner">Meme Scanner</a><a href="/baskets">Open Baskets</a>
<a href="/history">Trade History</a><a href="/strategy">Strategy Lab</a><a href="/paper-lab">Paper Lab</a>
<a href="/wallet">Wallet / Devnet</a><a href="/system">System</a><a class="logout" href="/logout">Logout</a>
</nav></aside>
<main class="content">
<div class="topbar"><div><span class="eyebrow">THE BLACK BOOK OF MEMES</span><h1>{title}</h1></div><div class="mode">{state.mode.upper()} MODE</div></div>
{flash_html}{body}
</main></div></body></html>'''


def paper_buy(symbol, price, spend, reason):
    state = bot()
    s = settings()
    if state.mode != "paper":
        raise ValueError("Paper execution is only available in PAPER mode.")
    if not state.trader_enabled:
        raise ValueError("Trading engine is stopped.")
    if not state.new_entries_enabled:
        raise ValueError("New entries are disabled.")
    if price <= 0 or spend <= 0:
        raise ValueError("Price and spend must be greater than zero.")
    if spend > state.cash_sol:
        raise ValueError("Not enough demo SOL.")

    p = Position.query.filter_by(symbol=symbol.upper(), status="OPEN").first()
    if not p:
        if Position.query.filter_by(status="OPEN").count() >= int(s["max_open_baskets"]):
            raise ValueError("Maximum open baskets reached.")
        p = Position(symbol=symbol.upper(), status="OPEN", current_price_sol=price)
        db.session.add(p)
        db.session.flush()

    if p.cost_sol + spend > s["max_basket_sol"] + 1e-12:
        raise ValueError("This buy would exceed max basket SOL.")
    if exposure() + spend > s["max_total_exposure_sol"] + 1e-12:
        raise ValueError("This buy would exceed max total exposure.")

    tokens = spend / price
    new_cost = p.cost_sol + spend
    new_tokens = p.token_amount + tokens
    p.cost_sol = new_cost
    p.token_amount = new_tokens
    p.avg_price_sol = new_cost / new_tokens
    p.current_price_sol = price
    p.current_layer += 1

    db.session.add(PositionLayer(position_id=p.id, layer_number=p.current_layer, reason=reason, spend_sol=spend, price_sol=price, token_amount=tokens))
    state.cash_sol -= spend
    db.session.add(SystemEvent(category="TRADE", message=f"PAPER BUY {p.symbol} | {spend:.4f} SOL @ {price:.12f}"))
    db.session.commit()


def paper_close(symbol, price, reason):
    state = bot()
    p = Position.query.filter_by(symbol=symbol.upper(), status="OPEN").first()
    if not p:
        raise ValueError("Open basket not found.")
    if price <= 0:
        raise ValueError("Price must be greater than zero.")
    proceeds = p.token_amount * price
    pnl = proceeds - p.cost_sol
    state.cash_sol += proceeds
    state.realized_pnl_sol += pnl
    p.status = "CLOSED"
    p.closed_at = utcnow()
    p.close_price_sol = price
    p.realized_pnl_sol = pnl
    p.exit_reason = reason
    db.session.add(SystemEvent(category="TRADE", level="INFO" if pnl >= 0 else "WARN", message=f"PAPER CLOSE {p.symbol} | P&L {pnl:+.4f} SOL | {reason}"))
    db.session.commit()


def devnet_health():
    try:
        payload = {"jsonrpc":"2.0","id":1,"method":"getHealth","params":[]}
        r = requests.post(SOLANA_DEVNET_RPC, json=payload, timeout=12)
        r.raise_for_status()
        data = r.json()
        return data.get("result") == "ok"
    except Exception:
        return False


def initialise():
    db.create_all()
    if not AdminUser.query.filter_by(username=ADMIN_USERNAME).first():
        u = AdminUser(username=ADMIN_USERNAME, password_hash=generate_password_hash(ADMIN_PASSWORD))
        db.session.add(u)
    if not BotState.query.first():
        db.session.add(BotState(mode="paper", starting_sol=STARTING_SOL, cash_sol=STARTING_SOL))
    for key, (value, category) in DEFAULT_SETTINGS.items():
        if not StrategySetting.query.filter_by(key=key).first():
            db.session.add(StrategySetting(key=key, value=value, category=category))
    db.session.commit()

    if WatchToken.query.count() == 0:
        demo = [
            ("DOGX","WATCHLIST",91,0.0000435,641000,2400000,240,"Strong liquidity + volume; waiting for retracement."),
            ("MONK","SCANNING",86,0.000172,940000,4800000,1020,"Healthy activity; entry conditions not met."),
            ("PEPE2","WATCHLIST",74,0.0000082,180000,870000,120,"Higher risk; passes minimum scanner threshold."),
        ]
        for row in demo:
            db.session.add(WatchToken(symbol=row[0],status=row[1],bbm_score=row[2],price_usd=row[3],liquidity_usd=row[4],volume_1h_usd=row[5],age_minutes=row[6],note=row[7]))
        db.session.add(SystemEvent(category="SCANNER", message="Demo scanner rows loaded. Live Solana scanning is not enabled yet."))
        db.session.commit()


with app.app_context():
    initialise()


@app.route("/login", methods=["GET","POST"])
def login():
    if request.method == "POST":
        username = request.form.get("username","").strip()
        password = request.form.get("password","")
        user = AdminUser.query.filter_by(username=username).first()
        if user and check_password_hash(user.password_hash, password):
            session["user_id"] = user.id
            return redirect(url_for("home"))
        flash("Invalid username or password.", "danger")

    flashes = "".join(f'<div class="flash {c}">{m}</div>' for c,m in get_flashed_messages(with_categories=True))
    return f'''<!doctype html><html><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>{APP_NAME}</title>{STYLE}</head>
<body><div class="login-wrap"><form class="login-card" method="post"><div class="mark large">BBM</div><h2>The Black Book of Memes</h2><p>Private command centre</p>{flashes}
<label>Username</label><input name="username" required><label>Password</label><input name="password" type="password" required>
<button class="primary" type="submit">Enter Black Book</button></form></div></body></html>'''


@app.route("/logout")
def logout():
    session.clear()
    return redirect(url_for("login"))


@app.route("/")
@require_login
def home():
    state = bot()
    open_pos = Position.query.filter_by(status="OPEN").order_by(Position.opened_at.desc()).all()
    p_rows = []
    floating_total = 0
    for p in open_pos:
        value,pnl,pct = floating(p)
        floating_total += pnl
        p_rows.append((p,value,pnl,pct,recovery(p)))

    pv = state.cash_sol + sum(r[1] for r in p_rows)
    total_pnl = pv - state.starting_sol
    closed_count = Position.query.filter_by(status="CLOSED").count()
    winners = Position.query.filter(Position.status=="CLOSED", Position.realized_pnl_sol>0).count()
    win_rate = winners/closed_count*100 if closed_count else 0

    basket_rows = "".join(f'<tr><td>{p.symbol}</td><td>{p.cost_sol:.3f} SOL</td><td class="{"positive" if pnl>=0 else "negative"}">{pnl:+.4f}</td><td>{rec:.2f}%</td></tr>' for p,_,pnl,_,rec in p_rows)
    if not basket_rows: basket_rows = '<tr><td colspan="4" class="muted">No open baskets yet.</td></tr>'

    watch = WatchToken.query.order_by(WatchToken.bbm_score.desc()).limit(8).all()
    watch_rows = "".join(f'<tr><td>{t.symbol}</td><td><span class="score">{t.bbm_score:.0f}</span></td><td>${t.liquidity_usd:,.0f}</td><td>{t.status}</td></tr>' for t in watch)
    events = SystemEvent.query.order_by(SystemEvent.created_at.desc()).limit(12).all()
    event_rows = "".join(f'<div><span>{e.created_at.strftime("%H:%M:%S") if e.created_at else ""}</span><b>{e.category}</b>{e.message}</div>' for e in events)

    body = f'''
<div class="status-strip"><span>ENGINE <b class="{"ok" if state.trader_enabled else "bad"}">{"RUNNING" if state.trader_enabled else "STOPPED"}</b></span>
<span>SCANNER <b class="{"ok" if state.scanner_enabled else "bad"}">{"RUNNING" if state.scanner_enabled else "STOPPED"}</b></span>
<span>NEW ENTRIES <b class="{"ok" if state.new_entries_enabled else "bad"}">{"ON" if state.new_entries_enabled else "OFF"}</b></span></div>

<div class="cards four">
<div class="card"><small>PORTFOLIO</small><strong>{pv:.4f} SOL</strong></div>
<div class="card"><small>TOTAL P&L</small><strong class="{"positive" if total_pnl>=0 else "negative"}">{total_pnl:+.4f} SOL</strong></div>
<div class="card"><small>FLOATING P&L</small><strong class="{"positive" if floating_total>=0 else "negative"}">{floating_total:+.4f} SOL</strong></div>
<div class="card"><small>WIN RATE</small><strong>{win_rate:.1f}%</strong></div>
</div>

<div class="grid two">
<section class="panel"><div class="panel-title"><h2>Open Baskets</h2><a href="/baskets">View all</a></div><div class="table-scroll"><table><tr><th>Coin</th><th>Cost</th><th>P&L</th><th>Recovery</th></tr>{basket_rows}</table></div></section>
<section class="panel"><div class="panel-title"><h2>Scanner Watchlist</h2><a href="/scanner">Scanner</a></div><div class="table-scroll"><table><tr><th>Coin</th><th>Score</th><th>Liquidity</th><th>Status</th></tr>{watch_rows}</table></div></section>
</div>
<section class="panel"><div class="panel-title"><h2>System Feed</h2><span class="muted">Latest events</span></div><div class="feed">{event_rows}</div></section>'''
    return render_page("Command Centre", body)


@app.route("/scanner")
@require_login
def scanner():
    rows = ""
    for t in WatchToken.query.order_by(WatchToken.bbm_score.desc()).all():
        rows += f'<tr><td><strong>{t.symbol}</strong></td><td>{t.age_minutes/60:.1f}h</td><td>${t.liquidity_usd:,.0f}</td><td>${t.volume_1h_usd:,.0f}</td><td>${t.price_usd:.10f}</td><td><span class="score">{t.bbm_score:.0f}</span></td><td>{t.status}</td><td class="muted">{t.note or ""}</td></tr>'
    body = f'<div class="callout">Demo scanner rows are active. Live Solana meme discovery is the next integration.</div><section class="panel"><div class="table-scroll"><table><tr><th>Token</th><th>Age</th><th>Liquidity</th><th>1H Volume</th><th>Price</th><th>BBM Score</th><th>Status</th><th>Reason</th></tr>{rows}</table></div></section>'
    return render_page("Meme Scanner", body)


@app.route("/baskets")
@require_login
def baskets():
    rows = ""
    for p in Position.query.filter_by(status="OPEN").order_by(Position.opened_at.desc()).all():
        value,pnl,pct = floating(p)
        rows += f'<tr><td><strong>{p.symbol}</strong></td><td>L{p.current_layer}</td><td>{p.cost_sol:.4f} SOL</td><td>{p.avg_price_sol:.10f}</td><td>{p.current_price_sol:.10f}</td><td class="{"positive" if pnl>=0 else "negative"}">{pnl:+.4f} SOL</td><td>{recovery(p):.2f}%</td></tr>'
    if not rows: rows = '<tr><td colspan="7" class="muted">No open baskets yet. Use Paper Lab to create a test basket.</td></tr>'
    return render_page("Open Baskets", f'<section class="panel"><div class="table-scroll"><table><tr><th>Token</th><th>Layer</th><th>Invested</th><th>Average</th><th>Current</th><th>Floating P&L</th><th>Recovery to TP</th></tr>{rows}</table></div></section>')


@app.route("/history")
@require_login
def history():
    rows = ""
    for p in Position.query.filter_by(status="CLOSED").order_by(Position.closed_at.desc()).all():
        pnl = p.realized_pnl_sol or 0
        rows += f'<tr><td><strong>{p.symbol}</strong></td><td>{p.cost_sol:.4f} SOL</td><td>{(p.close_price_sol or 0):.10f}</td><td class="{"positive" if pnl>=0 else "negative"}">{pnl:+.4f} SOL</td><td>{p.exit_reason or ""}</td><td>{p.closed_at.strftime("%Y-%m-%d %H:%M") if p.closed_at else ""}</td></tr>'
    if not rows: rows = '<tr><td colspan="6" class="muted">No completed trades yet.</td></tr>'
    return render_page("Trade History", f'<section class="panel"><div class="table-scroll"><table><tr><th>Token</th><th>Invested</th><th>Exit Price</th><th>P&L</th><th>Reason</th><th>Closed</th></tr>{rows}</table></div></section>')


@app.route("/strategy", methods=["GET","POST"])
@require_login
def strategy():
    if request.method == "POST":
        for key, (_, category) in DEFAULT_SETTINGS.items():
            if key in request.form:
                value = request.form[key].strip()
                float(value)
                row = StrategySetting.query.filter_by(key=key).first()
                if row: row.value = value
                else: db.session.add(StrategySetting(key=key,value=value,category=category))
        db.session.add(SystemEvent(category="SETTINGS",message="Strategy settings updated."))
        db.session.commit()
        flash("Strategy settings saved.","success")
        return redirect(url_for("strategy"))

    s = settings()
    def field(label,key): return f'<label>{label}</label><input name="{key}" value="{s[key]}">'
    body = f'''<form method="post"><div class="grid two">
<section class="panel"><h2>Entry & Layers</h2>{field("Initial entry size (SOL)","entry_size_sol")}{field("L1 drop (%)","layer_1_drop_pct")}{field("L1 size (SOL)","layer_1_size_sol")}{field("L2 drop (%)","layer_2_drop_pct")}{field("L2 size (SOL)","layer_2_size_sol")}{field("L3 drop (%)","layer_3_drop_pct")}{field("L3 size (SOL)","layer_3_size_sol")}</section>
<section class="panel"><h2>Exit & Risk</h2>{field("Basket TP (%)","basket_take_profit_pct")}{field("Max basket (SOL)","max_basket_sol")}{field("Max open baskets","max_open_baskets")}{field("Max total exposure (SOL)","max_total_exposure_sol")}{field("Max daily loss (SOL)","max_daily_loss_sol")}{field("Max account drawdown (%)","max_account_drawdown_pct")}</section>
<section class="panel"><h2>Scanner Filters</h2>{field("Minimum liquidity ($)","min_liquidity_usd")}{field("Minimum 1H volume ($)","min_volume_1h_usd")}{field("Minimum token age (minutes)","min_token_age_minutes")}{field("Maximum token age (hours)","max_token_age_hours")}{field("Minimum BBM score","min_bbm_score")}</section>
</div><button class="primary" type="submit">Save Strategy</button></form>'''
    return render_page("Strategy Lab", body)


@app.route("/paper-lab", methods=["GET","POST"])
@require_login
def paper_lab():
    if request.method == "POST":
        try:
            action = request.form.get("action")
            symbol = request.form.get("symbol","").upper().strip()
            price = float(request.form.get("price_sol","0") or 0)
            if action == "buy":
                paper_buy(symbol, price, float(request.form.get("spend_sol","0") or 0), request.form.get("reason","manual_entry"))
                flash("Paper buy recorded.","success")
            elif action == "price":
                p = Position.query.filter_by(symbol=symbol,status="OPEN").first()
                if not p: raise ValueError("Open basket not found.")
                p.current_price_sol = price
                db.session.commit()
                flash("Mark price updated.","success")
            elif action == "close":
                paper_close(symbol, price, request.form.get("reason","manual_close"))
                flash("Basket closed.","success")
        except Exception as exc:
            flash(str(exc),"danger")
        return redirect(url_for("paper_lab"))

    rows = "".join(f'<tr><td>{p.symbol}</td><td>{p.cost_sol:.4f}</td><td>{p.avg_price_sol:.10f}</td><td>{p.current_price_sol:.10f}</td><td>{p.current_layer}</td></tr>' for p in Position.query.filter_by(status="OPEN").all())
    if not rows: rows = '<tr><td colspan="5" class="muted">No open baskets.</td></tr>'

    body = f'''<div class="grid three">
<form class="panel" method="post"><h2>Paper Buy / Layer</h2><input type="hidden" name="action" value="buy"><label>Symbol</label><input name="symbol" required><label>Price (SOL/token)</label><input name="price_sol" required><label>Spend (SOL)</label><input name="spend_sol" required><label>Reason</label><input name="reason" value="manual_entry"><button class="primary">Record Buy</button></form>
<form class="panel" method="post"><h2>Update Mark Price</h2><input type="hidden" name="action" value="price"><label>Symbol</label><input name="symbol" required><label>New price</label><input name="price_sol" required><button class="primary">Update Price</button></form>
<form class="panel" method="post"><h2>Close Basket</h2><input type="hidden" name="action" value="close"><label>Symbol</label><input name="symbol" required><label>Close price</label><input name="price_sol" required><label>Reason</label><input name="reason" value="manual_close"><button class="primary">Close Basket</button></form>
</div><section class="panel"><h2>Open Paper Baskets</h2><div class="table-scroll"><table><tr><th>Token</th><th>Cost</th><th>Average</th><th>Current</th><th>Layers</th></tr>{rows}</table></div></section>'''
    return render_page("Paper Lab", body)


@app.route("/wallet")
@require_login
def wallet():
    connected = devnet_health()
    body = f'''<div class="cards three">
<div class="card"><small>CURRENT MODE</small><strong>{bot().mode.upper()}</strong></div>
<div class="card"><small>DEVNET RPC</small><strong class="{"positive" if connected else "negative"}">{"CONNECTED" if connected else "OFFLINE"}</strong></div>
<div class="card"><small>REAL FUNDS</small><strong>NOT CONNECTED</strong></div></div>
<section class="panel"><h2>Devnet Readiness</h2><p>The app can already test the Solana Devnet RPC. The next build can add a dedicated Devnet keypair, fake SOL balance, signed transfer test and transaction confirmation tracking.</p>
<div class="callout">No private key is stored or displayed in this build. When Devnet signing is added, the key should be held in a Render secret/environment variable, never committed to GitHub.</div><p class="muted">RPC: {SOLANA_DEVNET_RPC}</p></section>'''
    return render_page("Wallet / Devnet", body)


@app.route("/system", methods=["GET","POST"])
@require_login
def system():
    state = bot()
    if request.method == "POST":
        action = request.form.get("action")
        if action == "toggle_scanner": state.scanner_enabled = not state.scanner_enabled
        elif action == "toggle_trader": state.trader_enabled = not state.trader_enabled
        elif action == "toggle_entries": state.new_entries_enabled = not state.new_entries_enabled
        db.session.add(SystemEvent(category="SYSTEM",message=f"System action: {action}"))
        db.session.commit()
        flash("System state updated.","success")
        return redirect(url_for("system"))

    events = SystemEvent.query.order_by(SystemEvent.created_at.desc()).limit(100).all()
    event_rows = "".join(f'<div><span>{e.created_at.strftime("%Y-%m-%d %H:%M:%S") if e.created_at else ""}</span><b>{e.category}</b>{e.message}</div>' for e in events)
    body = f'''<div class="cards three">
<form class="card" method="post"><small>SCANNER</small><strong>{"RUNNING" if state.scanner_enabled else "STOPPED"}</strong><button name="action" value="toggle_scanner">{"Stop" if state.scanner_enabled else "Start"} scanner</button></form>
<form class="card" method="post"><small>TRADING ENGINE</small><strong>{"RUNNING" if state.trader_enabled else "STOPPED"}</strong><button name="action" value="toggle_trader">{"Stop" if state.trader_enabled else "Start"} trader</button></form>
<form class="card" method="post"><small>NEW ENTRIES</small><strong>{"ENABLED" if state.new_entries_enabled else "DISABLED"}</strong><button name="action" value="toggle_entries">{"Disable" if state.new_entries_enabled else "Enable"} entries</button></form>
</div><section class="panel"><h2>Mode Safety</h2><p class="muted">This build is locked to PAPER execution. Devnet transaction signing comes next; Live remains disabled.</p><div class="mode">PAPER MODE — NO REAL FUNDS</div></section>
<section class="panel"><h2>Event Log</h2><div class="feed">{event_rows}</div></section>'''
    return render_page("System Controls", body)


@app.route("/health")
def health():
    state = bot()
    return jsonify(ok=True, app=APP_NAME, version=VERSION, mode=state.mode, scanner=state.scanner_enabled, trader=state.trader_enabled, time=utcnow().isoformat())


if __name__ == "__main__":
    port = int(os.getenv("PORT","10000"))
    app.run(host="0.0.0.0", port=port, debug=False)
