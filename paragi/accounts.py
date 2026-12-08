"""Admin accounts: the owner plus any extra admins the owner adds.

The owner is ADMIN_USERNAME with ADMIN_PASSWORD (or ADMIN_PASSWORD_HASH), as before.

Extra admins live in one host setting, PARAGI_USERS, so they survive redeploys (Render's free disk does not). Each
entry is `name|access|password-hash`, entries separated by `;` or new lines. `access` is:
  * `team`: the palace, the meeting table and the project map, with money figures hidden and no money deck
  * `full`: everything the owner sees
Passwords are only ever stored as salted hashes. The owner builds the setting on the Admins page (/admins), which
hashes the password and shows the new value to paste into Render; nothing is written to disk.
"""
import hmac
import os
import re

from werkzeug.security import check_password_hash, generate_password_hash

ACCESS = ("team", "full")
NAME_RE = re.compile(r"^[A-Za-z0-9][A-Za-z0-9 ._-]{0,23}$")
HASH_METHOD = "pbkdf2:sha256:600000"
# Spent on unknown usernames so a wrong name takes as long as a wrong password.
_DUMMY = generate_password_hash("paragi-not-a-user", method=HASH_METHOD)


def owner_name():
    return os.getenv("ADMIN_USERNAME", "admin")


def owner_configured():
    return bool(os.getenv("ADMIN_PASSWORD_HASH", "").strip() or os.getenv("ADMIN_PASSWORD", ""))


def parse(raw):
    """PARAGI_USERS text -> {lower name: {name, access, hash}}. Bad entries are skipped, never guessed at."""
    out = {}
    for part in re.split(r"[;\n]", raw or ""):
        bits = [b.strip() for b in part.strip().split("|")]
        if len(bits) != 3:
            continue
        name, access, pw_hash = bits
        if not NAME_RE.match(name) or access not in ACCESS or "$" not in pw_hash:
            continue
        key = name.lower()
        if key == owner_name().lower() or key in out:
            continue
        out[key] = {"name": name, "access": access, "hash": pw_hash}
    return out


def extra_users():
    return parse(os.getenv("PARAGI_USERS", ""))


def find(name):
    """The account for a username, or None. Owner -> role 'owner'."""
    if not name:
        return None
    if name.lower() == owner_name().lower():
        return {"name": owner_name(), "role": "owner"}
    u = extra_users().get(name.lower())
    return {"name": u["name"], "role": u["access"]} if u else None


def check(username, password):
    """Returns {name, role} for a right username and password, else None."""
    username = (username or "").strip()
    if hmac.compare_digest(username.lower().encode(), owner_name().lower().encode()) and owner_configured():
        pw_hash = os.getenv("ADMIN_PASSWORD_HASH", "").strip()
        if pw_hash:
            ok = check_password_hash(pw_hash, password)
        else:
            plain = os.getenv("ADMIN_PASSWORD", "")
            ok = bool(plain) and hmac.compare_digest(password.encode(), plain.encode())
        return {"name": owner_name(), "role": "owner"} if ok else None
    u = extra_users().get(username.lower())
    if not u:
        check_password_hash(_DUMMY, password)
        return None
    return {"name": u["name"], "role": u["access"]} if check_password_hash(u["hash"], password) else None


def sees_money(role):
    return role in ("owner", "full")


def entry(name, access, password):
    return f"{name}|{access}|{generate_password_hash(password, method=HASH_METHOD)}"


def serialise(users):
    return ";".join(f"{u['name']}|{u['access']}|{u['hash']}" for u in users.values())


def validate_new(name, access, password, users):
    """Plain-English problem with a new account, or None."""
    if not NAME_RE.match(name or ""):
        return "Names are 1 to 24 letters, numbers, spaces, dots, dashes or underscores, starting with a letter or number."
    if name.lower() == owner_name().lower():
        return "That's your own login name. Pick another."
    if name.lower() in users:
        return "There's already an admin with that name. Remove them first to change their password."
    if access not in ACCESS:
        return "Pick what they can see."
    if len(password or "") < 10:
        return "Use a password of at least 10 characters."
    return None
