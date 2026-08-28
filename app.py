import os
import json
import time
import base64
import threading
from datetime import datetime, timezone
from functools import wraps

import requests
from flask import Flask, request, redirect, url_for, session, flash, jsonify, get_flashed_messages
from flask_sqlalchemy import SQLAlchemy
from werkzeug.security import generate_password_hash, check_password_hash

from solders.keypair import Keypair
from solders.pubkey import Pubkey
from solders.hash import Hash
from solders.system_program import transfer, TransferParams
from solders.message import Message
from solders.transaction import Transaction

APP_NAME = "The Black Book of Memes"
VERSION = "0.4.0"

app = Flask(__name__)
app.secret_key = os.getenv("SECRET_KEY", "change-this-in-render")

ADMIN_USERNAME = os.getenv("ADMIN_USERNAME", "admin")
ADMIN_PASSWORD = os.getenv("ADMIN_PASSWORD", "change-me")
STARTING_SOL = float(os.getenv("STARTING_SOL", "100"))

DATABASE_URL = os.getenv("DATABASE_URL", "sqlite:///blackbook.db")
if DATABASE_URL.startswith("postgres://"):
    DATABASE_URL = DATABASE_URL.replace("postgres://", "postgresql://", 1)

app.config["SQLALCHEMY_DATABASE_URI"] = DATABASE_URL
app.config["SQLALCHEMY_TRACK_MODIFICATIONS"] = False
db = SQLAlchemy(app)

DEVNET_RPC = os.getenv("SOLANA_DEVNET_RPC", "https://api.devnet.solana.com")
DEVNET_PRIVATE_KEY = os.getenv("BBM_DEVNET_PRIVATE_KEY", "").strip()

DEX_TOKEN_PROFILES = "https://api.dexscreener.com/token-profiles/latest/v1"
DEX_TOKEN_PAIRS = "https://api.dexscreener.com/token-pairs/v1/solana/{}"

SCANNER_INTERVAL = int(os.getenv("SCANNER_INTERVAL_SECONDS", "90"))
SCANNER_MAX_TOKENS = int(os.getenv("SCANNER_MAX_TOKENS", "25"))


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


class LiveToken(db.Model):
    id = db.Column(db.Integer, primary_key=True)
    mint = db.Column(db.String(100), unique=True, nullable=False, index=True)
    symbol = db.Column(db.String(40), nullable=False)
    name = db.Column(db.String(120), nullable=True)
    pair_address = db.Column(db.String(100), nullable=True)
    dex_id = db.Column(db.String(40), nullable=True)
    price_usd = db.Column(db.Float, default=0.0)
    liquidity_usd = db.Column(db.Float, default=0.0)
    volume_1h_usd = db.Column(db.Float, default=0.0)
    volume_24h_usd = db.Column(db.Float, default=0.0)
    price_change_5m = db.Column(db.Float, default=0.0)
    price_change_1h = db.Column(db.Float, default=0.0)
    buys_1h = db.Column(db.Integer, default=0)
    sells_1h = db.Column(db.Integer, default=0)
    age_minutes = db.Column(db.Integer, default=0)
    bbm_score = db.Column(db.Float, default=0.0)
    status = db.Column(db.String(30), default="SCANNING")
    source_url = db.Column(db.String(500), nullable=True)
    updated_at = db.Column(db.DateTime(timezone=True), default=utcnow, onupdate=utcnow)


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
:root{--bg:#05080a;--panel:#0d1419;--border:#1c3037;--text:#eef7f7;--muted:#80969d;--green:#66ff7b;--cyan:#3bd9ef;--red:#ff6b73;--amber:#ffc857}
*{box-sizing:border-box}
body{margin:0;background:radial-gradient(circle at 50% 0%,#0c2227 0,#05080a 35%);color:var(--text);font-family:Inter,system-ui,-apple-system,BlinkMacSystemFont,"Segoe UI",sans-serif}
.shell{display:grid;grid-template-columns:240px minmax(0,1fr);min-height:100vh}
.sidebar{background:#080d11;border-right:1px solid var(--border);padding:24px 16px}
.brand{display:flex;gap:12px;align-items:center;margin-bottom:28px}.brand strong,.brand span{display:block}.brand span{color:var(--green);font-size:12px;letter-spacing:.14em}
.mark{width:44px;height:44px;border-radius:12px;display:grid;place-items:center;border:1px solid #2c656c;background:#0c171b;color:var(--green);font-weight:900}
nav{display:grid;gap:6px}nav a{color:#b8c8cc;text-decoration:none;padding:11px 12px;border-radius:10px}nav a:hover{background:#101920;color:#fff}.logout{margin-top:18px;color:#ee8b8b!important}
.content{padding:28px;min-width:0}.topbar{display:flex;justify-content:space-between;gap:20px;align-items:center;margin-bottom:20px}.eyebrow{color:var(--green);font-size:11px;letter-spacing:.15em}.topbar h1{margin:5px 0 0;font-size:30px}
.mode{border:1px solid #236445;padding:9px 12px;border-radius:999px;font-size:12px;font-weight:800;background:#0a2114;color:var(--green)}
.status-strip{display:flex;flex-wrap:wrap;gap:18px;background:#0a1014;border:1px solid var(--border);padding:12px 15px;border-radius:12px;margin-bottom:14px;color:var(--muted);font-size:12px}.ok,.positive{color:var(--green)}.bad,.negative{color:var(--red)}.warn{color:var(--amber)}
.cards{display:grid;gap:12px;margin-bottom:12px}.cards.four{grid-template-columns:repeat(4,1fr)}.cards.three{grid-template-columns:repeat(3,1fr)}
.card,.panel{background:linear-gradient(180deg,#0f171d,#0a0f13);border:1px solid var(--border);border-radius:16px;padding:18px}.card small{display:block;color:var(--muted);font-size:11px}.card strong{display:block;font-size:23px;margin-top:8px;overflow-wrap:anywhere}
.grid{display:grid;gap:12px;margin-bottom:12px}.grid.two{grid-template-columns:1fr 1fr}.grid.three{grid-template-columns:repeat(3,1fr)}
.panel h2{margin:0 0 14px;font-size:17px}.panel-title{display:flex;justify-content:space-between;align-items:center;gap:10px}.panel-title a{color:var(--cyan);text-decoration:none;font-size:13px}
.table-scroll{overflow:auto}table{width:100%;border-collapse:collapse}th,td{text-align:left;padding:11px 8px;border-bottom:1px solid #16242a;font-size:13px;white-space:nowrap}th{color:var(--muted);font-size:10px;text-transform:uppercase}
.muted{color:var(--muted)}.score{display:inline-grid;place-items:center;min-width:34px;padding:4px 7px;border-radius:999px;background:#11261a;color:var(--green);border:1px solid #244c33}
.feed{display:grid;gap:7px}.feed div{display:grid;grid-template-columns:150px 90px 1fr;gap:10px;font-size:12px;color:#b9c8cb;border-bottom:1px solid #122027;padding:7px 0}.feed span{color:var(--muted)}.feed b{color:var(--cyan)}
label{display:block;color:var(--muted);font-size:12px;margin:12px 0 6px}input{width:100%;border:1px solid #223840;background:#070c10;color:#fff;border-radius:10px;padding:11px;font-size:15px}
button{border:1px solid #2e6d4a;background:#102b1c;color:var(--green);border-radius:10px;padding:11px 14px;font-weight:800;cursor:pointer;margin-top:12px}.primary{background:var(--green);color:#061009;border-color:var(--green)}
.callout{border:1px solid #31535c;background:#0b161a;color:#b9ced2;padding:13px 15px;border-radius:12px;margin-bottom:12px}.flash{padding:12px;border-radius:10px;margin-bottom:12px}.flash.success{background:#0d2a19;color:var(--green)}.flash.danger{background:#2c1114;color:#ff9aa0}
.login-wrap{min-height:80vh;display:grid;place-items:center;padding:20px}.login-card{width:min(420px,100%);background:#0d1419;border:1px solid var(--border);border-radius:18px;padding:30px}.login-card h2{text-align:center}.login-card p{text-align:center;color:var(--muted)}.mark.large{width:72px;height:72px;margin:auto;font-size:22px}
.code{font-family:ui-monospace,SFMono-Regular,Menlo,monospace;font-size:12px;overflow-wrap:anywhere}.actions{display:flex;flex-wrap:wrap;gap:10px}.actions form{margin:0}.actions button{margin-top:0}
@media(max-width:900px){.shell{grid-template-columns:1fr}.sidebar{border-right:0;border-bottom:1px solid var(--border)}nav{grid-template-columns:repeat(2,minmax(0,1fr))}.cards.four,.cards.three,.grid.two,.grid.three{grid-template-columns:1fr 1fr}.content{padding:18px}}
@media(max-width:560px){.cards.four,.cards.three,.grid.two,.grid.three{grid-template-columns:1fr}.topbar{align-items:flex-start;flex-direction:column}.feed div{grid-template-columns:1fr}.content{padding:14px}.sidebar{padding:16px}}
</style>
'''


def get_state():
    return BotState.query.first()


def get_settings():
    rows = {r.key: r.value for r in StrategySetting.query.all()}
    out = {}
    for key, (default, _) in DEFAULT_SETTINGS.items():
        try:
            out[key] = float(rows.get(key, default))
        except Exception:
            out[key] = float(default)
    return out


def log_event(message, category="SYSTEM", level="INFO"):
    db.session.add(SystemEvent(message=message, category=category, level=level))
    db.session.commit()


def require_login(view):
    @wraps(view)
    def wrapped(*args, **kwargs):
        if not session.get("user_id"):
            return redirect(url_for("login"))
        return view(*args, **kwargs)
    return wrapped


def render_page(title, body):
    state = get_state()
    flashes = "".join(
        f'<div class="flash {c}">{m}</div>'
        for c, m in get_flashed_messages(with_categories=True)
    )
    return f'''<!doctype html><html><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>{APP_NAME}</title>{STYLE}</head>
<body><div class="shell"><aside class="sidebar"><div class="brand"><div class="mark">BBM</div><div><strong>BLACK BOOK</strong><span>OF MEMES</span></div></div>
<nav><a href="/">Command Centre</a><a href="/scanner">Live Meme Scanner</a><a href="/baskets">Open Baskets</a><a href="/history">Trade History</a><a href="/strategy">Strategy Lab</a><a href="/paper-lab">Paper Lab</a><a href="/wallet">Wallet / Devnet</a><a href="/system">System</a><a class="logout" href="/logout">Logout</a></nav></aside>
<main class="content"><div class="topbar"><div><span class="eyebrow">THE BLACK BOOK OF MEMES</span><h1>{title}</h1></div><div class="mode">{state.mode.upper()} MODE</div></div>{flashes}{body}</main></div></body></html>'''


def floating(p):
    current_value = p.token_amount * p.current_price_sol
    pnl = current_value - p.cost_sol
    pct = (pnl / p.cost_sol * 100) if p.cost_sol else 0
    return current_value, pnl, pct


def recovery(p):
    s = get_settings()
    if p.current_price_sol <= 0:
        return 0
    tp = p.avg_price_sol * (1 + s["basket_take_profit_pct"]/100)
    return (tp / p.current_price_sol - 1) * 100


def portfolio_value():
    state = get_state()
    return state.cash_sol + sum(
        p.token_amount * p.current_price_sol
        for p in Position.query.filter_by(status="OPEN").all()
    )


def load_devnet_keypair():
    if not DEVNET_PRIVATE_KEY:
        return None
    raw = DEVNET_PRIVATE_KEY.strip()
    try:
        if raw.startswith("["):
            return Keypair.from_bytes(bytes(json.loads(raw)))
        return Keypair.from_base58_string(raw)
    except Exception:
        return None


def rpc_call(method, params=None):
    payload = {"jsonrpc":"2.0","id":1,"method":method,"params":params or []}
    r = requests.post(DEVNET_RPC, json=payload, timeout=15)
    r.raise_for_status()
    data = r.json()
    if "error" in data:
        raise RuntimeError(str(data["error"]))
    return data.get("result")


def devnet_wallet_info():
    kp = load_devnet_keypair()
    if not kp:
        return {"configured": False, "connected": False, "balance": 0}
    pubkey = str(kp.pubkey())
    try:
        health = rpc_call("getHealth")
        bal = rpc_call("getBalance", [pubkey, {"commitment":"confirmed"}])
        return {"configured":True,"connected":health=="ok","pubkey":pubkey,"balance":int(bal["value"])/1_000_000_000}
    except Exception as exc:
        return {"configured":True,"connected":False,"pubkey":pubkey,"balance":0,"error":str(exc)}


def request_devnet_airdrop(sol_amount=1.0):
    kp = load_devnet_keypair()
    if not kp:
        raise ValueError("BBM_DEVNET_PRIVATE_KEY is not configured.")
    return rpc_call("requestAirdrop", [str(kp.pubkey()), int(sol_amount*1_000_000_000)])


def send_devnet_sol(recipient_str, sol_amount):
    kp = load_devnet_keypair()
    if not kp:
        raise ValueError("BBM_DEVNET_PRIVATE_KEY is not configured.")
    if sol_amount <= 0:
        raise ValueError("Amount must be greater than zero.")

    recipient = Pubkey.from_string(recipient_str)
    latest = rpc_call("getLatestBlockhash", [{"commitment":"confirmed"}])
    blockhash = Hash.from_string(latest["value"]["blockhash"])

    ix = transfer(TransferParams(
        from_pubkey=kp.pubkey(),
        to_pubkey=recipient,
        lamports=int(sol_amount*1_000_000_000),
    ))
    msg = Message.new_with_blockhash([ix], kp.pubkey(), blockhash)
    tx = Transaction.new_unsigned(msg)
    tx.sign([kp], blockhash)

    encoded = base64.b64encode(bytes(tx)).decode("ascii")
    return rpc_call("sendTransaction", [encoded, {"encoding":"base64","preflightCommitment":"confirmed"}])


def safe_float(v):
    try: return float(v or 0)
    except Exception: return 0.0


def safe_int(v):
    try: return int(v or 0)
    except Exception: return 0


def token_score(liq, vol1h, age_min, buys1h, sells1h, change1h):
    score = 0
    score += 25 if liq >= 1_000_000 else 22 if liq >= 500_000 else 18 if liq >= 250_000 else 14 if liq >= 100_000 else 8 if liq >= 50_000 else 0
    score += 25 if vol1h >= 2_000_000 else 22 if vol1h >= 1_000_000 else 18 if vol1h >= 500_000 else 14 if vol1h >= 250_000 else 8 if vol1h >= 100_000 else 0
    txs = buys1h + sells1h
    score += 20 if txs >= 1500 else 16 if txs >= 750 else 12 if txs >= 300 else 7 if txs >= 100 else 0
    score += 15 if 30 <= age_min <= 1440 else 12 if age_min <= 4320 else 8 if age_min <= 10080 else 0
    score += 15 if -25 <= change1h <= 120 else 8 if -50 <= change1h <= 250 else 0
    return min(float(score), 100.0)


def scan_live_memes():
    with app.app_context():
        state = get_state()
        if not state or not state.scanner_enabled:
            return 0

        r = requests.get(DEX_TOKEN_PROFILES, timeout=15)
        r.raise_for_status()
        profiles = r.json()

        solana = []
        for item in profiles if isinstance(profiles, list) else []:
            if str(item.get("chainId","")).lower() == "solana" and item.get("tokenAddress"):
                solana.append(item)
            if len(solana) >= SCANNER_MAX_TOKENS:
                break

        saved = 0
        s = get_settings()

        for profile in solana:
            mint = profile["tokenAddress"]
            try:
                pr = requests.get(DEX_TOKEN_PAIRS.format(mint), timeout=12)
                pr.raise_for_status()
                pairs = pr.json()
                if not isinstance(pairs, list) or not pairs:
                    continue

                pair = max(pairs, key=lambda x: safe_float((x.get("liquidity") or {}).get("usd")))
                liq = safe_float((pair.get("liquidity") or {}).get("usd"))
                vol1h = safe_float((pair.get("volume") or {}).get("h1"))
                vol24 = safe_float((pair.get("volume") or {}).get("h24"))
                price = safe_float(pair.get("priceUsd"))
                change5m = safe_float((pair.get("priceChange") or {}).get("m5"))
                change1h = safe_float((pair.get("priceChange") or {}).get("h1"))
                h1tx = ((pair.get("txns") or {}).get("h1") or {})
                buys1h = safe_int(h1tx.get("buys"))
                sells1h = safe_int(h1tx.get("sells"))

                created = pair.get("pairCreatedAt")
                age = max(0, int((time.time()*1000-int(created))/60000)) if created else 0

                base = pair.get("baseToken") or {}
                symbol = str(base.get("symbol") or "UNKNOWN")[:40]
                name = str(base.get("name") or symbol)[:120]
                score = token_score(liq, vol1h, age, buys1h, sells1h, change1h)

                passes = (
                    liq >= s["min_liquidity_usd"]
                    and vol1h >= s["min_volume_1h_usd"]
                    and age >= s["min_token_age_minutes"]
                    and age <= s["max_token_age_hours"]*60
                    and score >= s["min_bbm_score"]
                )

                row = LiveToken.query.filter_by(mint=mint).first()
                if not row:
                    row = LiveToken(mint=mint, symbol=symbol)
                    db.session.add(row)

                row.symbol = symbol
                row.name = name
                row.pair_address = str(pair.get("pairAddress") or "")[:100]
                row.dex_id = str(pair.get("dexId") or "")[:40]
                row.price_usd = price
                row.liquidity_usd = liq
                row.volume_1h_usd = vol1h
                row.volume_24h_usd = vol24
                row.price_change_5m = change5m
                row.price_change_1h = change1h
                row.buys_1h = buys1h
                row.sells_1h = sells1h
                row.age_minutes = age
                row.bbm_score = score
                row.status = "WATCHLIST" if passes else "SCANNING"
                row.source_url = str(pair.get("url") or "")[:500]
                saved += 1
            except Exception:
                continue

        db.session.commit()
        if saved:
            log_event(f"Live scanner updated {saved} Solana tokens.", "SCANNER")
        return saved


def scanner_loop():
    time.sleep(8)
    while True:
        try:
            scan_live_memes()
        except Exception:
            pass
        time.sleep(max(SCANNER_INTERVAL, 60))


def paper_buy(symbol, price, spend, reason):
    state = get_state()
    s = get_settings()
    if state.mode != "paper": raise ValueError("Paper execution is only available in PAPER mode.")
    if not state.trader_enabled: raise ValueError("Trading engine is stopped.")
    if not state.new_entries_enabled: raise ValueError("New entries are disabled.")
    if price <= 0 or spend <= 0: raise ValueError("Price and spend must be greater than zero.")
    if spend > state.cash_sol: raise ValueError("Not enough demo SOL.")

    p = Position.query.filter_by(symbol=symbol.upper(), status="OPEN").first()
    if not p:
        if Position.query.filter_by(status="OPEN").count() >= int(s["max_open_baskets"]):
            raise ValueError("Maximum open baskets reached.")
        p = Position(symbol=symbol.upper(), status="OPEN", current_price_sol=price)
        db.session.add(p); db.session.flush()

    total_exposure = sum(x.cost_sol for x in Position.query.filter_by(status="OPEN").all())
    if p.cost_sol + spend > s["max_basket_sol"] + 1e-12: raise ValueError("This buy would exceed max basket SOL.")
    if total_exposure + spend > s["max_total_exposure_sol"] + 1e-12: raise ValueError("This buy would exceed max total exposure.")

    tokens = spend/price
    new_cost = p.cost_sol + spend
    new_tokens = p.token_amount + tokens
    p.cost_sol = new_cost
    p.token_amount = new_tokens
    p.avg_price_sol = new_cost/new_tokens
    p.current_price_sol = price
    p.current_layer += 1
    db.session.add(PositionLayer(position_id=p.id,layer_number=p.current_layer,reason=reason,spend_sol=spend,price_sol=price,token_amount=tokens))
    state.cash_sol -= spend
    db.session.add(SystemEvent(category="TRADE",message=f"PAPER BUY {p.symbol} | {spend:.4f} SOL @ {price:.12f}"))
    db.session.commit()


def paper_close(symbol, price, reason):
    state = get_state()
    p = Position.query.filter_by(symbol=symbol.upper(), status="OPEN").first()
    if not p: raise ValueError("Open basket not found.")
    if price <= 0: raise ValueError("Price must be greater than zero.")
    proceeds = p.token_amount*price
    pnl = proceeds-p.cost_sol
    state.cash_sol += proceeds
    state.realized_pnl_sol += pnl
    p.status = "CLOSED"; p.closed_at = utcnow(); p.close_price_sol = price; p.realized_pnl_sol = pnl; p.exit_reason = reason
    db.session.add(SystemEvent(category="TRADE",level="INFO" if pnl>=0 else "WARN",message=f"PAPER CLOSE {p.symbol} | P&L {pnl:+.4f} SOL | {reason}"))
    db.session.commit()


def initialise():
    db.create_all()
    if not AdminUser.query.filter_by(username=ADMIN_USERNAME).first():
        db.session.add(AdminUser(username=ADMIN_USERNAME,password_hash=generate_password_hash(ADMIN_PASSWORD)))
    if not BotState.query.first():
        db.session.add(BotState(mode="paper",starting_sol=STARTING_SOL,cash_sol=STARTING_SOL))
    for key,(value,category) in DEFAULT_SETTINGS.items():
        if not StrategySetting.query.filter_by(key=key).first():
            db.session.add(StrategySetting(key=key,value=value,category=category))
    db.session.commit()


with app.app_context():
    initialise()

if os.getenv("WERKZEUG_RUN_MAIN") != "true":
    threading.Thread(target=scanner_loop, daemon=True).start()


@app.route("/login", methods=["GET","POST"])
def login():
    if request.method == "POST":
        user = AdminUser.query.filter_by(username=request.form.get("username","").strip()).first()
        if user and check_password_hash(user.password_hash, request.form.get("password","")):
            session["user_id"] = user.id
            return redirect(url_for("home"))
        flash("Invalid username or password.","danger")
    flashes = "".join(f'<div class="flash {c}">{m}</div>' for c,m in get_flashed_messages(with_categories=True))
    return f'''<!doctype html><html><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>{APP_NAME}</title>{STYLE}</head><body>
<div class="login-wrap"><form class="login-card" method="post"><div class="mark large">BBM</div><h2>The Black Book of Memes</h2><p>Private command centre</p>{flashes}
<label>Username</label><input name="username" required><label>Password</label><input name="password" type="password" required><button class="primary">Enter Black Book</button></form></div></body></html>'''


@app.route("/logout")
def logout():
    session.clear()
    return redirect(url_for("login"))


@app.route("/")
@require_login
def home():
    state = get_state()
    open_positions = Position.query.filter_by(status="OPEN").all()
    floating_total = sum(floating(p)[1] for p in open_positions)
    pv = portfolio_value()
    total_pnl = pv-state.starting_sol
    live_count = LiveToken.query.count()
    watch_count = LiveToken.query.filter_by(status="WATCHLIST").count()
    closed = Position.query.filter_by(status="CLOSED").count()
    winners = Position.query.filter(Position.status=="CLOSED",Position.realized_pnl_sol>0).count()
    win_rate = winners/closed*100 if closed else 0
    rows = "".join(f'<tr><td>{p.symbol}</td><td>{p.cost_sol:.3f} SOL</td><td class="{"positive" if floating(p)[1]>=0 else "negative"}">{floating(p)[1]:+.4f}</td><td>{recovery(p):.2f}%</td></tr>' for p in open_positions[:8]) or '<tr><td colspan="4" class="muted">No open baskets yet.</td></tr>'
    body = f'''<div class="status-strip"><span>ENGINE <b class="{"ok" if state.trader_enabled else "bad"}">{"RUNNING" if state.trader_enabled else "STOPPED"}</b></span><span>SCANNER <b class="{"ok" if state.scanner_enabled else "bad"}">{"RUNNING" if state.scanner_enabled else "STOPPED"}</b></span><span>LIVE TOKENS <b>{live_count}</b></span><span>WATCHLIST <b>{watch_count}</b></span></div>
<div class="cards four"><div class="card"><small>PORTFOLIO</small><strong>{pv:.4f} SOL</strong></div><div class="card"><small>TOTAL P&L</small><strong class="{"positive" if total_pnl>=0 else "negative"}">{total_pnl:+.4f} SOL</strong></div><div class="card"><small>FLOATING P&L</small><strong class="{"positive" if floating_total>=0 else "negative"}">{floating_total:+.4f} SOL</strong></div><div class="card"><small>WIN RATE</small><strong>{win_rate:.1f}%</strong></div></div>
<section class="panel"><div class="panel-title"><h2>Open Baskets</h2><a href="/baskets">View all</a></div><div class="table-scroll"><table><tr><th>Coin</th><th>Cost</th><th>P&L</th><th>Recovery</th></tr>{rows}</table></div></section>'''
    return render_page("Command Centre", body)


@app.route("/scanner", methods=["GET","POST"])
@require_login
def scanner():
    if request.method == "POST":
        try:
            count = scan_live_memes()
            flash(f"Live scan completed. Updated {count} Solana tokens.","success")
        except Exception as exc:
            flash(str(exc),"danger")
        return redirect(url_for("scanner"))

    tokens = LiveToken.query.order_by(LiveToken.bbm_score.desc(),LiveToken.volume_1h_usd.desc()).limit(150).all()
    rows = ""
    for t in tokens:
        rows += f'<tr><td><strong>{t.symbol}</strong><div class="muted">{t.name or ""}</div></td><td>{t.age_minutes/60:.1f}h</td><td>${t.liquidity_usd:,.0f}</td><td>${t.volume_1h_usd:,.0f}</td><td>{t.price_change_5m:+.1f}%</td><td>{t.price_change_1h:+.1f}%</td><td>{t.buys_1h}/{t.sells_1h}</td><td><span class="score">{t.bbm_score:.0f}</span></td><td>{t.status}</td></tr>'
    if not rows: rows = '<tr><td colspan="9" class="muted">No live tokens yet. Press Scan Now or wait for the scanner.</td></tr>'
    body = f'''<div class="panel-title"><div class="callout">Live Solana discovery via DexScreener. BBM ranks recent Solana tokens using liquidity, volume, activity, age and momentum. Scanner score is not a safety guarantee.</div><form method="post"><button class="primary">Scan Now</button></form></div>
<section class="panel"><div class="table-scroll"><table><tr><th>Token</th><th>Age</th><th>Liquidity</th><th>1H Volume</th><th>5m</th><th>1h</th><th>Buys/Sells</th><th>Score</th><th>Status</th></tr>{rows}</table></div></section>'''
    return render_page("Live Meme Scanner", body)


@app.route("/wallet", methods=["GET","POST"])
@require_login
def wallet():
    if request.method == "POST":
        try:
            if request.form.get("action") == "airdrop":
                sig = request_devnet_airdrop(1.0)
                log_event(f"Requested 1 Devnet SOL. Signature: {sig}","WALLET")
                flash(f"Airdrop requested. Signature: {sig}","success")
            elif request.form.get("action") == "send":
                sig = send_devnet_sol(request.form.get("recipient","").strip(),float(request.form.get("amount","0")))
                log_event(f"Devnet transaction submitted. Signature: {sig}","WALLET")
                flash(f"Transaction submitted. Signature: {sig}","success")
        except Exception as exc:
            flash(str(exc),"danger")
        return redirect(url_for("wallet"))

    info = devnet_wallet_info()
    if info.get("configured"):
        body = f'''<div class="cards three"><div class="card"><small>DEVNET RPC</small><strong class="{"positive" if info.get("connected") else "negative"}">{"CONNECTED" if info.get("connected") else "OFFLINE"}</strong></div><div class="card"><small>DEVNET BALANCE</small><strong>{info.get("balance",0):.6f} SOL</strong></div><div class="card"><small>NETWORK</small><strong>DEVNET</strong></div></div>
<section class="panel"><h2>BBM Devnet Wallet</h2><div class="code">{info.get("pubkey","")}</div><div class="actions" style="margin-top:16px"><form method="post"><input type="hidden" name="action" value="airdrop"><button class="primary">Request 1 Devnet SOL</button></form></div></section>
<section class="panel"><h2>Send Real Devnet Transaction</h2><form method="post"><input type="hidden" name="action" value="send"><label>Recipient wallet</label><input name="recipient" value="{info.get("pubkey","")}" required><label>Amount (Devnet SOL)</label><input name="amount" value="0.001" required><button class="primary">Sign & Send Devnet Transaction</button></form><p class="muted">Real Solana Devnet transaction; Devnet SOL has no monetary value.</p></section>'''
    else:
        body = '''<div class="callout">No BBM Devnet wallet configured. Add a fresh Devnet-only keypair to Render as <b>BBM_DEVNET_PRIVATE_KEY</b>. Never use a wallet containing real mainnet funds.</div><section class="panel"><h2>Accepted secret formats</h2><p>Standard Solana keypair JSON array or base58 secret key.</p></section>'''
    return render_page("Wallet / Devnet", body)


@app.route("/baskets")
@require_login
def baskets():
    rows = ""
    for p in Position.query.filter_by(status="OPEN").all():
        pnl = floating(p)[1]
        rows += f'<tr><td>{p.symbol}</td><td>L{p.current_layer}</td><td>{p.cost_sol:.4f}</td><td>{p.avg_price_sol:.10f}</td><td>{p.current_price_sol:.10f}</td><td class="{"positive" if pnl>=0 else "negative"}">{pnl:+.4f}</td><td>{recovery(p):.2f}%</td></tr>'
    if not rows: rows = '<tr><td colspan="7" class="muted">No open baskets.</td></tr>'
    return render_page("Open Baskets",f'<section class="panel"><div class="table-scroll"><table><tr><th>Token</th><th>Layer</th><th>Cost</th><th>Average</th><th>Current</th><th>P&L</th><th>Recovery</th></tr>{rows}</table></div></section>')


@app.route("/history")
@require_login
def history():
    rows = ""
    for p in Position.query.filter_by(status="CLOSED").order_by(Position.closed_at.desc()).all():
        pnl = p.realized_pnl_sol or 0
        rows += f'<tr><td>{p.symbol}</td><td>{p.cost_sol:.4f}</td><td>{(p.close_price_sol or 0):.10f}</td><td class="{"positive" if pnl>=0 else "negative"}">{pnl:+.4f}</td><td>{p.exit_reason or ""}</td></tr>'
    if not rows: rows = '<tr><td colspan="5" class="muted">No completed trades.</td></tr>'
    return render_page("Trade History",f'<section class="panel"><div class="table-scroll"><table><tr><th>Token</th><th>Invested</th><th>Exit</th><th>P&L</th><th>Reason</th></tr>{rows}</table></div></section>')


@app.route("/strategy", methods=["GET","POST"])
@require_login
def strategy():
    if request.method == "POST":
        try:
            for key,(_,category) in DEFAULT_SETTINGS.items():
                if key in request.form:
                    value=request.form[key].strip()
                    float(value)
                    row=StrategySetting.query.filter_by(key=key).first()
                    if row: row.value=value
                    else: db.session.add(StrategySetting(key=key,value=value,category=category))
            db.session.commit()
            flash("Strategy settings saved.","success")
        except Exception as exc:
            flash(str(exc),"danger")
        return redirect(url_for("strategy"))

    s=get_settings()
    def fld(label,key): return f'<label>{label}</label><input name="{key}" value="{s[key]}">'
    body=f'''<form method="post"><div class="grid two"><section class="panel"><h2>Entry & Layers</h2>{fld("Initial entry size (SOL)","entry_size_sol")}{fld("L1 drop (%)","layer_1_drop_pct")}{fld("L1 size (SOL)","layer_1_size_sol")}{fld("L2 drop (%)","layer_2_drop_pct")}{fld("L2 size (SOL)","layer_2_size_sol")}{fld("L3 drop (%)","layer_3_drop_pct")}{fld("L3 size (SOL)","layer_3_size_sol")}</section>
<section class="panel"><h2>Exit & Risk</h2>{fld("Basket TP (%)","basket_take_profit_pct")}{fld("Max basket (SOL)","max_basket_sol")}{fld("Max open baskets","max_open_baskets")}{fld("Max total exposure (SOL)","max_total_exposure_sol")}{fld("Max daily loss (SOL)","max_daily_loss_sol")}{fld("Max drawdown (%)","max_account_drawdown_pct")}</section>
<section class="panel"><h2>Scanner Filters</h2>{fld("Minimum liquidity ($)","min_liquidity_usd")}{fld("Minimum 1H volume ($)","min_volume_1h_usd")}{fld("Minimum age (minutes)","min_token_age_minutes")}{fld("Maximum age (hours)","max_token_age_hours")}{fld("Minimum BBM score","min_bbm_score")}</section></div><button class="primary">Save Strategy</button></form>'''
    return render_page("Strategy Lab",body)


@app.route("/paper-lab", methods=["GET","POST"])
@require_login
def paper_lab():
    if request.method == "POST":
        try:
            action=request.form.get("action"); symbol=request.form.get("symbol","").upper().strip(); price=float(request.form.get("price_sol","0") or 0)
            if action=="buy":
                paper_buy(symbol,price,float(request.form.get("spend_sol","0") or 0),request.form.get("reason","manual_entry")); flash("Paper buy recorded.","success")
            elif action=="price":
                p=Position.query.filter_by(symbol=symbol,status="OPEN").first()
                if not p: raise ValueError("Open basket not found.")
                p.current_price_sol=price; db.session.commit(); flash("Mark price updated.","success")
            elif action=="close":
                paper_close(symbol,price,request.form.get("reason","manual_close")); flash("Basket closed.","success")
        except Exception as exc: flash(str(exc),"danger")
        return redirect(url_for("paper_lab"))

    body='''<div class="grid three"><form class="panel" method="post"><h2>Paper Buy / Layer</h2><input type="hidden" name="action" value="buy"><label>Symbol</label><input name="symbol" required><label>Price (SOL/token)</label><input name="price_sol" required><label>Spend (SOL)</label><input name="spend_sol" required><label>Reason</label><input name="reason" value="manual_entry"><button class="primary">Record Buy</button></form>
<form class="panel" method="post"><h2>Update Mark Price</h2><input type="hidden" name="action" value="price"><label>Symbol</label><input name="symbol" required><label>New price</label><input name="price_sol" required><button class="primary">Update Price</button></form>
<form class="panel" method="post"><h2>Close Basket</h2><input type="hidden" name="action" value="close"><label>Symbol</label><input name="symbol" required><label>Close price</label><input name="price_sol" required><label>Reason</label><input name="reason" value="manual_close"><button class="primary">Close Basket</button></form></div>'''
    return render_page("Paper Lab",body)


@app.route("/system", methods=["GET","POST"])
@require_login
def system():
    state=get_state()
    if request.method=="POST":
        action=request.form.get("action")
        if action=="scanner": state.scanner_enabled=not state.scanner_enabled
        elif action=="trader": state.trader_enabled=not state.trader_enabled
        elif action=="entries": state.new_entries_enabled=not state.new_entries_enabled
        db.session.commit(); flash("System state updated.","success"); return redirect(url_for("system"))
    body=f'''<div class="cards three"><form class="card" method="post"><small>SCANNER</small><strong>{"RUNNING" if state.scanner_enabled else "STOPPED"}</strong><button name="action" value="scanner">Toggle Scanner</button></form><form class="card" method="post"><small>TRADER</small><strong>{"RUNNING" if state.trader_enabled else "STOPPED"}</strong><button name="action" value="trader">Toggle Trader</button></form><form class="card" method="post"><small>NEW ENTRIES</small><strong>{"ON" if state.new_entries_enabled else "OFF"}</strong><button name="action" value="entries">Toggle Entries</button></form></div><div class="callout">Live trading remains disabled. Devnet can sign test transactions; trading remains PAPER mode.</div>'''
    return render_page("System Controls",body)


@app.route("/health")
def health():
    return jsonify(ok=True,app=APP_NAME,version=VERSION,time=utcnow().isoformat())


if __name__=="__main__":
    app.run(host="0.0.0.0",port=int(os.getenv("PORT","10000")),debug=False)
