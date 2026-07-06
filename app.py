from flask import Flask, request, jsonify
import os
import json
import requests
import itertools
import threading
import time
from datetime import datetime, timezone, timedelta
from zoneinfo import ZoneInfo
from pathlib import Path

app = Flask(__name__)

# =========================
# THE BLACK BOOK v0.3.6
# Premium SVR Formatting
# =========================

BOT_TOKEN = (
    os.environ.get("TELEGRAM_BOT_TOKEN")
    or os.environ.get("BOT_TOKEN")
    or ""
).strip()

ODDS_API_KEY = os.environ.get("THE_ODDS_API_KEY", "").strip()

VERSION = "THE BLACK BOOK v6.0.1"
LATEST_CHANGES = [
    "v5.3.1 Specials Combo Engine added: /findspecials now builds 2-leg and 3-leg alternative-market combinations with clear scoring reasons, and /specials posts qualifying Specials to the Specials topic.",
    "v5.3.0 Odds API integration now follows the official v4 event flow: events -> event markets -> event odds for Specials diagnostics and posting.",
    "v5.3.0 /findspecials automatically discovers markets before scoring candidates; /discovermarkets remains admin diagnostics only.",
    "v5.3.0 Specials now use event-specific market keys returned by Odds API instead of guessed league-level market requests.",
    "v5.2.3 Specials command routing cleaned up: /testspecials now posts the foundation/test card into Testing only, and Specials discovery/posting commands are visible in help menus.",
    "v5.2.2 Manual test commands now post realistic example cards to Testing instead of only status summaries.",
    "v5.2.2 /testfinalcall and /testbetsclosed now show the actual card style members would see.",
    "v5.2.0 Natural wording engine added: stake/spend/use/got/have/budget/put wording now triggers Bet Builder regardless of word order.",
    "v5.2.0 Specials Engine added: alternative markets can now be assessed and posted into the Specials topic when they pass threshold.",
    "v5.2.0 Result checking foundation added: /resultcheck can now query The Odds API scores endpoint and auto-settle score-derived SVR picks.",
    "v5.1.0 Specials foundation added with Specials topic routing, premium Specials card template, admin test command, testing-only version updates and cleaner member-facing Performance outputs.",
    "v5.1.0 Internal BB ledger IDs are now hidden from member-facing Open Bets and History, while remaining available in admin/ledger tools.",
    "v5.1.0 Specials topic added as an official read-only channel for future BBIE Specials, Player Specials, Market Specials and Tournament Specials.",
    "v5.0.8 Community Verdict polls now only show routes that were actually printed on the SVR card; hidden duplicate Risky/Value routes are no longer offered.",
    "v5.0.7 Community Verdict polls now only show categories that actually exist for that fixture and highlight the Bot Pick.",
    "v5.0.6 Challenge polls are now fixture-specific, one poll is posted per SVR card, and restricted-topic moderation answers assistant questions then deletes the member message.",
    "v5.0.1 AI Assistant Fix: bot mention detection now supports @the_blackbookbot, @theblackbookbot and custom aliases.",
    "v5.0 AI Assistant: natural language intent engine, topic-aware replies and conversational Bet Builder added.",
    "Members can tag @theblackbookbot with normal questions like what is up today, best bet, why this pick, how are we doing or split £20.",
    "Assistant replies are personalised with @username/first name and stay grounded in ledger/cache/performance data only.",
    "v4.1.0 Ledger + Performance + Admin Controls + Chat Management foundation retained.",
    "Official SVR picks are now written to ledger.json for performance tracking and Bet Builder use.",
    "Member-facing scan and acca commands now keep summaries in Members Chat and direct users to SVR/Accas.",
    "Admin/test/debug commands are routed to the Testing Channel/General topic only.",
    "Restricted topics are protected by automatic non-admin message deletion.",
    "v4.0.3 Production Scheduler: scheduled jobs now use time-window catch-up logic and are only marked sent after a successful run.",
    "12:00 Match Day Update can no longer be missed just because Render wakes at 12:01 or later.",
    "Scheduler errors and task results are stored in scheduler.json for easier debugging.",
    "Fixture cache flow remains centralised so Morning, Match Day, Tomorrow Preview, Accas, Final Call and Bets Closed stay in sync.",
    "Final Call and Bets Closed continue to run from saved/cache fixtures only to protect free Odds API credits.",
    "Manual admin tests remain separated from scheduled production posts.",
    "General/Testing handling, admin restrictions and topic routing remain locked.",
]


# Telegram topic routing
MAIN_CHAT_ID = os.environ.get("MAIN_CHAT_ID", "-1004368159147").strip()
FOOTBALL_CHAT_ID = os.environ.get("FOOTBALL_CHAT_ID", MAIN_CHAT_ID).strip()

# Old generic football topic retained only for backwards compatibility.
FOOTBALL_TOPIC_ID = int(os.environ.get("FOOTBALL_TOPIC_ID", "13") or 13)

# New topic layout
FOOTBALL_SVR_TOPIC_ID = int(os.environ.get("FOOTBALL_SVR_TOPIC_ID", "235") or 235)
FOOTBALL_ACCAS_TOPIC_ID = int(os.environ.get("FOOTBALL_ACCAS_TOPIC_ID", "238") or 238)
FOOTBALL_RESULTS_TOPIC_ID = int(os.environ.get("FOOTBALL_RESULTS_TOPIC_ID", "241") or 241)

# v4.1 topic aliases
PERFORMANCE_TOPIC_ID = int(os.environ.get("PERFORMANCE_TOPIC_ID", str(FOOTBALL_RESULTS_TOPIC_ID)) or FOOTBALL_RESULTS_TOPIC_ID)
BET_BUILDER_TOPIC_ID = int(os.environ.get("BET_BUILDER_TOPIC_ID", "629") or 629)
SPECIALS_TOPIC_ID = int(os.environ.get("SPECIALS_TOPIC_ID", "766") or 766)
TESTING_TOPIC_ID_RAW = os.environ.get("TESTING_TOPIC_ID", "").strip()
TESTING_TOPIC_ID = int(TESTING_TOPIC_ID_RAW) if TESTING_TOPIC_ID_RAW.isdigit() else None
CHAT_REDIRECT_COOLDOWN_SECONDS = int(os.environ.get("CHAT_REDIRECT_COOLDOWN_SECONDS", "600") or 600)
BOT_USERNAME = os.environ.get("BOT_USERNAME", "theblackbookbot").strip().lstrip("@").lower()
BOT_USERNAME_ALIASES = {x.strip().lstrip("@").lower() for x in os.environ.get("BOT_USERNAME_ALIASES", "theblackbookbot,the_blackbookbot").split(",") if x.strip()}
if BOT_USERNAME:
    BOT_USERNAME_ALIASES.add(BOT_USERNAME)
AI_ASSISTANT_ENABLED = os.environ.get("AI_ASSISTANT_ENABLED", "true").lower() in ("1", "true", "yes", "on")
AI_DEBUG_MODE = os.environ.get("AI_DEBUG_MODE", "false").lower() in ("1", "true", "yes", "on")
ASSISTANT_CONTEXT_FILE = os.environ.get("ASSISTANT_CONTEXT_FILE", "/tmp/the_black_book/assistant_context.json")
LEDGER_FILE = os.environ.get("LEDGER_FILE", str(DATA_DIR / "ledger.json")) if "DATA_DIR" in globals() else os.environ.get("LEDGER_FILE", "/tmp/the_black_book/ledger.json")

RACING_SVR_TOPIC_ID = int(os.environ.get("RACING_SVR_TOPIC_ID", "244") or 244)
RACING_ACCAS_TOPIC_ID = int(os.environ.get("RACING_ACCAS_TOPIC_ID", "247") or 247)
RACING_RESULTS_TOPIC_ID = int(os.environ.get("RACING_RESULTS_TOPIC_ID", "250") or 250)

RACING_TOPIC_ID = RACING_SVR_TOPIC_ID
RUGBY_TOPIC_ID = int(os.environ.get("RUGBY_TOPIC_ID", "15") or 15)

# v4.0.1 Foundation config
MEMBERS_CHAT_TOPIC_ID = int(os.environ.get("MEMBERS_CHAT_TOPIC_ID", "421") or 421)
DATA_DIR = Path(os.environ.get("BLACK_BOOK_DATA_DIR", "/tmp/the_black_book"))
FIXTURE_STORE_FILE = os.environ.get("FIXTURE_STORE_FILE", str(DATA_DIR / "fixtures.json"))
MEMBERS_FILE = os.environ.get("MEMBERS_FILE", str(DATA_DIR / "members.json"))
STATS_FILE = os.environ.get("STATS_FILE", str(DATA_DIR / "stats.json"))
ALERTS_FILE = os.environ.get("ALERTS_FILE", str(DATA_DIR / "alerts.json"))
VERSION_FILE = os.environ.get("VERSION_FILE", str(DATA_DIR / "version.json"))
CACHE_FILE = os.environ.get("CACHE_FILE", str(DATA_DIR / "cache.json"))
SCHEDULER_STATE_FILE = os.environ.get("SCHEDULER_STATE_FILE", str(DATA_DIR / "scheduler.json"))
RELEASE_NOTES_FILE = VERSION_FILE
ADMIN_USER_IDS = {x.strip() for x in os.environ.get("ADMIN_USER_IDS", "").split(",") if x.strip()}
MORNING_UPDATE_HOUR = int(os.environ.get("MORNING_UPDATE_HOUR", "7") or 7)
MORNING_UPDATE_MINUTE = int(os.environ.get("MORNING_UPDATE_MINUTE", "30") or 30)
MATCHDAY_UPDATE_HOUR = int(os.environ.get("MATCHDAY_UPDATE_HOUR", "12") or 12)
MATCHDAY_UPDATE_MINUTE = int(os.environ.get("MATCHDAY_UPDATE_MINUTE", "0") or 0)
TOMORROW_PREVIEW_HOUR = int(os.environ.get("TOMORROW_PREVIEW_HOUR", "20") or 20)
TOMORROW_PREVIEW_MINUTE = int(os.environ.get("TOMORROW_PREVIEW_MINUTE", "0") or 0)
AUTO_SCHEDULER_ENABLED = os.environ.get("AUTO_SCHEDULER_ENABLED", "true").lower() in ("1", "true", "yes", "on")
LOCAL_DATA_NOTICE = (
    "Fixture memory and future stats are currently saved locally. "
    "They may reset after code updates until permanent Render disk storage is added."
)


# Scanner settings
MIN_FOOTBALL_SCORE = int(os.environ.get("MIN_FOOTBALL_SCORE", "65") or 65)
MAX_FOOTBALL_POSTS = int(os.environ.get("MAX_FOOTBALL_POSTS", "3") or 3)
CURRENT_MIN_FOOTBALL_SCORE = MIN_FOOTBALL_SCORE
MIN_VALUE_COMBO_SCORE = int(os.environ.get("MIN_VALUE_COMBO_SCORE", "58") or 58)
MIN_RISKY_COMBO_SCORE = int(os.environ.get("MIN_RISKY_COMBO_SCORE", "55") or 55)
MAX_COMBO_LEGS = int(os.environ.get("MAX_COMBO_LEGS", "3") or 3)
DAILY_ACCA_MIN_SCORE = int(os.environ.get("DAILY_ACCA_MIN_SCORE", "70") or 70)
DAILY_ACCA_MAX_LEGS = int(os.environ.get("DAILY_ACCA_MAX_LEGS", "4") or 4)
SAFE_ACCA_MIN_ODDS = float(os.environ.get("SAFE_ACCA_MIN_ODDS", "3.0") or 3.0)
SAFE_ACCA_MAX_ODDS = float(os.environ.get("SAFE_ACCA_MAX_ODDS", "7.0") or 7.0)
VALUE_ACCA_MIN_ODDS = float(os.environ.get("VALUE_ACCA_MIN_ODDS", "7.0") or 7.0)
VALUE_ACCA_MAX_ODDS = float(os.environ.get("VALUE_ACCA_MAX_ODDS", "13.0") or 13.0)
RISKY_ACCA_MIN_ODDS = float(os.environ.get("RISKY_ACCA_MIN_ODDS", "16.0") or 16.0)
RISKY_ACCA_MAX_ODDS = float(os.environ.get("RISKY_ACCA_MAX_ODDS", "26.0") or 26.0)

# Keep this controlled so the free Odds API credits do not get burned.
FOOTBALL_SPORT_KEYS = [
    x.strip()
    for x in os.environ.get(
        "FOOTBALL_SPORT_KEYS",
        "soccer_epl,soccer_uefa_champs_league,soccer_uefa_europa_league,soccer_fifa_world_cup"
    ).split(",")
    if x.strip()
]

ODDS_REGION = os.environ.get("ODDS_REGION", "uk")
ODDS_MARKETS = os.environ.get("ODDS_MARKETS", "h2h")
EXTRA_MARKETS_TO_TEST = os.environ.get(
    "EXTRA_MARKETS_TO_TEST",
    "h2h,totals,btts,spreads,alternate_spreads,alternate_totals,team_totals,draw_no_bet,double_chance,player_goalscorer,player_shots,corners,cards"
)

# v5.2 Specials / BBIE foundation
SPECIALS_ENABLED = os.environ.get("SPECIALS_ENABLED", "true").lower() in ("1", "true", "yes", "on")
SPECIALS_MIN_SCORE = int(os.environ.get("SPECIALS_MIN_SCORE", "86") or 86)
SPECIALS_MAX_POSTS = int(os.environ.get("SPECIALS_MAX_POSTS", "2") or 2)
SPECIAL_MARKET_ATTEMPTS = [
    x.strip() for x in os.environ.get(
        "SPECIAL_MARKET_ATTEMPTS",
        "player_goalscorer,player_shots,corners,cards"
    ).split(",") if x.strip()
]
SCORES_DAYS_FROM = int(os.environ.get("SCORES_DAYS_FROM", "3") or 3)


# =========================
# Telegram helpers
# =========================

def now_utc():
    return datetime.now(timezone.utc)


def api_url(method: str) -> str:
    return f"https://api.telegram.org/bot{BOT_TOKEN}/{method}"




class BlockedTelegramResponse:
    status_code = 200
    text = "general_chat_blocked"

    def json(self):
        return {"ok": True, "blocked": "general_chat_ignored"}


def is_general_chat_target(chat_id, thread_id):
    # In a Telegram forum supergroup, messages without a topic/thread ID are General.
    # The Black Book v4.0.1 never posts there.
    return str(chat_id) == str(FOOTBALL_CHAT_ID) and thread_id is None
def send_telegram_message(chat_id, text: str, thread_id=None, allow_general=False):
    if is_general_chat_target(chat_id, thread_id) and not allow_general:
        return BlockedTelegramResponse()

    payload = {
        "chat_id": chat_id,
        "text": text,
        "parse_mode": "HTML",
        "disable_web_page_preview": True,
    }

    if thread_id is not None:
        payload["message_thread_id"] = thread_id

    return requests.post(api_url("sendMessage"), json=payload, timeout=20)


def send_to_football_topic(text: str):
    # Individual football SVR cards always go to Football SVR topic.
    return send_telegram_message(
        FOOTBALL_CHAT_ID,
        text,
        thread_id=FOOTBALL_SVR_TOPIC_ID,
    )


def send_to_football_accas_topic(text: str):
    # Daily accas always go to Football Accas topic.
    return send_telegram_message(
        FOOTBALL_CHAT_ID,
        text,
        thread_id=FOOTBALL_ACCAS_TOPIC_ID,
    )


def send_football_accas_message(text):
    # Alias used by command handlers.
    return send_to_football_accas_topic(text)


def send_to_football_results_topic(text: str):
    return send_telegram_message(
        FOOTBALL_CHAT_ID,
        text,
        thread_id=FOOTBALL_RESULTS_TOPIC_ID,
    )


# =========================
# Formatting helpers
# =========================

def money(amount):
    try:
        value = float(amount)
    except Exception:
        return "£0"

    if value == int(value):
        return f"£{int(value)}"
    return f"£{value:.2f}"


def decimal_to_fractional(decimal_odds):
    try:
        decimal_odds = float(decimal_odds)
    except Exception:
        return "N/A"

    if decimal_odds <= 1:
        return "N/A"

    profit = decimal_odds - 1
    best_num = 1
    best_den = 1
    best_error = abs(profit - 1)

    for den in range(1, 21):
        num = round(profit * den)
        if num <= 0:
            continue

        error = abs(profit - (num / den))
        if error < best_error:
            best_error = error
            best_num = num
            best_den = den

    return f"{best_num}/{best_den}"


def format_odds(decimal_odds):
    try:
        decimal_odds = float(decimal_odds)
        return decimal_to_fractional(decimal_odds)
    except Exception:
        return "N/A"


def implied_probability(decimal_odds):
    try:
        decimal_odds = float(decimal_odds)
        if decimal_odds <= 0:
            return 0
        return 1 / decimal_odds
    except Exception:
        return 0


def safe_float(value, default=None):
    try:
        return float(value)
    except Exception:
        return default


def kickoff_text(commence_time):
    raw = str(commence_time or "").strip()
    if not raw:
        return "Unknown"

    try:
        dt = datetime.fromisoformat(raw.replace("Z", "+00:00"))
        uk_dt = dt.astimezone(ZoneInfo("Europe/London"))
        return uk_dt.strftime("%d %b %H:%M (UK Time)")
    except Exception:
        return raw


def parse_event_datetime(commence_time):
    raw = str(commence_time or "").strip()
    if not raw:
        return None
    try:
        return datetime.fromisoformat(raw.replace("Z", "+00:00")).astimezone(timezone.utc)
    except Exception:
        return None


def is_event_today(event):
    event_dt = parse_event_datetime(event.get("commence_time"))
    if not event_dt:
        return False

    start = now_utc().replace(hour=0, minute=0, second=0, microsecond=0)
    end = start + timedelta(days=1)
    return start <= event_dt < end


def parse_scan_date(args_text=""):
    raw = str(args_text or "").strip().lower()

    if not raw:
        return now_utc().date(), "today"

    token = raw.split()[0].replace("/", ".").replace("-", ".")

    if token in ["today", "todays"]:
        return now_utc().date(), "today"

    if token in ["tomorrow", "tmr", "tmrw"]:
        return (now_utc() + timedelta(days=1)).date(), "tomorrow"

    parts = [p for p in token.split(".") if p]

    try:
        if len(parts) == 3:
            if len(parts[0]) == 4:
                year = int(parts[0])
                month = int(parts[1])
                day = int(parts[2])
            else:
                day = int(parts[0])
                month = int(parts[1])
                year = int(parts[2])
                if year < 100:
                    year += 2000

            return datetime(year, month, day, tzinfo=timezone.utc).date(), f"{day:02d}.{month:02d}.{str(year)[-2:]}"
    except Exception:
        pass

    return now_utc().date(), "today"


def parse_scan_args(args_text=""):
    global FOOTBALL_LEAGUE_ALIASES

    if "FOOTBALL_LEAGUE_ALIASES" not in globals():
        FOOTBALL_LEAGUE_ALIASES = {
            "worldcup": ["soccer_fifa_world_cup"],
            "world": ["soccer_fifa_world_cup"],
            "wc": ["soccer_fifa_world_cup"],
            "epl": ["soccer_epl"],
            "prem": ["soccer_epl"],
            "premierleague": ["soccer_epl"],
            "ucl": ["soccer_uefa_champs_league"],
            "championsleague": ["soccer_uefa_champs_league"],
            "uel": ["soccer_uefa_europa_league"],
            "europaleague": ["soccer_uefa_europa_league"],
            "laliga": ["soccer_spain_la_liga"],
            "spain": ["soccer_spain_la_liga"],
            "bundesliga": ["soccer_germany_bundesliga"],
            "seriea": ["soccer_italy_serie_a"],
            "ligue1": ["soccer_france_ligue_one"],
            "all": FOOTBALL_SPORT_KEYS,
        }

    raw = str(args_text or "").strip().lower()
    tokens = raw.split()

    league_key = None
    date_tokens = []

    for token in tokens:
        clean = token.replace("_", "").replace("-", "").replace(" ", "")
        if clean in FOOTBALL_LEAGUE_ALIASES:
            league_key = clean
        else:
            date_tokens.append(token)

    target_date, date_label = parse_scan_date(" ".join(date_tokens))
    sport_keys = FOOTBALL_LEAGUE_ALIASES.get(league_key, FOOTBALL_SPORT_KEYS)
    league_label = league_key or "default"
    return target_date, date_label, sport_keys, league_label


def league_display_name(league_key):
    names = {
        "worldcup": "World Cup",
        "world": "World Cup",
        "wc": "World Cup",
        "epl": "Premier League",
        "prem": "Premier League",
        "premierleague": "Premier League",
        "ucl": "Champions League",
        "championsleague": "Champions League",
        "uel": "Europa League",
        "europaleague": "Europa League",
        "laliga": "La Liga",
        "spain": "La Liga",
        "bundesliga": "Bundesliga",
        "seriea": "Serie A",
        "ligue1": "Ligue 1",
        "all": "All Leagues",
        "default": "Default Leagues",
    }
    return names.get(str(league_key or "default"), str(league_key or "default").title())


def build_leagues_message():
    return "\n".join([
        "⚽ <b>THE BLACK BOOK LEAGUES</b>",
        "",
        "<b>Examples:</b>",
        "<code>/previewfootball worldcup</code>",
        "<code>/scanfootball 20.06.26 worldcup</code>",
        "<code>/dailyacca tomorrow all</code>",
        "",
        "<b>Filters:</b>",
        "• worldcup",
        "• epl",
        "• ucl",
        "• uel",
        "• laliga",
        "• bundesliga",
        "• seriea",
        "• ligue1",
        "• all",
        "",
        "<b>Configured sport keys:</b>",
        f"<code>{','.join(FOOTBALL_SPORT_KEYS)}</code>",
    ])


def event_is_on_date(event, target_date):
    event_dt = parse_event_datetime(event.get("commence_time"))
    if not event_dt:
        return False
    return event_dt.date() == target_date


def scan_date_label(target_date):
    try:
        return target_date.strftime("%d %b %Y")
    except Exception:
        return "Selected date"


def compact_league_name(sport_key):
    mapping = {
        "soccer_epl": "EPL",
        "soccer_fifa_world_cup": "World Cup",
        "soccer_italy_serie_a": "Serie A",
        "soccer_germany_dfb_pokal": "DFB-Pokal",
        "soccer_sweden_allsvenskan": "Sweden",
        "soccer_norway_eliteserien": "Norway",
        "soccer_league_of_ireland": "Ireland",
        "soccer_conmebol_copa_libertadores": "Libertadores",
        "soccer_conmebol_copa_sudamericana": "Sudamericana",
    }
    return mapping.get(str(sport_key), str(sport_key).replace("soccer_", "").replace("_", " ").title())



def subdivision_flag(code):
    # Builds England/Scotland/Wales flags at runtime without hidden Unicode tag characters in source.
    return "\U0001F3F4" + "".join(chr(0xE0000 + ord(ch)) for ch in code.lower()) + "\U000E007F"


ENGLAND_FLAG = subdivision_flag("gbeng")
SCOTLAND_FLAG = subdivision_flag("gbsct")
WALES_FLAG = subdivision_flag("gbwls")


WORLD_CUP_TEAM_FLAGS = {
    "Mexico": "🇲🇽",
    "South Africa": "🇿🇦",
    "South Korea": "🇰🇷",
    "Czechia": "🇨🇿",
    "Canada": "🇨🇦",
    "Bosnia and Herzegovina": "🇧🇦",
    "Bosnia": "🇧🇦",
    "Qatar": "🇶🇦",
    "Switzerland": "🇨🇭",
    "United States": "🇺🇸",
    "USA": "🇺🇸",
    "Paraguay": "🇵🇾",
    "Australia": "🇦🇺",
    "Turkey": "🇹🇷",
    "Brazil": "🇧🇷",
    "Morocco": "🇲🇦",
    "Haiti": "🇭🇹",
    "Scotland": SCOTLAND_FLAG,
    "Germany": "🇩🇪",
    "Curacao": "🇨🇼",
    "Curaçao": "🇨🇼",
    "Ivory Coast": "🇨🇮",
    "Cote d'Ivoire": "🇨🇮",
    "Ecuador": "🇪🇨",
    "Netherlands": "🇳🇱",
    "Japan": "🇯🇵",
    "Sweden": "🇸🇪",
    "Tunisia": "🇹🇳",
    "Spain": "🇪🇸",
    "Cape Verde": "🇨🇻",
    "Saudi Arabia": "🇸🇦",
    "Uruguay": "🇺🇾",
    "Belgium": "🇧🇪",
    "Egypt": "🇪🇬",
    "Iran": "🇮🇷",
    "New Zealand": "🇳🇿",
    "France": "🇫🇷",
    "Senegal": "🇸🇳",
    "Iraq": "🇮🇶",
    "Norway": "🇳🇴",
    "Argentina": "🇦🇷",
    "Algeria": "🇩🇿",
    "Austria": "🇦🇹",
    "Jordan": "🇯🇴",
    "Portugal": "🇵🇹",
    "DR Congo": "🇨🇩",
    "Congo DR": "🇨🇩",
    "Uzbekistan": "🇺🇿",
    "Colombia": "🇨🇴",
    "England": ENGLAND_FLAG,
    "Wales": WALES_FLAG,
    "Croatia": "🇭🇷",
    "Ghana": "🇬🇭",
    "Panama": "🇵🇦",
}


def team_flag(team_name):
    name = str(team_name or "").strip()
    return WORLD_CUP_TEAM_FLAGS.get(name, "⚽")


def team_display(team_name):
    name = str(team_name or "").strip()
    return f"{team_flag(name)} {name}" if name else "⚽ Team"


def fixture_display(home, away):
    return f"{team_display(home)} vs {team_display(away)}"


def quality_label(score):
    if score >= 90:
        return "ELITE"
    if score >= 80:
        return "STRONG"
    if score >= 70:
        return "GOOD"
    if score >= 60:
        return "WATCHLIST"
    return "LOW EDGE"


def clean_api_error(error_text):
    text = str(error_text)
    if "apiKey=" in text:
        text = text.split("apiKey=")[0] + "apiKey=HIDDEN"
    if "422 Client Error" in text:
        return "market not supported"
    if "429 Client Error" in text:
        return "API credit/rate limit hit"
    if "401 Client Error" in text:
        return "API key issue"
    return text[:160]

def short_leg_name(leg):
    leg = str(leg)
    leg = leg.replace(" To Win", " Win")
    leg = leg.replace("Over 2.5 Goals", "Over 2.5")
    leg = leg.replace("Under 2.5 Goals", "Under 2.5")
    leg = leg.replace("BTTS Yes", "BTTS")
    leg = leg.replace("BTTS No", "BTTS No")
    return leg



def flagged_leg_name(name):
    text = str(name or "")
    # Add flags to simple market names without changing Over/Under/BTTS-only legs.
    for team, flag in sorted(WORLD_CUP_TEAM_FLAGS.items(), key=lambda item: len(item[0]), reverse=True):
        if text == team:
            return f"{flag} {text}"
        if text.startswith(team + " Win"):
            return text.replace(team, f"{flag} {team}", 1)
        if text.startswith(team + " "):
            return text.replace(team, f"{flag} {team}", 1)
    return text

def compact_legs(legs):
    return " + ".join(short_leg_name(leg) for leg in legs)


def setup_status(score):
    if score >= get_score_threshold():
        return "✅ POST"
    return "❌ BELOW THRESHOLD"



def get_score_threshold():
    return int(globals().get("CURRENT_MIN_FOOTBALL_SCORE", MIN_FOOTBALL_SCORE))


def set_score_threshold(value):
    global CURRENT_MIN_FOOTBALL_SCORE

    try:
        value = int(str(value).strip())
    except Exception:
        return False, "Score must be a number."

    if value < 1 or value > 100:
        return False, "Score must be between 1 and 100."

    CURRENT_MIN_FOOTBALL_SCORE = value
    return True, f"Minimum football score set to {value}."


def build_score_message(args_text=""):
    args_text = str(args_text or "").strip()

    if not args_text:
        return (
            "⚙️ <b>THE BLACK BOOK SCORE</b>\n\n"
            f"Current minimum score: <b>{get_score_threshold()}</b>\n\n"
            "Use:\n"
            "<code>/score 60</code>\n"
            "<code>/score 65</code>\n"
            "<code>/score 70</code>"
        )

    value = args_text.split()[0]
    ok, msg = set_score_threshold(value)

    if ok:
        return (
            "✅ <b>SCORE UPDATED</b>\n\n"
            f"{msg}\n\n"
            "Run <code>/showallfootball</code> or <code>/scanfootball</code>."
        )

    return f"⚠️ <b>SCORE NOT UPDATED</b>\n\n{msg}"


# =========================
# Odds API helpers
# =========================

def odds_api_get(path, params=None):
    if not ODDS_API_KEY:
        raise ValueError("Missing THE_ODDS_API_KEY in Render environment variables.")

    url = f"https://api.the-odds-api.com/v4{path}"
    final_params = params.copy() if params else {}
    final_params["apiKey"] = ODDS_API_KEY

    response = requests.get(url, params=final_params, timeout=25)

    # Invalid sport key, no need to crash the whole scan.
    if response.status_code == 404:
        return None

    response.raise_for_status()
    return response.json()


def get_active_sports():
    return odds_api_get("/sports", params={}) or []


def get_available_soccer_sports():
    soccer = []

    try:
        sports = get_active_sports()
    except Exception:
        return soccer

    for item in sports:
        key = item.get("key", "")
        group = item.get("group", "")
        active = item.get("active", False)

        if active and ("soccer" in key.lower() or group.lower() == "soccer"):
            soccer.append({
                "key": key,
                "title": item.get("title", key),
                "description": item.get("description", ""),
            })

    return soccer


def fetch_football_odds(target_date=None, sport_keys=None):
    all_events_by_id = {}
    errors = []

    # Pull markets separately. If totals or BTTS fails, h2h still works.
    # v5.2 also pulls alternative markets for the Specials Engine. Unsupported
    # markets are ignored without crashing the scan.
    core_markets = ["h2h", "totals", "btts"]
    market_attempts = core_markets + [m for m in SPECIAL_MARKET_ATTEMPTS if m not in core_markets]

    for sport_key in (sport_keys or FOOTBALL_SPORT_KEYS):
        for market_name in market_attempts:
            try:
                data = odds_api_get(
                    f"/sports/{sport_key}/odds",
                    params={
                        "regions": ODDS_REGION,
                        "markets": market_name,
                        "oddsFormat": "decimal",
                        "dateFormat": "iso",
                    },
                )

                if not data:
                    continue

                for event in data:
                    selected_date = target_date or now_utc().date()
                    if not event_is_on_date(event, selected_date):
                        continue

                    event_id = event.get("id") or f"{event.get('home_team')}|{event.get('away_team')}|{event.get('commence_time')}"
                    event["sport_key_used"] = sport_key

                    if event_id not in all_events_by_id:
                        all_events_by_id[event_id] = event
                    else:
                        all_events_by_id[event_id].setdefault("bookmakers", []).extend(event.get("bookmakers", []))

            except Exception as e:
                cleaned = clean_api_error(e)
                if market_name == "h2h" or "API" in cleaned or "limit" in cleaned:
                    errors.append(f"{sport_key}/{market_name}: {cleaned}")

    return list(all_events_by_id.values()), errors


def football_cache_key(target_date=None, sport_keys=None):
    date_label = scan_date_label(target_date or now_utc().date())
    keys = ",".join(sport_keys or FOOTBALL_SPORT_KEYS)
    return f"{date_label}|{keys}"


def save_football_cache(target_date, sport_keys, events, errors=None):
    cache = load_cache_state()
    key = football_cache_key(target_date, sport_keys)
    cache.setdefault("football", {})[key] = {
        "saved_at": now_utc().isoformat(),
        "target_date": scan_date_label(target_date or now_utc().date()),
        "sport_keys": sport_keys or FOOTBALL_SPORT_KEYS,
        "events": events or [],
        "errors": errors or [],
    }
    save_cache_state(cache)


def read_football_cache(target_date=None, sport_keys=None, max_age_hours=18):
    cache = load_cache_state()
    key = football_cache_key(target_date, sport_keys)
    record = cache.get("football", {}).get(key)
    if not record:
        return None, ["cache empty"]
    try:
        saved_at = datetime.fromisoformat(str(record.get("saved_at")).replace("Z", "+00:00"))
        if saved_at.tzinfo is None:
            saved_at = saved_at.replace(tzinfo=timezone.utc)
        age_hours = (now_utc() - saved_at.astimezone(timezone.utc)).total_seconds() / 3600
        if age_hours > max_age_hours:
            return None, ["cache expired"]
    except Exception:
        return None, ["cache timestamp invalid"]
    return record.get("events", []), record.get("errors", [])


def refresh_football_cache(target_date=None, sport_keys=None):
    events, errors = fetch_football_odds(target_date, sport_keys)
    save_football_cache(target_date, sport_keys or FOOTBALL_SPORT_KEYS, events, errors)
    return events, errors


def cached_or_refresh_football_odds(target_date=None, sport_keys=None):
    events, errors = read_football_cache(target_date, sport_keys)
    if events is not None:
        return events, errors
    return refresh_football_cache(target_date, sport_keys)


# =========================
# Market extraction
# =========================

def get_best_market_prices(event):
    home = event.get("home_team", "")
    away = event.get("away_team", "")

    prices = {
        "home": None,
        "away": None,
        "draw": None,
        "over_25": None,
        "under_25": None,
        "btts_yes": None,
        "btts_no": None,
        "bookmakers": set(),
    }

    for bookmaker in event.get("bookmakers", []):
        title = bookmaker.get("title", bookmaker.get("key", "Bookmaker"))
        prices["bookmakers"].add(title)

        for market in bookmaker.get("markets", []):
            key = market.get("key")

            for outcome in market.get("outcomes", []):
                name = outcome.get("name")
                price = safe_float(outcome.get("price"))
                point = safe_float(outcome.get("point"))

                if price is None:
                    continue

                if key == "h2h":
                    if name == home:
                        if prices["home"] is None or price > prices["home"]["price"]:
                            prices["home"] = {"name": name, "price": price, "bookmaker": title}
                    elif name == away:
                        if prices["away"] is None or price > prices["away"]["price"]:
                            prices["away"] = {"name": name, "price": price, "bookmaker": title}
                    elif str(name).lower() == "draw":
                        if prices["draw"] is None or price > prices["draw"]["price"]:
                            prices["draw"] = {"name": name, "price": price, "bookmaker": title}

                elif key == "totals" and point is not None and abs(point - 2.5) < 0.01:
                    if str(name).lower() == "over":
                        if prices["over_25"] is None or price > prices["over_25"]["price"]:
                            prices["over_25"] = {"name": "Over 2.5 Goals", "price": price, "bookmaker": title}
                    elif str(name).lower() == "under":
                        if prices["under_25"] is None or price > prices["under_25"]["price"]:
                            prices["under_25"] = {"name": "Under 2.5 Goals", "price": price, "bookmaker": title}

                elif key == "btts":
                    if str(name).lower() == "yes":
                        if prices["btts_yes"] is None or price > prices["btts_yes"]["price"]:
                            prices["btts_yes"] = {"name": "BTTS Yes", "price": price, "bookmaker": title}
                    elif str(name).lower() == "no":
                        if prices["btts_no"] is None or price > prices["btts_no"]["price"]:
                            prices["btts_no"] = {"name": "BTTS No", "price": price, "bookmaker": title}

    prices["bookmaker_count"] = len(prices["bookmakers"])
    prices["bookmakers"] = sorted(list(prices["bookmakers"]))

    return prices


def choose_favourite(prices):
    home = prices.get("home")
    away = prices.get("away")

    if not home or not away:
        return None

    if home["price"] <= away["price"]:
        return {
            "team": home["name"],
            "odds": home["price"],
            "bookmaker": home["bookmaker"],
            "side": "home",
        }

    return {
        "team": away["name"],
        "odds": away["price"],
        "bookmaker": away["bookmaker"],
        "side": "away",
    }


# =========================
# Scoring engine
# =========================

def score_football_event(event):
    prices = get_best_market_prices(event)
    favourite = choose_favourite(prices)

    if not favourite:
        return None

    fav_odds = favourite["odds"]
    fav_prob = implied_probability(fav_odds)

    score = 0
    reasons = []
    warnings = []

    # Favourite strength
    if fav_prob >= 0.72:
        score += 28
        reasons.append("Strong favourite profile")
    elif fav_prob >= 0.62:
        score += 24
        reasons.append("Good favourite profile")
    elif fav_prob >= 0.54:
        score += 18
        reasons.append("Moderate favourite profile")
    else:
        score += 8
        warnings.append("Favourite is not strongly priced")

    # Price sanity
    if 1.35 <= fav_odds <= 2.10:
        score += 14
        reasons.append("Favourite odds inside usable range")
    elif fav_odds < 1.35:
        score += 6
        warnings.append("Favourite odds may be too short")
    else:
        score += 4
        warnings.append("Favourite odds may be too risky")

    # Goals market
    over_25 = prices.get("over_25")
    under_25 = prices.get("under_25")

    if over_25 and under_25:
        over_prob = implied_probability(over_25["price"])
        under_prob = implied_probability(under_25["price"])

        if over_prob >= under_prob:
            score += 18
            reasons.append("Goal market supports an attacking game")
        elif abs(over_prob - under_prob) <= 0.04:
            score += 13
            reasons.append("Goal market is balanced")
        else:
            score += 7
            warnings.append("Goal market leans lower scoring")
    else:
        score += 4
        warnings.append("Limited goal market data")

    # BTTS market
    btts_yes = prices.get("btts_yes")
    btts_no = prices.get("btts_no")

    if btts_yes and btts_no:
        yes_prob = implied_probability(btts_yes["price"])
        no_prob = implied_probability(btts_no["price"])

        if yes_prob >= no_prob:
            score += 12
            reasons.append("BTTS market supports both teams scoring")
        else:
            score += 9
            reasons.append("BTTS market supports cleaner favourite script")
    else:
        score += 3
        warnings.append("Limited BTTS market data")

    # Bookmaker coverage
    bookmaker_count = prices.get("bookmaker_count", 0)

    if bookmaker_count >= 5:
        score += 14
        reasons.append("Multiple bookmakers available")
    elif bookmaker_count >= 3:
        score += 10
        reasons.append("Reasonable bookmaker coverage")
    elif bookmaker_count >= 1:
        score += 5
        warnings.append("Limited bookmaker coverage")

    # Market coverage
    available_markets = 0
    for key in ["home", "away", "draw", "over_25", "under_25", "btts_yes", "btts_no"]:
        if prices.get(key):
            available_markets += 1

    if available_markets >= 6:
        score += 14
        reasons.append("Good market coverage")
    elif available_markets >= 4:
        score += 8
        reasons.append("Basic market coverage")
    else:
        score += 2
        warnings.append("Not enough markets to build full setup")

    score = min(score, 100)

    confidence = quality_label(score)

    return {
        "event": event,
        "prices": prices,
        "favourite": favourite,
        "score": score,
        "confidence": confidence,
        "reasons": reasons,
        "warnings": warnings,
    }




# =========================
# Premium formatting helpers
# =========================

def black_book_footer():
    return "━━━━━━━━━━━━━━\n📚 <b>THE BLACK BOOK</b>\n<i>SVR Selection Engine</i>"



def compact_score_line(fixture_score, combo_score=None):
    if combo_score is None:
        return f"🔥 Fixture Score: <b>{fixture_score}/100</b>"

    return (
        f"🔥 Fixture Score: <b>{fixture_score}/100</b>\n"
        f"🧠 Combo Score: <b>{combo_score}/100</b>"
    )

def premium_combo_card(label, combo, stake=None):
    if not combo:
        return ""

    if stake is None:
        return (
            f"{label}\n"
            f"{compact_legs(combo['leg_names'])}\n"
            f"{format_odds(combo['odds'])}"
        )

    return (
        f"{label}\n"
        f"{compact_legs(combo['leg_names'])}\n"
        f"{format_odds(combo['odds'])} | {money(stake)} → {money(float(stake) * float(combo['odds']))}"
    )


def daily_header(title, target_date=None, league_key=None, fixtures=None, qualified=None, min_score=None):
    lines = [
        "📚 <b>THE BLACK BOOK</b>",
        title,
        "",
        f"📅 Date: <b>{scan_date_label(target_date or now_utc().date())}</b>",
    ]

    if league_key is not None:
        lines.append(f"🏆 League: <b>{league_display_name(league_key)}</b>")

    if fixtures is not None:
        lines.append(f"Fixtures: <b>{fixtures}</b>")

    if qualified is not None:
        lines.append(f"Qualified: <b>{qualified}</b>")

    if min_score is not None:
        lines.append(f"Min Score: <b>{min_score}</b>")

    return "\n".join(lines)


def resolve_topic_id(topic_id):
    if topic_id is None:
        return None
    try:
        return int(str(topic_id).strip())
    except Exception:
        return None


# =========================
# Assessment engine
# =========================

def make_leg(name, odds, leg_type, confidence, bookmaker=None, tags=None):
    if odds is None:
        return None

    try:
        odds = float(odds)
    except Exception:
        return None

    if odds <= 1:
        return None

    return {
        "name": name,
        "odds": odds,
        "type": leg_type,
        "confidence": int(confidence),
        "bookmaker": bookmaker or "Market",
        "tags": tags or [],
    }


def build_candidate_legs(scored):
    prices = scored["prices"]
    fav = scored["favourite"]

    legs = []

    home = prices.get("home")
    away = prices.get("away")
    draw = prices.get("draw")
    over_25 = prices.get("over_25")
    under_25 = prices.get("under_25")
    btts_yes = prices.get("btts_yes")
    btts_no = prices.get("btts_no")

    fav_team = fav["team"]
    fav_odds = fav["odds"]
    fav_prob = implied_probability(fav_odds)

    if fav_prob >= 0.70:
        fav_conf = 88
    elif fav_prob >= 0.62:
        fav_conf = 80
    elif fav_prob >= 0.54:
        fav_conf = 68
    else:
        fav_conf = 52

    leg = make_leg(
        f"{fav_team} To Win",
        fav_odds,
        "winner",
        fav_conf,
        fav.get("bookmaker"),
        tags=["safe", "main"],
    )
    if leg:
        legs.append(leg)

    if draw:
        leg = make_leg(
            "Draw",
            draw["price"],
            "draw",
            42 if draw["price"] >= 3.0 else 55,
            draw["bookmaker"],
            tags=["cover", "hedge"],
        )
        if leg:
            legs.append(leg)

    # Outsider win only as a risky candidate.
    if home and away:
        outsider = home if home["price"] > away["price"] else away
        leg = make_leg(
            f"{outsider['name']} To Win",
            outsider["price"],
            "outsider",
            30,
            outsider["bookmaker"],
            tags=["risky"],
        )
        if leg:
            legs.append(leg)

    if over_25:
        over_conf = 70 if over_25["price"] <= 2.10 else 58
        leg = make_leg(
            "Over 2.5 Goals",
            over_25["price"],
            "goals",
            over_conf,
            over_25["bookmaker"],
            tags=["goals", "value"],
        )
        if leg:
            legs.append(leg)

    if under_25:
        under_conf = 65 if under_25["price"] <= 2.10 else 54
        leg = make_leg(
            "Under 2.5 Goals",
            under_25["price"],
            "goals",
            under_conf,
            under_25["bookmaker"],
            tags=["cover", "goals"],
        )
        if leg:
            legs.append(leg)

    if btts_yes:
        yes_conf = 68 if btts_yes["price"] <= 2.10 else 56
        leg = make_leg(
            "BTTS Yes",
            btts_yes["price"],
            "btts",
            yes_conf,
            btts_yes["bookmaker"],
            tags=["value", "goals"],
        )
        if leg:
            legs.append(leg)

    if btts_no:
        no_conf = 62 if btts_no["price"] <= 2.20 else 52
        leg = make_leg(
            "BTTS No",
            btts_no["price"],
            "btts",
            no_conf,
            btts_no["bookmaker"],
            tags=["cover"],
        )
        if leg:
            legs.append(leg)

    return legs



def combo_has_conflict(legs):
    names = {leg["name"] for leg in legs}
    result_types = {"winner", "draw", "outsider"}

    if "Over 2.5 Goals" in names and "Under 2.5 Goals" in names:
        return True
    if "BTTS Yes" in names and "BTTS No" in names:
        return True
    if sum(1 for leg in legs if leg["type"] in result_types) > 1:
        return True

    return False


def combo_correlation_score(legs):
    names = {leg["name"] for leg in legs}
    types = {leg["type"] for leg in legs}

    score = 50

    if "winner" in types and "goals" in types:
        score += 25
    if "winner" in types and "Over 2.5 Goals" in names:
        score += 8
    if "winner" in types and "Under 2.5 Goals" in names:
        score += 6
    if "goals" in types and "btts" in types and "Over 2.5 Goals" in names and "BTTS Yes" in names:
        score += 14
    if "draw" in types and "Under 2.5 Goals" in names:
        score += 6
    if "outsider" in types:
        score -= 16

    return max(0, min(score, 100))


def combo_value_score(odds):
    if odds < 1.30:
        return 10
    if odds < 1.60:
        return 38
    if odds < 2.10:
        return 64
    if odds < 3.50:
        return 88
    if odds < 5.50:
        return 78
    if odds < 8.50:
        return 58
    return 32


def combo_risk_penalty(legs, odds):
    penalty = 0

    if len(legs) == 2:
        penalty += 4
    elif len(legs) >= 3:
        penalty += 14

    if odds >= 6:
        penalty += 6
    if odds >= 10:
        penalty += 16
    if any(leg["type"] == "outsider" for leg in legs):
        penalty += 18

    return penalty


def assess_combo(legs):
    if not legs or combo_has_conflict(legs):
        return None

    odds = 1.0
    for leg in legs:
        odds *= float(leg["odds"])

    odds = round(odds, 2)

    confidence = sum(leg["confidence"] for leg in legs) / len(legs)
    value = combo_value_score(odds)
    correlation = combo_correlation_score(legs)
    risk_penalty = combo_risk_penalty(legs, odds)

    types = {leg["type"] for leg in legs}
    bonus = 0

    if "winner" in types and "goals" in types:
        bonus += 12
    if len(legs) == 1 and "winner" in types:
        bonus += 2
    if "draw" in types:
        bonus -= 4
    if "outsider" in types:
        bonus -= 10

    final_score = round(
        (confidence * 0.42)
        + (value * 0.30)
        + (correlation * 0.28)
        + bonus
        - risk_penalty
    )

    final_score = max(0, min(100, final_score))

    return {
        "legs": legs,
        "leg_names": [leg["name"] for leg in legs],
        "odds": odds,
        "score": int(final_score),
        "confidence_component": int(confidence),
        "value_component": int(value),
        "correlation_component": int(correlation),
        "risk_penalty": int(risk_penalty),
        "type_count": len(legs),
    }


def generate_candidate_combos(scored):
    legs = build_candidate_legs(scored)
    combos = []
    max_legs = max(1, min(MAX_COMBO_LEGS, 3))

    for size in range(1, max_legs + 1):
        for parts in itertools.combinations(legs, size):
            assessed = assess_combo(list(parts))
            if assessed:
                combos.append(assessed)

    unique = {}
    for combo in combos:
        key = tuple(sorted(combo["leg_names"]))
        if key not in unique or combo["score"] > unique[key]["score"]:
            unique[key] = combo

    combos = list(unique.values())
    combos.sort(key=lambda item: (item["score"], item["odds"]), reverse=True)
    return combos


def select_best_setup(scored):
    combos = generate_candidate_combos(scored)
    fav = scored["favourite"]
    fav_name = f"{fav['team']} To Win"

    singles = [c for c in combos if c["type_count"] == 1]
    doubles = [c for c in combos if c["type_count"] == 2]
    trebles = [c for c in combos if c["type_count"] >= 3]

    fav_safe = next((c for c in singles if c["leg_names"] == [fav_name]), None)
    safe_candidates = [
        c for c in singles
        if c["odds"] <= 2.40
        and c["score"] >= 45
        and not any(leg["type"] == "outsider" for leg in c["legs"])
    ]
    safe = fav_safe if fav_safe and fav_safe["score"] >= 45 else max(
        safe_candidates,
        key=lambda c: (c["score"], -c["odds"]),
        default=None,
    )

    value_candidates = [
        c for c in doubles
        if any(leg["type"] == "winner" for leg in c["legs"])
        and any(leg["type"] == "goals" for leg in c["legs"])
        and 1.70 <= c["odds"] <= 5.50
        and c["score"] >= MIN_VALUE_COMBO_SCORE
    ]

    if not value_candidates:
        value_candidates = [
            c for c in doubles
            if 1.70 <= c["odds"] <= 5.50
            and c["score"] >= MIN_VALUE_COMBO_SCORE
        ]

    value = max(value_candidates, key=lambda c: (c["score"], c["odds"]), default=None)
    cover = safe

    if not cover:
        draw_single = next((c for c in singles if c["leg_names"] == ["Draw"]), None)
        if draw_single and draw_single["odds"] <= 5.50:
            cover = draw_single

    risky_candidates = [
        c for c in (trebles + doubles)
        if 2.70 <= c["odds"] <= 9.00
        and c["score"] >= MIN_RISKY_COMBO_SCORE
        and any(leg["type"] == "winner" for leg in c["legs"])
    ]
    risky = max(risky_candidates, key=lambda c: (c["score"], c["odds"]), default=None)

    best_combo_score = max([c["score"] for c in combos], default=0)

    return {
        "safe": safe,
        "cover": cover,
        "value": value,
        "risky": risky,
        "combos": combos,
        "best_combo_score": best_combo_score,
    }


def fixture_assessment_score(scored, setup):
    score = scored["score"]

    value = setup.get("value")
    risky = setup.get("risky")
    safe = setup.get("safe")

    if value:
        score += int((value["score"] - 50) * 0.35)
    else:
        score -= 10

    if risky:
        score += int((risky["score"] - 50) * 0.15)
    else:
        score -= 3

    if safe and safe["score"] >= 55:
        score += 3

    return max(0, min(100, score))



def build_combo_section(label, combo, stake):
    if not combo:
        return ""

    return premium_combo_card(label, combo, stake=stake)


def build_football_setup_message(scored):
    event = scored["event"]
    setup = select_best_setup(scored)
    assessed_score = fixture_assessment_score(scored, setup)

    home = event.get("home_team", "Home")
    away = event.get("away_team", "Away")
    sport_key = event.get("sport_key_used", event.get("sport_key", "football"))
    kickoff = kickoff_text(event.get("commence_time"))

    safe = setup.get("safe")
    value = setup.get("value")
    risky = setup.get("risky")

    if not value and not risky:
        return None

    lines = [
        "📚 <b>THE BLACK BOOK SVR</b>",
        "",
        f"<b>{fixture_display(home, away)}</b>",
        f"🏆 {compact_league_name(sport_key)} | 🕒 {kickoff}",
        "",
        f"🔥 Fixture: <b>{assessed_score}/100</b> | 🧠 Combo: <b>{setup['best_combo_score']}/100</b>",
        "",
        "━━━━━━━━━━━━━━",
    ]

    if safe:
        lines.append(premium_combo_card("🟢 <b>SAFE</b>", safe, 10))
        lines.append("")

    if value:
        lines.append(premium_combo_card("🟡 <b>VALUE ⭐</b>", value, 10))
        lines.append("")

    if risky and risky != value:
        lines.append(premium_combo_card("🔴 <b>RISKY ⚠️</b>", risky, 3))
        lines.append("")

    bot_pick = None
    lines.append(bot_pick_line(setup))

    return "\n".join(lines)


# =========================
# Scanner runner
# =========================

def scan_football(target_date=None, sport_keys=None):
    events, errors = fetch_football_odds(target_date, sport_keys)
    scored_events = []

    for event in events:
        scored = score_football_event(event)

        if not scored:
            continue

        setup = select_best_setup(scored)
        assessed_score = fixture_assessment_score(scored, setup)

        if assessed_score < get_score_threshold():
            continue

        message = build_football_setup_message(scored)

        if not message:
            continue

        scored["message"] = message
        scored["assessment_score"] = assessed_score
        scored["setup"] = setup
        scored_events.append(scored)

    scored_events.sort(key=lambda item: item.get("assessment_score", item["score"]), reverse=True)

    return scored_events[:MAX_FOOTBALL_POSTS], errors, len(events)


def run_football_scan(post_to_topic=True, target_date=None, sport_keys=None, league_key=None):
    setups, errors, scanned_count = scan_football(target_date, sport_keys)

    posts_sent = 0
    send_errors = []

    if post_to_topic:
        for setup in setups:
            response = send_to_football_topic(setup["message"])

            if response.status_code == 200:
                posts_sent += 1
            else:
                send_errors.append(response.text)

    summary = (
        "📖 <b>THE BLACK BOOK SCAN</b>\n\n"
        f"📅 Date: <b>{scan_date_label(target_date or now_utc().date())}</b>\n"
        f"🏆 League: <b>{league_display_name(league_key)}</b>\n"
        f"⚽ Fixtures: <b>{scanned_count}</b>\n"
        f"🔥 Setups: <b>{len(setups)}</b>\n"
        f"📤 Posted: <b>{posts_sent}</b>\n"
        f"⚙️ Score: <b>{get_score_threshold()}</b>\n\n"
    )

    if not setups:
        summary += "No qualifying setups found today. Run /showallfootball to see scores.\n"

    if errors:
        summary += "\n<b>API notes:</b>\n" + "\n".join([f"• {e}" for e in errors[:5]]) + "\n"

    if send_errors:
        summary += "\n<b>Telegram send errors:</b>\n" + "\n".join(send_errors[:3]) + "\n"

    return {
        "setups": setups,
        "errors": errors,
        "scanned_count": scanned_count,
        "posts_sent": posts_sent,
        "summary": summary,
    }


def scan_all_football_scores(limit=10, target_date=None, sport_keys=None):
    events, errors = fetch_football_odds(target_date, sport_keys)
    scored_events = []

    for event in events:
        scored = score_football_event(event)
        if scored:
            scored_events.append(scored)

    scored_events.sort(key=lambda item: item.get("assessment_score", item["score"]), reverse=True)
    return scored_events[:limit], errors, len(events)


def build_showallfootball_message(limit=10, target_date=None, sport_keys=None, league_key=None):
    scored_events, errors, scanned_count = scan_all_football_scores(limit=limit, target_date=target_date, sport_keys=sport_keys)

    lines = [
        "⚽ <b>THE BLACK BOOK FOOTBALL SCORES</b>",
        "",
        f"Date: <b>{scan_date_label(target_date or now_utc().date())}</b>",
        f"League: <b>{league_display_name(league_key)}</b>",
        f"Fixtures scanned: <b>{scanned_count}</b>",
        f"Showing top: <b>{len(scored_events)}</b>",
        f"Post threshold: <b>{get_score_threshold()}</b>",
        "",
    ]

    if not scored_events:
        lines.append("No scorable football fixtures found today.")
    else:
        for i, scored in enumerate(scored_events, start=1):
            event = scored["event"]
            home = event.get("home_team", "Home")
            away = event.get("away_team", "Away")
            fav = scored["favourite"]
            setup = select_best_setup(scored)
            assessed_score = fixture_assessment_score(scored, setup)
            status = setup_status(assessed_score)
            value = setup.get("value")
            lines.append(
                f"<b>{i}. {home} vs {away}</b>\n"
                f"{status} — <b>{assessed_score}/100</b> — {quality_label(assessed_score)}\n"
                f"Best: {compact_legs(value['leg_names']) + ' @ ' + format_odds(value['odds']) if value else fav['team'] + ' @ ' + format_odds(fav['odds'])}\n"
            )

    if errors:
        lines.append("<b>API notes:</b>")
        for err in errors[:4]:
            lines.append(f"• {err}")

    return "\n".join(lines)


def clone_combo_with_names(base_combo, leg_names, odds, score_adjust=0):
    if not base_combo:
        return None

    return {
        "legs": base_combo.get("legs", []),
        "leg_names": leg_names,
        "odds": round(float(odds), 2),
        "score": max(0, min(100, int(base_combo.get("score", 50)) + int(score_adjust))),
        "type_count": len(leg_names),
    }


def build_acca_combo_variants(row):
    setup = row.get("setup", {})
    safe = setup.get("safe")
    value = setup.get("value")
    risky = setup.get("risky")

    safe_acca = safe
    value_acca = None

    if safe and value:
        safe_name = safe["leg_names"][0] if safe.get("leg_names") else None
        value_names = value.get("leg_names", [])

        if safe_name and any("Over 2.5" in x for x in value_names):
            value_acca = clone_combo_with_names(
                value,
                [safe_name, "Over 1.5 Goals"],
                max(float(safe["odds"]) * 1.45, float(safe["odds"]) + 0.35),
                score_adjust=5,
            )

        elif safe_name and any("Under 2.5" in x for x in value_names):
            value_acca = clone_combo_with_names(
                safe,
                [safe_name],
                float(safe["odds"]),
                score_adjust=3,
            )

        else:
            value_acca = value

    if not value_acca:
        value_acca = value or safe

    risky_acca = risky or value

    return {
        "safe_acca": safe_acca,
        "value_acca": value_acca,
        "risky_acca": risky_acca,
    }


def acca_line(row, combo_type):
    event = row["event"]
    combo = row[combo_type]
    home = event.get("home_team", "Home")
    away = event.get("away_team", "Away")
    kickoff = kickoff_text(event.get("commence_time"))

    return (
        f"<b>{fixture_display(home, away)}</b>\n"
        f"🕒 {kickoff}\n"
        f"{compact_legs(combo['leg_names'])}\n"
        f"{format_odds(combo['odds'])} | Score <b>{row['assessment_score']}/100</b>"
    )


def total_acca_odds(rows, combo_type):
    odds = 1.0
    for row in rows:
        combo = row.get(combo_type)
        if not combo:
            return 0
        odds *= float(combo["odds"])
    return round(odds, 2)


def choose_acca_rows(rows, combo_type, min_odds, max_odds):
    from itertools import combinations

    available = [row for row in rows if row.get(combo_type)]
    available.sort(key=lambda row: (row["assessment_score"], row[combo_type]["score"]), reverse=True)

    best = []
    best_gap = 999999
    max_legs = min(DAILY_ACCA_MAX_LEGS, len(available))

    for size in range(2, max_legs + 1):
        for combo_rows in combinations(available, size):
            combo_rows = list(combo_rows)
            odds = total_acca_odds(combo_rows, combo_type)
            if odds <= 0:
                continue

            if min_odds <= odds <= max_odds:
                return combo_rows

            mid = (min_odds + max_odds) / 2
            gap = abs(odds - mid)
            if odds <= max_odds * 1.35 and gap < best_gap:
                best = combo_rows
                best_gap = gap

    return best


def build_acca_section(title, rows, combo_type, stake, min_odds, max_odds):
    selected = choose_acca_rows(rows, combo_type, min_odds, max_odds)

    if len(selected) < 2:
        return (
            f"{title}\n"
            f"No qualifying acca in target range {format_odds(min_odds)} - {format_odds(max_odds)}."
        )

    total_odds = total_acca_odds(selected, combo_type)
    lines = [
        title,
        f"Target: <b>{format_odds(min_odds)} - {format_odds(max_odds)}</b>",
        "",
    ]

    for index, row in enumerate(selected, start=1):
        event = row["event"]
        combo = row[combo_type]
        home = event.get("home_team", "Home")
        away = event.get("away_team", "Away")
        kickoff = kickoff_text(event.get("commence_time"))

        lines.append(
            f"<b>{index}. {fixture_display(home, away)}</b>\n"
            f"🕒 {kickoff}\n"
            f"🎯 {compact_legs(combo['leg_names'])}\n"
            f"📊 {format_odds(combo['odds'])} | 🔥 {row['assessment_score']}/100\n"
        )

    lines.extend([
        "━━━━━━━━━━━━━━",
        f"📊 Total odds: <b>{format_odds(total_odds)}</b>",
        f"💰 Stake: <b>{money(stake)}</b>",
        f"🏦 Return: <b>{money(float(stake) * float(total_odds))}</b>",
    ])

    return "\n".join(lines)


def build_daily_acca_message(target_date=None, sport_keys=None, league_key=None):
    events, errors = cached_or_refresh_football_odds(target_date, sport_keys)
    rows = []

    for event in events:
        scored = score_football_event(event)
        if not scored:
            continue

        setup = select_best_setup(scored)
        assessed_score = fixture_assessment_score(scored, setup)

        if assessed_score < DAILY_ACCA_MIN_SCORE:
            continue

        row = {
            "event": event,
            "assessment_score": assessed_score,
            "setup": setup,
        }
        row.update(build_acca_combo_variants(row))
        rows.append(row)

    rows.sort(key=lambda row: row["assessment_score"], reverse=True)

    lines = [
        daily_header(
            "🎟️ <b>DAILY ACCAS</b>",
            target_date=target_date,
            league_key=league_key,
            fixtures=len(events),
            qualified=len(rows),
            min_score=DAILY_ACCA_MIN_SCORE,
        ),
        "",
        "<i>Built independently from singles to reduce duplicate risk.</i>",
        "",
    ]

    if len(rows) < 2:
        lines.append("Not enough strong picks to build daily accas.")
        if errors:
            lines.append("")
            lines.append("<b>API notes:</b>")
            for err in errors[:4]:
                lines.append(f"• {err}")
        return "\n".join(lines)

    lines.append(build_acca_section("🟢 <b>SAFE ACCA</b>", rows, "safe_acca", 2, SAFE_ACCA_MIN_ODDS, SAFE_ACCA_MAX_ODDS))
    lines.append("")
    lines.append("━━━━━━━━━━━━━━━━")
    lines.append("")
    lines.append(build_acca_section("🟡 <b>VALUE ACCA ⭐</b>", rows, "value_acca", 1, VALUE_ACCA_MIN_ODDS, VALUE_ACCA_MAX_ODDS))
    lines.append("")
    lines.append("━━━━━━━━━━━━━━━━")
    lines.append("")
    lines.append(build_acca_section("🔴 <b>RISKY ACCA ⚠️</b>", rows, "risky_acca", 1, RISKY_ACCA_MIN_ODDS, RISKY_ACCA_MAX_ODDS))

    if errors:
        lines.append("")
        lines.append("<b>API notes:</b>")
        for err in errors[:4]:
            lines.append(f"• {err}")

    lines.append("")
    lines.append("<i>Accas are higher risk. Keep stakes small.</i>")
    lines.append("")
    lines.append(black_book_footer())

    return "\n".join(lines)



def build_previewfootball_message(limit=5, target_date=None, sport_keys=None, league_key=None):
    events, errors = fetch_football_odds(target_date, sport_keys)
    rows = []

    for event in events:
        scored = score_football_event(event)
        if not scored:
            continue

        setup = select_best_setup(scored)
        assessed_score = fixture_assessment_score(scored, setup)
        rows.append({
            "event": event,
            "setup": setup,
            "assessed_score": assessed_score,
        })

    rows.sort(key=lambda r: (r["assessed_score"], r["setup"]["best_combo_score"]), reverse=True)

    lines = [
        "🧠 <b>THE BLACK BOOK PREVIEW</b>",
        "",
        f"Date: <b>{scan_date_label(target_date or now_utc().date())}</b>",
        f"League: <b>{league_display_name(league_key)}</b>",
        f"Fixtures: <b>{len(events)}</b>",
        f"Post score: <b>{get_score_threshold()}</b>",
        "",
    ]

    if not rows:
        lines.append("No scorable fixtures found.")
    else:
        for index, row in enumerate(rows[:limit], start=1):
            event = row["event"]
            setup = row["setup"]
            home = event.get("home_team", "Home")
            away = event.get("away_team", "Away")
            status = "✅ POST" if row["assessed_score"] >= get_score_threshold() else "❌ NO POST"
            pick = setup.get("value") or setup.get("safe") or setup.get("risky")
            pick_text = "None"
            if pick:
                pick_text = f"{compact_legs(pick['leg_names'])} @ {format_odds(pick['odds'])}"

            lines.append(
                f"<b>{index}. {fixture_display(home, away)}</b>\n"
                f"{status} | Fixture <b>{row['assessed_score']}/100</b> | Combo <b>{setup['best_combo_score']}/100</b>\n"
                f"Pick: {pick_text}\n"
            )

    if errors:
        lines.append("<b>API notes:</b>")
        for err in errors[:4]:
            lines.append(f"• {err}")

    return "\n".join(lines)


def build_settings_message():
    return (
        "⚙️ <b>THE BLACK BOOK SETTINGS</b>\n\n"
        f"Post score: <b>{get_score_threshold()}</b>\n"
        f"Max football posts: <b>{MAX_FOOTBALL_POSTS}</b>\n"
        f"Daily acca min score: <b>{DAILY_ACCA_MIN_SCORE}</b>\n"
        f"Daily acca max legs: <b>{DAILY_ACCA_MAX_LEGS}</b>\n\n"
        f"Football SVR Topic: <b>{FOOTBALL_SVR_TOPIC_ID}</b>\n"
        f"Football Accas Topic: <b>{FOOTBALL_ACCAS_TOPIC_ID}</b>\n"
        f"Football Results Topic: <b>{FOOTBALL_RESULTS_TOPIC_ID}</b>\n"
        f"Specials Topic: <b>{SPECIALS_TOPIC_ID}</b>\n"
    )



# =========================
# v3.8 Smarter BOT PICK + service updates
# =========================

def combo_fragility_penalty(combo):
    if not combo:
        return 0
    names = combo.get("leg_names", [])
    joined = " + ".join(names)
    odds = float(combo.get("odds", 1) or 1)
    score = int(combo.get("score", 50) or 50)
    penalty = 0

    if len(names) >= 2:
        penalty += 8 * (len(names) - 1)
    if "Under 2.5" in joined and any("Win" in x for x in names):
        penalty += 20
    elif "Under 2.5" in joined:
        penalty += 10
    if "BTTS" in joined and any("Win" in x for x in names):
        penalty += 12
    if odds >= 4:
        penalty += 10
    if odds >= 7:
        penalty += 18

    return max(0, min(100, score - penalty))


def choose_bot_pick(setup):
    candidates = []

    if setup.get("safe"):
        safe = setup["safe"]
        candidates.append({
            "key": "safe",
            "label": "🟢 SAFE",
            "combo": safe,
            "reliability": combo_fragility_penalty(safe) + 8,
            "reason": "Strongest reliability profile."
        })

    if setup.get("value"):
        value = setup["value"]
        names = " + ".join(value.get("leg_names", []))
        reason = "Best balance of price and reliability."
        if "Under 2.5" in names and any("Win" in x for x in value.get("leg_names", [])):
            reason = "Winner read is stronger than the goals market."
        candidates.append({
            "key": "value",
            "label": "🟡 VALUE",
            "combo": value,
            "reliability": combo_fragility_penalty(value),
            "reason": reason
        })

    if setup.get("risky"):
        risky = setup["risky"]
        candidates.append({
            "key": "risky",
            "label": "🔴 RISKY",
            "combo": risky,
            "reliability": combo_fragility_penalty(risky) - 10,
            "reason": "Higher upside, selected only when reliability still holds."
        })

    if not candidates:
        return None

    safe = next((x for x in candidates if x["key"] == "safe"), None)
    value = next((x for x in candidates if x["key"] == "value"), None)
    if safe and value:
        value_names = " + ".join(value["combo"].get("leg_names", []))
        if "Under 2.5" in value_names and value["reliability"] < safe["reliability"] + 6:
            safe["reason"] = "Strong winner read, goals market less reliable."
            return safe

    candidates.sort(key=lambda x: x["reliability"], reverse=True)
    return candidates[0]


def bot_pick_line(setup):
    pick = choose_bot_pick(setup)
    if not pick:
        return "🎯 <b>BOT PICK:</b> None"
    return (
        f"🎯 <b>BOT PICK:</b> {pick['label']}\n"
        f"{compact_legs(pick['combo']['leg_names'])}\n"
        f"<i>{pick['reason']}</i>"
    )


def london_today():
    return now_utc().astimezone(ZoneInfo("Europe/London")).date()


def london_tomorrow():
    return london_today() + timedelta(days=1)


def build_tomorrow_preview_message():
    target_date = london_tomorrow()
    events, errors = cached_or_refresh_football_odds(target_date, FOOTBALL_SPORT_KEYS)
    rows = []

    for event in events:
        scored = score_football_event(event)
        if not scored:
            continue
        setup = select_best_setup(scored)
        score = fixture_assessment_score(scored, setup)
        if score >= get_score_threshold():
            rows.append({"event": event, "setup": setup, "score": score, "pick": choose_bot_pick(setup)})

    rows.sort(key=lambda r: r["score"], reverse=True)

    lines = [
        "📚 <b>THE BLACK BOOK</b>",
        "🌙 <b>TOMORROW'S PREVIEW</b>",
        "",
        f"📅 Date: <b>{scan_date_label(target_date)}</b>",
        f"Fixtures checked: <b>{len(events)}</b>",
        f"Qualifying setups: <b>{len(rows)}</b>",
        "",
    ]

    if not rows:
        lines.append("No qualifying setups found for tomorrow yet.")
    else:
        lines.append("🔥 <b>Top Setups</b>\n")
        for i, row in enumerate(rows[:5], start=1):
            event = row["event"]
            home = event.get("home_team", "Home")
            away = event.get("away_team", "Away")
            pick = row["pick"]
            pick_text = "None"
            if pick:
                pick_text = f"{pick['label']} — {compact_legs(pick['combo']['leg_names'])}"
            lines.append(
                f"<b>{i}. {fixture_display(home, away)}</b>\n"
                f"🔥 Fixture: <b>{row['score']}/100</b>\n"
                f"🎯 {pick_text}\n"
            )

    if errors:
        lines.append("<b>API notes:</b>")
        for err in errors[:4]:
            lines.append(f"• {err}")

    lines.extend(["━━━━━━━━━━━━━━", "Full accas posted in ⚽ Football Accas.", "📚 The Black Book", "Find The Edge."])
    return "\n".join(lines)


def build_matchday_update_message():
    target_date = london_today()
    events, errors = cached_or_refresh_football_odds(target_date, FOOTBALL_SPORT_KEYS)
    rows = []

    for event in events:
        scored = score_football_event(event)
        if not scored:
            continue
        setup = select_best_setup(scored)
        score = fixture_assessment_score(scored, setup)
        if score >= get_score_threshold():
            rows.append({"event": event, "setup": setup, "score": score, "pick": choose_bot_pick(setup)})

    rows.sort(key=lambda r: r["score"], reverse=True)

    lines = [
        "📚 <b>THE BLACK BOOK</b>",
        "🕛 <b>MATCH DAY UPDATE</b>",
        "",
        f"📅 Date: <b>{scan_date_label(target_date)}</b>",
        f"Fixtures checked: <b>{len(events)}</b>",
        f"Active setups: <b>{len(rows)}</b>",
        "",
    ]

    if not rows:
        lines.append("No active qualifying setups found.")
    else:
        top = rows[0]
        event = top["event"]
        home = event.get("home_team", "Home")
        away = event.get("away_team", "Away")
        lines.append("🔥 <b>Current Top Setup</b>")
        lines.append(f"{fixture_display(home, away)}")
        lines.append(f"Fixture: <b>{top['score']}/100</b>")
        if top["pick"]:
            lines.append(f"🎯 BOT PICK: <b>{top['pick']['label']}</b>")
            lines.append(compact_legs(top["pick"]["combo"]["leg_names"]))
        lines.append("\nNo unnecessary changes unless the data moves clearly.")

    if errors:
        lines.append("")
        lines.append("<b>API notes:</b>")
        for err in errors[:4]:
            lines.append(f"• {err}")

    lines.extend(["━━━━━━━━━━━━━━", "📚 The Black Book", "Find The Edge."])
    return "\n".join(lines)


def build_final_call_message(event, setup, assessed_score):
    home = event.get("home_team", "Home")
    away = event.get("away_team", "Away")
    pick = choose_bot_pick(setup)
    lines = [
        "🚨 <b>FINAL CALL</b>",
        "",
        "📚 <b>THE BLACK BOOK</b>",
        "",
        f"<b>{fixture_display(home, away)}</b>",
        f"⏰ Kick Off: <b>{kickoff_text(event.get('commence_time'))}</b>",
        "",
        "━━━━━━━━━━━━━━",
        "",
        "🎯 <b>BEST BET</b>",
    ]
    if pick:
        lines += [
            f"<b>{pick['label']}</b>",
            compact_legs(pick["combo"]["leg_names"]),
            format_odds(pick["combo"]["odds"]),
            "",
            f"🔥 Fixture Score: <b>{assessed_score}/100</b>",
            f"🧠 Combo Score: <b>{pick['combo'].get('score', 0)}/100</b>",
            f"<i>{pick['reason']}</i>",
        ]
    else:
        lines.append("No official bet available.")
    lines += ["", "━━━━━━━━━━━━━━", "🍀 Good luck to everyone following.", "", "📚 The Black Book", "Find The Edge."]
    return "\n".join(lines)


def build_bets_closed_message(event, setup):
    home = event.get("home_team", "Home")
    away = event.get("away_team", "Away")
    pick = choose_bot_pick(setup)
    lines = [
        "🔒 <b>BETS CLOSED</b>",
        "",
        "📚 <b>THE BLACK BOOK</b>",
        "",
        f"<b>{fixture_display(home, away)}</b>",
        f"Kick Off: <b>{kickoff_text(event.get('commence_time'))}</b>",
        "",
        "All official selections are now locked.",
        "",
    ]
    if pick:
        lines += ["🎯 <b>Official Pick</b>", pick["label"], compact_legs(pick["combo"]["leg_names"]), ""]
    lines += ["Results will be posted in:", "💰 Football Results", "", "📚 The Black Book", "Find The Edge."]
    return "\n".join(lines)


# =========================
# v5.2.2 Manual test/demo cards
# =========================

def demo_alert_event_and_setup():
    """Return a realistic fixture/setup for admin test cards.
    Uses stored fixtures when available, otherwise falls back to a safe demo fixture.
    """
    try:
        store = load_fixture_store()
        fixtures = list((store.get("fixtures") or {}).values())
        fixtures.sort(key=lambda r: str(r.get("commence_time") or ""))
        for record in fixtures:
            setup = record_to_setup(record)
            if setup.get("safe") or setup.get("value") or setup.get("risky"):
                return record_to_event(record), setup, int(record.get("assessment_score", 88) or 88)
    except Exception:
        pass

    demo_time = (now_utc() + timedelta(hours=3)).replace(minute=0, second=0, microsecond=0).isoformat()
    event = {
        "sport_key": "soccer_fifa_world_cup",
        "sport_key_used": "soccer_fifa_world_cup",
        "home_team": "Argentina",
        "away_team": "Egypt",
        "commence_time": demo_time,
    }
    setup = {
        "safe": {"leg_names": ["Argentina To Win"], "odds": 1.40, "score": 86},
        "value": {"leg_names": ["Argentina To Win", "Over 2.5 Goals"], "odds": 2.90, "score": 91},
        "risky": None,
        "best_combo_score": 91,
    }
    return event, setup, 93


def build_test_preview_card():
    event, setup, score = demo_alert_event_and_setup()
    home = event.get("home_team", "Home")
    away = event.get("away_team", "Away")
    pick = choose_bot_pick(setup)
    lines = [
        "🧪 <b>TEST PREVIEW CARD</b>",
        "",
        "📚 <b>THE BLACK BOOK PREVIEW</b>",
        "",
        f"<b>{fixture_display(home, away)}</b>",
        f"🕒 {kickoff_text(event.get('commence_time'))}",
        f"🔥 Fixture Score: <b>{score}/100</b>",
        "",
        "━━━━━━━━━━━━━━",
    ]
    if setup.get("safe"):
        lines += [premium_combo_card("🟢 <b>SAFE</b>", setup["safe"], 10), ""]
    if setup.get("value"):
        lines += [premium_combo_card("🟡 <b>VALUE ⭐</b>", setup["value"], 10), ""]
    if setup.get("risky"):
        lines += [premium_combo_card("🔴 <b>RISKY ⚠️</b>", setup["risky"], 3), ""]
    if pick:
        lines += ["🎯 <b>Current Bot Pick</b>", pick["label"], compact_legs(pick["combo"]["leg_names"]), f"<i>{pick['reason']}</i>"]
    lines += ["", "━━━━━━━━━━━━━━", "This is a test example only.", "📚 The Black Book", "Find The Edge."]
    return "\n".join(lines)


def build_test_matchday_card():
    event, setup, score = demo_alert_event_and_setup()
    home = event.get("home_team", "Home")
    away = event.get("away_team", "Away")
    pick = choose_bot_pick(setup)
    lines = [
        "🧪 <b>TEST MATCH DAY CARD</b>",
        "",
        "🕛 <b>THE BLACK BOOK MATCH DAY UPDATE</b>",
        "",
        f"📅 Date: <b>{scan_date_label(london_today())}</b>",
        "Fixtures checked: <b>1</b>",
        "Active setups: <b>1</b>",
        "",
        "🔥 <b>Current Top Setup</b>",
        f"<b>{fixture_display(home, away)}</b>",
        f"Fixture: <b>{score}/100</b>",
    ]
    if pick:
        lines += [f"🎯 BOT PICK: <b>{pick['label']}</b>", compact_legs(pick["combo"]["leg_names"]), ""]
    lines += ["No unnecessary changes unless the data moves clearly.", "━━━━━━━━━━━━━━", "📚 The Black Book", "Find The Edge."]
    return "\n".join(lines)


def build_test_final_call_card():
    event, setup, score = demo_alert_event_and_setup()
    return "🧪 <b>TEST FINAL CALL CARD</b>\n\n" + build_final_call_message(event, setup, score)


def build_test_bets_closed_card():
    event, setup, score = demo_alert_event_and_setup()
    return "🧪 <b>TEST BETS CLOSED CARD</b>\n\n" + build_bets_closed_message(event, setup)


def run_tomorrow_preview():
    send_to_football_topic(build_tomorrow_preview_message())
    send_to_football_accas_topic(build_daily_acca_message(target_date=london_tomorrow(), sport_keys=FOOTBALL_SPORT_KEYS, league_key="all"))


def run_matchday_update():
    send_to_football_topic(build_matchday_update_message())



# =========================
# v3.9 Alert automation
# =========================

ALERT_STATE_FILE = os.environ.get("ALERT_STATE_FILE", "/tmp/black_book_alert_state.json")
FINAL_CALL_MINUTES_BEFORE = int(os.environ.get("FINAL_CALL_MINUTES_BEFORE", "30") or 30)
FINAL_CALL_WINDOW_MINUTES = int(os.environ.get("FINAL_CALL_WINDOW_MINUTES", "10") or 10)
BETS_CLOSED_WINDOW_MINUTES = int(os.environ.get("BETS_CLOSED_WINDOW_MINUTES", "10") or 10)


def load_alert_state():
    try:
        path = Path(ALERT_STATE_FILE)
        if not path.exists():
            return {}
        return json.loads(path.read_text(encoding="utf-8"))
    except Exception:
        return {}


def save_alert_state(state):
    try:
        path = Path(ALERT_STATE_FILE)
        path.parent.mkdir(parents=True, exist_ok=True)
        path.write_text(json.dumps(state, indent=2, sort_keys=True), encoding="utf-8")
    except Exception:
        pass


def alert_event_key(event):
    home = str(event.get("home_team", "Home"))
    away = str(event.get("away_team", "Away"))
    commence = str(event.get("commence_time", ""))
    sport = str(event.get("sport_key_used", event.get("sport_key", "football")))
    return f"{sport}|{home}|{away}|{commence}"


def minutes_until_kickoff(event):
    kickoff = parse_event_datetime(event.get("commence_time"))
    if not kickoff:
        return None
    now_london = now_utc().astimezone(ZoneInfo("Europe/London"))
    kickoff_london = kickoff.astimezone(ZoneInfo("Europe/London"))
    return (kickoff_london - now_london).total_seconds() / 60


def build_alert_candidates(target_date=None):
    target_date = target_date or london_today()
    events, errors = fetch_football_odds(target_date, FOOTBALL_SPORT_KEYS)
    rows = []

    for event in events:
        scored = score_football_event(event)
        if not scored:
            continue

        setup = select_best_setup(scored)
        assessed_score = fixture_assessment_score(scored, setup)

        if assessed_score < get_score_threshold():
            continue

        mins = minutes_until_kickoff(event)
        if mins is None:
            continue

        rows.append({
            "event": event,
            "setup": setup,
            "score": assessed_score,
            "minutes": mins,
        })

    rows.sort(key=lambda r: r["minutes"])
    return rows, errors


def run_final_call_alerts():
    state = load_alert_state()
    sent = 0
    rows, errors = build_alert_candidates(london_today())

    for row in rows:
        mins = row["minutes"]
        lower = FINAL_CALL_MINUTES_BEFORE - FINAL_CALL_WINDOW_MINUTES
        upper = FINAL_CALL_MINUTES_BEFORE + FINAL_CALL_WINDOW_MINUTES

        if not (lower <= mins <= upper):
            continue

        event_key = alert_event_key(row["event"])
        state_key = f"final_call|{event_key}"

        if state.get(state_key):
            continue

        send_to_football_topic(
            build_final_call_message(row["event"], row["setup"], row["score"])
        )
        state[state_key] = now_utc().isoformat()
        sent += 1

    save_alert_state(state)
    return {"sent": sent, "checked": len(rows), "errors": errors[:4]}


def run_bets_closed_alerts():
    state = load_alert_state()
    sent = 0
    rows, errors = build_alert_candidates(london_today())

    for row in rows:
        mins = row["minutes"]

        if not (-BETS_CLOSED_WINDOW_MINUTES <= mins <= BETS_CLOSED_WINDOW_MINUTES):
            continue

        event_key = alert_event_key(row["event"])
        state_key = f"bets_closed|{event_key}"

        if state.get(state_key):
            continue

        send_to_football_topic(
            build_bets_closed_message(row["event"], row["setup"])
        )
        state[state_key] = now_utc().isoformat()
        sent += 1

    save_alert_state(state)
    return {"sent": sent, "checked": len(rows), "errors": errors[:4]}


def run_alert_automation():
    result = run_stored_fixture_alerts()
    return {
        "ok": True,
        "final_call": {"sent": result.get("final_call_sent", 0), "checked": result.get("checked", 0), "errors": []},
        "bets_closed": {"sent": result.get("bets_closed_sent", 0), "checked": result.get("checked", 0), "errors": []},
    }



def build_alert_status_message():
    store = load_fixture_store()
    final_count = len([r for r in store.get("fixtures", {}).values() if r.get("final_call_sent")])
    closed_count = len([r for r in store.get("fixtures", {}).values() if r.get("bets_closed_sent")])
    return (
        "🚨 <b>THE BLACK BOOK ALERTS</b>\n\n"
        f"Final Call sent: <b>{final_count}</b>\n"
        f"Bets Closed sent: <b>{closed_count}</b>\n\n"
        f"Final Call timing: <b>{FINAL_CALL_MINUTES_BEFORE} mins before KO</b>\n"
        "Alert checks use saved fixtures only. No extra odds scans."
    )




# =========================
# v4.0 Foundation storage, member messages and scheduler
# =========================

def send_to_members_chat(text: str):
    return send_telegram_message(
        FOOTBALL_CHAT_ID,
        text,
        thread_id=MEMBERS_CHAT_TOPIC_ID,
    )


def read_json_file(path, default):
    try:
        p = Path(path)
        if not p.exists():
            return default
        return json.loads(p.read_text(encoding="utf-8"))
    except Exception:
        return default


def write_json_file(path, data):
    try:
        p = Path(path)
        p.parent.mkdir(parents=True, exist_ok=True)
        p.write_text(json.dumps(data, indent=2, sort_keys=True), encoding="utf-8")
    except Exception:
        pass


def load_members_state():
    data = read_json_file(MEMBERS_FILE, {"welcomed": {}})
    if not isinstance(data, dict):
        data = {"welcomed": {}}
    data.setdefault("welcomed", {})
    return data


def save_members_state(state):
    write_json_file(MEMBERS_FILE, state)


def load_stats_state():
    data = read_json_file(STATS_FILE, {"results": [], "summary": {}})
    return data if isinstance(data, dict) else {"results": [], "summary": {}}


def save_stats_state(state):
    write_json_file(STATS_FILE, state)


def load_cache_state():
    data = read_json_file(CACHE_FILE, {"football": {}})
    if not isinstance(data, dict):
        data = {"football": {}}
    data.setdefault("football", {})
    return data


def save_cache_state(state):
    write_json_file(CACHE_FILE, state)


def is_admin_user(user_id):
    if not ADMIN_USER_IDS:
        return True
    return str(user_id or "").strip() in ADMIN_USER_IDS


def admin_only_message():
    return (
        "🔒 <b>ADMIN ONLY</b>\n\n"
        "This command is restricted to The Black Book admins."
    )


def latest_changes_text():
    return "\n".join(f"• {change}" for change in LATEST_CHANGES)


def load_fixture_store():
    data = read_json_file(FIXTURE_STORE_FILE, {"fixtures": {}})
    if "fixtures" not in data:
        data["fixtures"] = {}
    return data


def save_fixture_store(store):
    write_json_file(FIXTURE_STORE_FILE, store)


def load_scheduler_state():
    data = read_json_file(SCHEDULER_STATE_FILE, {})
    return data if isinstance(data, dict) else {}


def save_scheduler_state(state):
    write_json_file(SCHEDULER_STATE_FILE, state)


def version_label():
    return VERSION


def fixture_store_key(event):
    home = str(event.get("home_team", "Home"))
    away = str(event.get("away_team", "Away"))
    commence = str(event.get("commence_time", ""))
    sport = str(event.get("sport_key_used", event.get("sport_key", "football")))
    return f"{sport}|{home}|{away}|{commence}"


def serialise_combo(combo):
    if not combo:
        return None
    return {"leg_names": combo.get("leg_names", []), "odds": combo.get("odds"), "score": combo.get("score", 0)}


def serialise_pick(pick):
    if not pick:
        return None
    return {"key": pick.get("key"), "label": pick.get("label"), "combo": serialise_combo(pick.get("combo")), "reason": pick.get("reason"), "reliability": pick.get("reliability")}


def record_combo_to_combo(combo):
    if not combo:
        return None
    return {"leg_names": combo.get("leg_names", []), "odds": combo.get("odds"), "score": combo.get("score", 0)}


def record_to_event(record):
    return {"sport_key": record.get("sport_key", "football"), "sport_key_used": record.get("sport_key", "football"), "home_team": record.get("home_team", "Home"), "away_team": record.get("away_team", "Away"), "commence_time": record.get("commence_time")}


def record_to_setup(record):
    return {
        "safe": record_combo_to_combo(record.get("safe")),
        "value": record_combo_to_combo(record.get("value")),
        "risky": record_combo_to_combo(record.get("risky")),
        "best_combo_score": max([
            int((record.get("safe") or {}).get("score", 0) or 0),
            int((record.get("value") or {}).get("score", 0) or 0),
            int((record.get("risky") or {}).get("score", 0) or 0),
        ]),
    }


def store_qualifying_fixture(event, setup, assessed_score, source="scan"):
    store = load_fixture_store()
    key = fixture_store_key(event)
    existing = store["fixtures"].get(key, {})
    pick = choose_bot_pick(setup)
    store["fixtures"][key] = {
        **existing,
        "key": key,
        "source": source,
        "sport_key": event.get("sport_key_used", event.get("sport_key", "football")),
        "home_team": event.get("home_team", "Home"),
        "away_team": event.get("away_team", "Away"),
        "commence_time": event.get("commence_time"),
        "assessment_score": int(assessed_score or 0),
        "safe": serialise_combo(setup.get("safe")),
        "value": serialise_combo(setup.get("value")),
        "risky": serialise_combo(setup.get("risky")),
        "bot_pick": serialise_pick(pick),
        "updated_at": now_utc().isoformat(),
        "preview_sent": existing.get("preview_sent", False),
        "final_call_sent": existing.get("final_call_sent", False),
        "bets_closed_sent": existing.get("bets_closed_sent", False),
    }
    save_fixture_store(store)
    return store["fixtures"][key]


def build_and_store_fixtures(target_date, source="scan"):
    events, errors = refresh_football_cache(target_date, FOOTBALL_SPORT_KEYS)
    rows = []
    for event in events:
        scored = score_football_event(event)
        if not scored:
            continue
        setup = select_best_setup(scored)
        assessed_score = fixture_assessment_score(scored, setup)
        if assessed_score < get_score_threshold():
            continue
        record = store_qualifying_fixture(event, setup, assessed_score, source=source)
        rows.append({"event": event, "setup": setup, "score": assessed_score, "record": record, "pick": choose_bot_pick(setup)})
    rows.sort(key=lambda r: r["score"], reverse=True)
    return rows, events, errors


def build_tomorrow_preview_message_stored():
    target_date = london_tomorrow()
    rows, events, errors = build_and_store_fixtures(target_date, source="tomorrow_preview")
    lines = ["📚 <b>THE BLACK BOOK</b>", "🌙 <b>TOMORROW'S PREVIEW</b>", "", f"📅 Date: <b>{scan_date_label(target_date)}</b>", f"Fixtures checked: <b>{len(events)}</b>", f"Official picks: <b>{len(rows)}</b>", ""]
    if not rows:
        lines.append("No qualifying official picks found for tomorrow yet.")
    else:
        for index, row in enumerate(rows[:5], start=1):
            event = row["event"]
            pick = row.get("pick")
            pick_text = "No official pick"
            if pick:
                pick_text = f"{pick['label']} — {compact_legs(pick['combo']['leg_names'])}"
            lines.append(f"<b>{index}. {fixture_display(event.get('home_team'), event.get('away_team'))}</b>\n🔥 Score: <b>{row['score']}/100</b>\n🏆 Official Pick: {pick_text}\n")
    if errors:
        lines.append("<b>API notes:</b>")
        for err in errors[:4]:
            lines.append(f"• {err}")
    lines.extend(["━━━━━━━━━━━━━━", "Accas are posted in ⚽ Football Accas.", "Alerts are now scheduled from saved fixtures.", "📚 The Black Book", "Find The Edge."])
    return "\n".join(lines), rows


def run_tomorrow_preview_stable():
    message, rows = build_tomorrow_preview_message_stored()
    send_to_football_topic(message)
    acca_msg = build_daily_acca_message(target_date=london_tomorrow(), sport_keys=FOOTBALL_SPORT_KEYS, league_key="all")
    send_to_football_accas_topic(acca_msg)
    store = load_fixture_store()
    for row in rows:
        key = row["record"]["key"]
        if key in store["fixtures"]:
            store["fixtures"][key]["preview_sent"] = True
            store["fixtures"][key]["preview_sent_at"] = now_utc().isoformat()
    save_fixture_store(store)
    return {"ok": True, "task": "tomorrow_preview", "saved": len(rows)}


def run_matchday_update_stable():
    rows, events, errors = build_and_store_fixtures(london_today(), source="matchday_update")
    send_to_football_topic(build_matchday_update_message())
    return {"ok": True, "task": "matchday_update", "saved": len(rows), "fixtures_checked": len(events), "errors": errors[:4]}


def minutes_until_record_kickoff(record):
    kickoff = parse_event_datetime(record.get("commence_time"))
    if not kickoff:
        return None
    now_london = now_utc().astimezone(ZoneInfo("Europe/London"))
    kickoff_london = kickoff.astimezone(ZoneInfo("Europe/London"))
    return (kickoff_london - now_london).total_seconds() / 60


def run_stored_fixture_alerts():
    store = load_fixture_store()
    sent_final = 0
    sent_closed = 0
    checked = 0
    for key, record in list(store.get("fixtures", {}).items()):
        mins = minutes_until_record_kickoff(record)
        if mins is None or mins < -180:
            continue
        checked += 1
        event = record_to_event(record)
        setup = record_to_setup(record)
        score = int(record.get("assessment_score", 0) or 0)
        final_lower = FINAL_CALL_MINUTES_BEFORE - FINAL_CALL_WINDOW_MINUTES
        final_upper = FINAL_CALL_MINUTES_BEFORE + FINAL_CALL_WINDOW_MINUTES
        if not record.get("final_call_sent") and final_lower <= mins <= final_upper:
            send_to_football_topic(build_final_call_message(event, setup, score))
            record["final_call_sent"] = True
            record["final_call_sent_at"] = now_utc().isoformat()
            sent_final += 1
        if not record.get("bets_closed_sent") and -BETS_CLOSED_WINDOW_MINUTES <= mins <= BETS_CLOSED_WINDOW_MINUTES:
            send_to_football_topic(build_bets_closed_message(event, setup))
            record["bets_closed_sent"] = True
            record["bets_closed_sent_at"] = now_utc().isoformat()
            sent_closed += 1
        store["fixtures"][key] = record
    save_fixture_store(store)
    return {"ok": True, "task": "stored_alerts", "checked": checked, "final_call_sent": sent_final, "bets_closed_sent": sent_closed}


def build_fixture_store_status_message():
    store = load_fixture_store()
    fixtures = list(store.get("fixtures", {}).values())
    active = []
    for record in fixtures:
        mins = minutes_until_record_kickoff(record)
        if mins is not None and mins > -180:
            active.append((mins, record))
    active.sort(key=lambda item: item[0])
    lines = ["📦 <b>THE BLACK BOOK FIXTURE STORE</b>", "", f"Saved fixtures: <b>{len(fixtures)}</b>", f"Active fixtures: <b>{len(active)}</b>", ""]
    for mins, record in active[:8]:
        status = []
        status.append("Final ✅" if record.get("final_call_sent") else "Final ❌")
        status.append("Closed ✅" if record.get("bets_closed_sent") else "Closed ❌")
        lines.append(f"<b>{fixture_display(record.get('home_team'), record.get('away_team'))}</b>\nKO in: <b>{int(mins)} mins</b>\n{' | '.join(status)}\n")
    if not active:
        lines.append("No active stored fixtures.")
    return "\n".join(lines)


def build_morning_message():
    store = load_fixture_store()
    today = london_today()
    active_today = []
    for record in store.get("fixtures", {}).values():
        kickoff = parse_event_datetime(record.get("commence_time"))
        if kickoff and kickoff.astimezone(ZoneInfo("Europe/London")).date() == today:
            active_today.append(record)
    active_today.sort(key=lambda r: parse_event_datetime(r.get("commence_time")) or now_utc())
    safe = sum(1 for r in active_today if (r.get("bot_pick") or {}).get("key") == "safe")
    value = sum(1 for r in active_today if (r.get("bot_pick") or {}).get("key") == "value")
    risky = sum(1 for r in active_today if (r.get("bot_pick") or {}).get("key") == "risky")
    lines = ["☀️ <b>GOOD MORNING</b>", "", "📚 <b>THE BLACK BOOK</b>", "", "Today’s card is ready to follow.", "", f"⚽ Official Picks: <b>{len(active_today)}</b>", f"🟢 Safe: <b>{safe}</b>", f"🟡 Value: <b>{value}</b>", f"🔴 Risky: <b>{risky}</b>"]
    if active_today:
        top = sorted(active_today, key=lambda r: int(r.get("assessment_score", 0) or 0), reverse=True)[0]
        pick = top.get("bot_pick") or {}
        combo = pick.get("combo") or {}
        lines.extend(["", "🔥 <b>Highest Rated</b>", f"{fixture_display(top.get('home_team'), top.get('away_team'))}", f"{pick.get('label', 'Official Pick')}", f"{compact_legs(combo.get('leg_names', []))}", f"Score: <b>{top.get('assessment_score', 0)}/100</b>"])
    lines.extend(["", "Official picks are in ⚽ Football SVR.", "Accas are in ⚽ Football Accas.", "", "📚 The Black Book", "Find The Edge."])
    return "\n".join(lines)


def run_morning_message():
    send_to_members_chat(build_morning_message())
    return {"ok": True, "task": "morning_message"}


def build_member_welcome_message(member_name="new member"):
    safe_name = str(member_name or "new member").strip()
    return (f"👋 <b>Welcome {safe_name}</b>\n\n" "You’re now inside <b>The Black Book</b>.\n\n" "Start here:\n\n" "⚽ <b>Football SVR</b> - Official football picks.\n" "⚽ <b>Football Accas</b> - Daily accas.\n" "💰 <b>Football Results</b> - Results and record.\n" "💬 <b>Members chat</b> - Talk through the bets.\n\n" "📚 The Black Book\n" "Find The Edge.")


def handle_new_members(update):
    message = update.get("message") or {}
    new_members = message.get("new_chat_members") or []
    if not new_members:
        return None

    members_state = load_members_state()
    welcomed = members_state.setdefault("welcomed", {})
    sent = 0

    for member in new_members:
        if member.get("is_bot"):
            continue

        member_id = str(member.get("id") or member.get("username") or "").strip()
        if member_id and welcomed.get(member_id):
            continue

        name = member.get("first_name") or member.get("username") or "new member"
        send_to_members_chat(build_member_welcome_message(name))

        if member_id:
            welcomed[member_id] = {
                "name": name,
                "welcomed_at": now_utc().isoformat(),
            }
        sent += 1

    save_members_state(members_state)
    return {"ok": True, "new_members_welcomed": sent}


def build_storage_status_message():
    store = load_fixture_store()
    members = load_members_state()
    stats = load_stats_state()
    cache = load_cache_state()
    return (
        "💾 <b>THE BLACK BOOK STORAGE</b>\n\n"
        f"fixtures.json: <b>{len(store.get('fixtures', {}))} saved fixtures</b>\n"
        f"members.json: <b>{len(members.get('welcomed', {}))} welcomed members</b>\n"
        f"stats.json: <b>{len(stats.get('results', [])) if isinstance(stats.get('results', []), list) else 0} results</b>\n"
        f"alerts.json: <b>{Path(ALERTS_FILE).name}</b>\n"
        f"version.json: <b>{VERSION}</b>\n"
        f"cache.json: <b>{len(cache.get('football', {}))} cache groups</b>\n\n"
        "📌 <b>Current setup</b>\n"
        f"{LOCAL_DATA_NOTICE}\n\n"
        "Permanent Render disk storage can be added later so these JSON files persist through updates."
    )


def build_version_update_message():
    return (
        "📢 <b>THE BLACK BOOK UPDATE</b>\n\n"
        f"<b>{VERSION}</b> is now live.\n\n"
        "✅ <b>Latest Changes</b>\n"
        f"{latest_changes_text()}\n\n"
        "📌 <b>Data note</b>\n"
        f"{LOCAL_DATA_NOTICE}\n\n"
        "📚 The Black Book\n"
        "Find The Edge."
    )

def send_version_update_once(force=False):
    # v5.1: version updates are admin/testing updates by default.
    # Public member release notes can be added later as a separate command if needed.
    response = send_to_testing(build_version_update_message())
    state = read_json_file(RELEASE_NOTES_FILE, {})
    state["last_version_update"] = VERSION
    state["last_version_update_at"] = now_utc().isoformat()
    state["last_version_update_destination"] = "testing"
    write_json_file(RELEASE_NOTES_FILE, state)
    return {"ok": getattr(response, "status_code", 500) == 200, "sent": True, "version": VERSION, "destination": "testing"}


def safe_run_task(task_name, func):
    try:
        return func()
    except Exception as exc:
        return {"ok": False, "task": task_name, "error": str(exc)}


def scheduler_due_once(state, key):
    if state.get(key):
        return False
    state[key] = now_utc().isoformat()
    save_scheduler_state(state)
    return True


def run_internal_scheduler_loop():
    while True:
        try:
            if not AUTO_SCHEDULER_ENABLED:
                time.sleep(60)
                continue
            uk_now = now_utc().astimezone(ZoneInfo("Europe/London"))
            date_key = uk_now.strftime("%Y-%m-%d")
            state = load_scheduler_state()
            alert_key = f"alerts|{uk_now.strftime('%Y-%m-%d %H:%M')}"
            if uk_now.minute % 5 == 0 and scheduler_due_once(state, alert_key):
                safe_run_task("alerts", run_stored_fixture_alerts)
            if uk_now.hour == MORNING_UPDATE_HOUR and uk_now.minute == MORNING_UPDATE_MINUTE:
                if scheduler_due_once(state, f"morning|{date_key}"):
                    safe_run_task("morning", run_morning_message)
            if uk_now.hour == MATCHDAY_UPDATE_HOUR and uk_now.minute == MATCHDAY_UPDATE_MINUTE:
                if scheduler_due_once(state, f"matchday_update|{date_key}"):
                    safe_run_task("matchday_update", run_matchday_update_stable)
            if uk_now.hour == TOMORROW_PREVIEW_HOUR and uk_now.minute == TOMORROW_PREVIEW_MINUTE:
                if scheduler_due_once(state, f"tomorrow_preview|{date_key}"):
                    safe_run_task("tomorrow_preview", run_tomorrow_preview_stable)
        except Exception:
            pass
        time.sleep(60)


_scheduler_started = False

def start_internal_scheduler():
    global _scheduler_started
    if _scheduler_started or not AUTO_SCHEDULER_ENABLED:
        return
    _scheduler_started = True
    thread = threading.Thread(target=run_internal_scheduler_loop, daemon=True)
    thread.start()


# =========================
# Bot messages
# =========================

def build_start_message():
    return (
        "👋 <b>Welcome to The Black Book</b>\n\n"
        "The bot is online and running the daily football service.\n\n"
        "⚽ <b>Football SVR</b>\n"
        "Official daily football picks.\n\n"
        "⚽ <b>Football Accas</b>\n"
        "Daily Safe, Value and Risky accas.\n\n"
        "💰 <b>Football Results</b>\n"
        "Results and track record.\n\n"
        "💬 <b>Members chat</b>\n"
        "Talk through the bets with everyone.\n\n"
        "Type /help to see the command menu.\n\n"
        "📚 The Black Book\n"
        "Find The Edge."
    )



def build_help_message():
    return (
        "📚 <b>THE BLACK BOOK HELP</b>\n\n"
        "👤 <b>Members</b>\n"
        "/start - Show welcome guide\n"
        "/help - Show this help menu\n"
        "/welcome - Post member guide in Members chat\n\n"
        "⚽ <b>Football</b>\n"
        "/scanfootball - Scan and post football SVR picks\n"
        "/previewfootball - Preview fixtures before posting\n"
        "/showallfootball - Show selected date fixture scores\n"
        "/tomorrowpreview - Send tomorrow’s SVR + accas\n"
        "/matchdayupdate - Send match day update\n"
        "/dailyacca - Generate daily accas\n\n"
        "🚨 <b>Alerts</b>\n"
        "/alerts - Run saved-fixture Final Call / Bets Closed check\n"
        "/alertstatus - View alert status\n"
        "/fixturestore - View saved fixtures\n\n"
        "⚙️ <b>Admin</b>\n"
        "/score - View post score\n"
        "/score 70 - Change post score\n"
        "/settings - Show settings\n"
        "/chatid - Show chat/topic ID\n"
        "/storage - Show local storage status\n"
        "/versionupdate - Post admin version update to Testing\n"
        "/morning - Test morning message\n\n"
        "📌 <b>Automatic Routine</b>\n"
        "07:30 UK - Morning message\n"
        "12:00 UK - Match day update\n"
        "20:00 UK - Tomorrow preview + accas\n"
        "Every 5 mins - Saved-fixture alert check\n\n"
        "📚 <b>THE BLACK BOOK v4.0.1</b>\n"
        "Find The Edge."
    )



def build_top_message():
    return (
        "📖 <b>THE BLACK BOOK</b>\n\n"
        "🔥 <b>TOP DEMO SETUP</b>\n\n"
        "Match: <b>England vs Croatia</b>\n"
        "Setup Score: <b>84%</b>\n"
        "Confidence: <b>HIGH</b>\n\n"
        "━━━━━━━━━━━━━━\n\n"
        "🟢 <b>SAFE</b>\n"
        "Stake: <b>£10</b>\n"
        "Odds: <b>2/1</b>\n"
        "Return: <b>£30</b>\n\n"
        "<b>Bet:</b>\n"
        "• Over 1.5 Goals\n"
        "• Over 4.5 Corners\n"
        "• England Over 0.5 Goals\n\n"
        "Purpose: Highest probability setup.\n\n"
        "━━━━━━━━━━━━━━\n\n"
        "🟡 <b>VALUE ⭐</b>\n"
        "Stake: <b>£10</b>\n"
        "Odds: <b>7/2</b>\n"
        "Return: <b>£45</b>\n\n"
        "<b>Bet:</b>\n"
        "• Both Teams To Score\n"
        "• Over 2.5 Goals\n"
        "• Over 4.5 Corners\n\n"
        "Purpose: Best risk/reward setup.\n\n"
        "━━━━━━━━━━━━━━\n\n"
        "🔵 <b>COVER</b>\n"
        "Stake: <b>£4</b>\n"
        "Odds: <b>6/4</b>\n"
        "Return: <b>£10</b>\n\n"
        "<b>Bet:</b>\n"
        "• England Over 1.5 Team Goals\n\n"
        "Purpose: Can win with the value bet and can still cover if the value bet fails.\n\n"
        "━━━━━━━━━━━━━━\n\n"
        "🔴 <b>RISKY ⚠️</b>\n"
        "Stake: <b>£3</b>\n"
        "Odds: <b>10/1</b>\n"
        "Return: <b>£33</b>\n\n"
        "<b>Bet:</b>\n"
        "• England Win\n"
        "• Kane Anytime Scorer\n"
        "• BTTS Yes\n"
        "• Over 2.5 Goals\n\n"
        "⚠️ High risk / low probability / bigger return.\n\n"
        "━━━━━━━━━━━━━━\n\n"
        "🤖 <b>BOT PLAY</b>\n"
        "Best Single Bet: <b>🟡 VALUE</b>\n"
        "Best Combo: <b>🟡 VALUE + 🔵 COVER</b>\n\n"
        "Responsible note: this is demo output only. No outcome is guaranteed."
    )


def build_risky_message():
    return (
        "📖 <b>THE BLACK BOOK</b>\n\n"
        "🔴 <b>RISKY ⚠️ DEMO SETUP</b>\n\n"
        "Match: <b>England vs Croatia</b>\n\n"
        "Stake: <b>£3</b>\n"
        "Odds: <b>10/1</b>\n"
        "Return: <b>£33</b>\n\n"
        "<b>Bet:</b>\n"
        "• England Win\n"
        "• Kane Anytime Scorer\n"
        "• BTTS Yes\n"
        "• Over 2.5 Goals\n\n"
        "Risk Level: <b>HIGH</b>\n\n"
        "⚠️ This section is for small-stake, high-return setups only."
    )


def build_chatid_message(chat_id, thread_id):
    return (
        "📖 <b>THE BLACK BOOK CHAT ID</b>\n\n"
        f"Chat ID: <code>{chat_id}</code>\n"
        f"Topic ID: <code>{thread_id}</code>\n\n"
        "Use these IDs later for routing sport alerts into the correct topic."
    )


def build_sports_message():
    soccer = get_available_soccer_sports()

    if not soccer:
        return (
            "⚽ <b>AVAILABLE SOCCER SPORTS</b>\n\n"
            "Could not load soccer sport keys from The Odds API.\n"
            "Check THE_ODDS_API_KEY or try again later."
        )

    lines = ["⚽ <b>AVAILABLE SOCCER SPORTS</b>\n"]

    for item in soccer[:40]:
        lines.append(f"• <code>{item['key']}</code> — {item['title']}")

    lines.append(
        "\nTo control which competitions are scanned, set this Render variable:\n"
        "<code>FOOTBALL_SPORT_KEYS</code>"
    )

    return "\n".join(lines)


def inspect_available_markets_for_football():
    """
    Tests likely football market names one by one.
    This tells us what The Odds API actually returns for your key/plan/leagues.
    """
    supported = []
    unsupported = []
    sample_details = []

    market_names = [x.strip() for x in EXTRA_MARKETS_TO_TEST.split(",") if x.strip()]
    sport_keys = FOOTBALL_SPORT_KEYS[:3]

    for sport_key in sport_keys:
        for market_name in market_names:
            try:
                data = odds_api_get(
                    f"/sports/{sport_key}/odds",
                    params={
                        "regions": ODDS_REGION,
                        "markets": market_name,
                        "oddsFormat": "decimal",
                        "dateFormat": "iso",
                    },
                )

                if not data:
                    unsupported.append(f"{sport_key}/{market_name}: no data")
                    continue

                found = False
                for event in data[:3]:
                    for bookmaker in event.get("bookmakers", []):
                        for market in bookmaker.get("markets", []):
                            if market.get("key") == market_name:
                                found = True
                                if len(sample_details) < 8:
                                    sample_details.append(
                                        f"{market_name}: {event.get('home_team')} vs {event.get('away_team')}"
                                    )

                if found:
                    supported.append(f"{sport_key}/{market_name}")
                else:
                    unsupported.append(f"{sport_key}/{market_name}: no market returned")

            except Exception as e:
                unsupported.append(f"{sport_key}/{market_name}: {clean_api_error(e)}")

    return supported, unsupported, sample_details


def build_marketsfootball_message():
    supported, unsupported, sample_details = inspect_available_markets_for_football()

    lines = [
        "🧪 <b>FOOTBALL MARKET TEST</b>",
        "",
        "<b>Returning data:</b>",
    ]

    if supported:
        for item in supported[:20]:
            lines.append(f"✅ <code>{item}</code>")
    else:
        lines.append("No extra markets confirmed yet.")

    lines.append("")
    lines.append("<b>Samples:</b>")
    if sample_details:
        for item in sample_details[:8]:
            lines.append(f"• {item}")
    else:
        lines.append("No samples returned.")

    lines.append("")
    lines.append("<b>Unavailable / failed:</b>")
    for item in unsupported[:12]:
        lines.append(f"❌ {item}")

    lines.append("")
    lines.append("This proves whether corners/player props are available on your current Odds API plan.")

    return "\n".join(lines)


# =========================
# Flask routes
# =========================

@app.route("/", methods=["GET"])
def home():
    return "The Black Book Bot is running", 200


@app.route("/version", methods=["GET"])
def version():
    return VERSION, 200


@app.route("/health", methods=["GET"])
def health():
    return jsonify({
        "ok": True,
        "version": VERSION,
        "utc": now_utc().isoformat(),
        "bot_token_loaded": bool(BOT_TOKEN),
        "odds_api_loaded": bool(ODDS_API_KEY),
        "football_chat_id": FOOTBALL_CHAT_ID,
        "football_topic_id": FOOTBALL_TOPIC_ID,
        "min_football_score": get_score_threshold(),
        "football_sport_keys": FOOTBALL_SPORT_KEYS,
    }), 200


@app.route("/set-webhook", methods=["GET"])
def set_webhook():
    if not BOT_TOKEN:
        return jsonify({"ok": False, "error": "Missing TELEGRAM_BOT_TOKEN or BOT_TOKEN"}), 500

    webhook_url = request.host_url.rstrip("/") + "/telegram-webhook"
    webhook_url = webhook_url.replace("http://", "https://", 1)

    response = requests.post(
        api_url("setWebhook"),
        json={"url": webhook_url},
        timeout=15,
    )

    return jsonify({
        "ok": response.status_code == 200,
        "webhook_url": webhook_url,
        "telegram_response": response.json(),
    }), response.status_code


@app.route("/delete-webhook", methods=["GET"])
def delete_webhook():
    if not BOT_TOKEN:
        return jsonify({"ok": False, "error": "Missing TELEGRAM_BOT_TOKEN or BOT_TOKEN"}), 500

    response = requests.post(api_url("deleteWebhook"), timeout=15)

    return jsonify({
        "ok": response.status_code == 200,
        "telegram_response": response.json(),
    }), response.status_code


@app.route("/scheduled-scan", methods=["GET", "POST"])
def scheduled_scan():
    task = request.args.get("task", "").strip().lower()
    if task == "tomorrow_preview":
        return jsonify(run_tomorrow_preview_stable())
    if task == "matchday_update":
        return jsonify(run_matchday_update_stable())
    if task == "morning":
        return jsonify(run_morning_message())
    if task == "version_update":
        return jsonify(send_version_update_once(force=False))
    if task == "version_update_force":
        return jsonify(send_version_update_once(force=True))
    if task in ("alerts", "stored_alerts"):
        return jsonify(run_stored_fixture_alerts())
    result = run_football_scan(post_to_topic=True)
    return jsonify({"ok": True, "version": VERSION, "scanned_count": result["scanned_count"], "qualifying_setups": len(result["setups"]), "posts_sent": result["posts_sent"], "errors": result["errors"][:5]}), 200



@app.route("/scan-football", methods=["GET", "POST"])
def scan_football_route():
    result = run_football_scan(post_to_topic=True)

    return jsonify({
        "ok": True,
        "version": VERSION,
        "scanned_count": result["scanned_count"],
        "qualifying_setups": len(result["setups"]),
        "posts_sent": result["posts_sent"],
        "summary": result["summary"],
        "errors": result["errors"][:5],
    }), 200


@app.route("/preview-football", methods=["GET", "POST"])
def preview_football_route():
    target_date, _ = parse_scan_date(request.args.get("date", ""))
    message = build_previewfootball_message(limit=8, target_date=target_date)

    return jsonify({
        "ok": True,
        "version": VERSION,
        "preview": message,
    }), 200


@app.route("/daily-acca", methods=["GET", "POST"])
def daily_acca_route():
    target_date, _ = parse_scan_date(request.args.get("date", ""))
    message = build_daily_acca_message(target_date=target_date)

    return jsonify({
        "ok": True,
        "version": VERSION,
        "acca": message,
    }), 200


@app.route("/markets-football", methods=["GET", "POST"])
def markets_football_route():
    supported, unsupported, sample_details = inspect_available_markets_for_football()

    return jsonify({
        "ok": True,
        "version": VERSION,
        "supported": supported,
        "unsupported": unsupported[:25],
        "samples": sample_details,
    }), 200


@app.route("/telegram-webhook", methods=["POST"])
def telegram_webhook():
    try:
        update = request.get_json(force=True) or {}
        poll_result = handle_challenge_poll_answer(update)
        if poll_result is not None:
            return jsonify(poll_result), 200
        welcome_result = handle_new_members(update)
        if welcome_result is not None:
            return jsonify(welcome_result), 200
        message = update.get("message") or update.get("edited_message")
        if not message:
            return jsonify({"ok": True, "ignored": "no_message"}), 200
        text = str(message.get("text", "")).strip()
        chat = message.get("chat", {})
        chat_id = chat.get("id")
        thread_id = message.get("message_thread_id")
        if not chat_id:
            return jsonify({"ok": True, "ignored": "no_chat_id"}), 200

        chat_type = str(chat.get("type", "")).lower()
        from_user = message.get("from", {}) or {}
        from_user_id = from_user.get("id")

        # General has been renamed as the private Testing topic.
        # Telegram sends the original General topic with no message_thread_id.
        # Members/non-admins are still ignored here, but admins can run test commands.
        if chat_type in ("group", "supergroup") and thread_id is None:
            if not text.startswith("/") or not is_admin_user(from_user_id):
                return jsonify({"ok": True, "ignored": "testing_topic_admin_only"}), 200

        if not text.startswith("/"):
            return jsonify({"ok": True, "ignored": "not_a_command"}), 200
        lower_text = text.lower()
        command = text.split()[0]
        args_text = text[len(command):].strip()

        admin_prefixes = ("/score", "/settings", "/chatid", "/versionupdate", "/storage", "/morning", "/routes", "/welcome", "/alerts", "/alertstatus", "/fixturestore", "/tomorrowpreview", "/matchdayupdate")
        if lower_text.startswith(admin_prefixes) and not is_admin_user(from_user_id):
            tg_response = send_telegram_message(chat_id, admin_only_message(), thread_id=thread_id)
            return jsonify({"ok": tg_response.status_code == 200, "telegram_status": tg_response.status_code}), 200

        if lower_text.startswith("/start"):
            tg_response = send_telegram_message(chat_id, build_start_message(), thread_id=thread_id)
        elif lower_text.startswith("/versionupdate"):
            result = send_version_update_once(force=True)
            tg_response = send_telegram_message(chat_id, "📢 Version update posted in Testing Channel.", thread_id=thread_id, allow_general=True)
        elif lower_text.startswith("/version"):
            reply = (
                "📚 <b>THE BLACK BOOK</b>\n\n"
                f"Version: <b>{VERSION}</b>\n\n"
                "✅ <b>Latest Changes</b>\n"
                f"{latest_changes_text()}"
            )
            tg_response = send_telegram_message(chat_id, reply, thread_id=thread_id)
        elif lower_text.startswith("/help"):
            tg_response = send_telegram_message(chat_id, build_help_message(), thread_id=thread_id)
        elif lower_text.startswith("/welcome"):
            if is_testing_topic(thread_id):
                tg_response = send_telegram_message(chat_id, build_member_welcome_message("test member"), thread_id=thread_id)
            else:
                send_to_members_chat(build_member_welcome_message("everyone"))
                tg_response = send_telegram_message(chat_id, "👋 Welcome message sent to Members chat.", thread_id=thread_id)
        elif lower_text.startswith("/morning"):
            if is_testing_topic(thread_id):
                tg_response = send_telegram_message(chat_id, build_morning_message(), thread_id=thread_id)
            else:
                run_morning_message()
                tg_response = send_telegram_message(chat_id, "☀️ Morning message sent.", thread_id=thread_id)
        elif lower_text.startswith("/storage"):
            tg_response = send_telegram_message(chat_id, build_storage_status_message(), thread_id=thread_id)
        elif lower_text.startswith("/fixturestore"):
            tg_response = send_telegram_message(chat_id, build_fixture_store_status_message(), thread_id=thread_id)
        elif lower_text.startswith("/alertstatus"):
            tg_response = send_telegram_message(chat_id, build_alert_status_message(), thread_id=thread_id)
        elif lower_text.startswith("/alerts"):
            result = run_stored_fixture_alerts()
            reply = ("🚨 <b>Alert automation checked.</b>\n\n" f"Stored fixtures checked: <b>{result.get('checked', 0)}</b>\n" f"Final Call sent: <b>{result.get('final_call_sent', 0)}</b>\n" f"Bets Closed sent: <b>{result.get('bets_closed_sent', 0)}</b>")
            tg_response = send_telegram_message(chat_id, reply, thread_id=thread_id)
        elif lower_text.startswith("/tomorrowpreview"):
            result = run_tomorrow_preview_stable()
            tg_response = send_telegram_message(chat_id, f"🌙 Tomorrow preview sent. Saved fixtures: {result.get('saved', 0)}", thread_id=thread_id)
        elif lower_text.startswith("/matchdayupdate"):
            result = run_matchday_update_stable()
            tg_response = send_telegram_message(chat_id, f"🕛 Match day update sent. Saved fixtures: {result.get('saved', 0)}", thread_id=thread_id)
        elif lower_text.startswith("/dailyaccatomorrow") or lower_text.startswith("/accatomorrow"):
            target_date, _, sport_keys, league_key = parse_scan_args("tomorrow")
            reply = build_daily_acca_message(target_date=target_date, sport_keys=sport_keys, league_key=league_key)
            tg_response = send_football_accas_message(reply)
        elif lower_text.startswith("/dailyacca") or lower_text.startswith("/acca"):
            target_date, _, sport_keys, league_key = parse_scan_args(args_text)
            reply = build_daily_acca_message(target_date=target_date, sport_keys=sport_keys, league_key=league_key)
            tg_response = send_football_accas_message(reply)
        elif lower_text.startswith("/previewtomorrow"):
            target_date, _, sport_keys, league_key = parse_scan_args("tomorrow")
            reply = build_previewfootball_message(limit=8, target_date=target_date, sport_keys=sport_keys, league_key=league_key)
            tg_response = send_telegram_message(chat_id, reply, thread_id=thread_id)
        elif lower_text.startswith("/previewfootball") or lower_text.startswith("/preview"):
            target_date, _, sport_keys, league_key = parse_scan_args(args_text)
            reply = build_previewfootball_message(limit=8, target_date=target_date, sport_keys=sport_keys, league_key=league_key)
            tg_response = send_telegram_message(chat_id, reply, thread_id=thread_id)
        elif lower_text.startswith("/showallfootball") or lower_text.startswith("/showfootball"):
            target_date, _, sport_keys, league_key = parse_scan_args(args_text)
            reply = build_showallfootball_message(limit=10, target_date=target_date, sport_keys=sport_keys, league_key=league_key)
            tg_response = send_telegram_message(chat_id, reply, thread_id=thread_id)
        elif lower_text.startswith("/scantomorrow"):
            target_date, _, sport_keys, league_key = parse_scan_args("tomorrow")
            result = run_football_scan(post_to_topic=True, target_date=target_date, sport_keys=sport_keys, league_key=league_key)
            tg_response = send_telegram_message(chat_id, result["summary"], thread_id=thread_id)
        elif lower_text.startswith("/scanfootball") or lower_text.startswith("/scan"):
            target_date, _, sport_keys, league_key = parse_scan_args(args_text)
            result = run_football_scan(post_to_topic=True, target_date=target_date, sport_keys=sport_keys, league_key=league_key)
            tg_response = send_telegram_message(chat_id, result["summary"], thread_id=thread_id)
        elif lower_text.startswith("/settings"):
            tg_response = send_telegram_message(chat_id, build_settings_message(), thread_id=thread_id)
        elif lower_text.startswith("/score"):
            tg_response = send_telegram_message(chat_id, build_score_message(args_text), thread_id=thread_id)
        elif lower_text.startswith("/chatid"):
            tg_response = send_telegram_message(chat_id, build_chatid_message(chat_id, thread_id), thread_id=thread_id)
        elif lower_text.startswith("/routes"):
            reply = ("🧭 <b>THE BLACK BOOK ROUTES</b>\n\n" f"Football SVR: <b>{FOOTBALL_SVR_TOPIC_ID}</b>\n" f"Football Accas: <b>{FOOTBALL_ACCAS_TOPIC_ID}</b>\n" f"Football Results: <b>{FOOTBALL_RESULTS_TOPIC_ID}</b>\n" f"Members Chat: <b>{MEMBERS_CHAT_TOPIC_ID}</b>")
            tg_response = send_telegram_message(chat_id, reply, thread_id=thread_id)
        elif lower_text.startswith("/marketsfootball") or lower_text.startswith("/footballmarkets"):
            tg_response = send_telegram_message(chat_id, build_marketsfootball_message(), thread_id=thread_id)
        elif lower_text.startswith("/leagues"):
            tg_response = send_telegram_message(chat_id, build_leagues_message(), thread_id=thread_id)
        elif lower_text.startswith("/sports"):
            tg_response = send_telegram_message(chat_id, build_sports_message(), thread_id=thread_id)
        elif lower_text.startswith("/top"):
            tg_response = send_telegram_message(chat_id, build_top_message(), thread_id=thread_id)
        elif lower_text.startswith("/risky"):
            tg_response = send_telegram_message(chat_id, build_risky_message(), thread_id=thread_id)
        else:
            return jsonify({"ok": True, "ignored": "unknown_command"}), 200
        return jsonify({"ok": tg_response.status_code == 200, "telegram_status": tg_response.status_code, "telegram_response": tg_response.json()}), 200
    except Exception as e:
        try:
            update = request.get_json(silent=True) or {}
            message = update.get("message") or update.get("edited_message") or {}
            chat = message.get("chat", {})
            error_chat_id = chat.get("id")
            error_thread_id = message.get("message_thread_id")
            if error_chat_id:
                send_telegram_message(error_chat_id, "⚠️ <b>The Black Book</b>\n\nThat command could not be completed. Use /version to confirm the latest release is deployed.", thread_id=error_thread_id)
        except Exception:
            pass
        return jsonify({"ok": False, "error": str(e)}), 500



# =========================
# v4.0.2 Stability Patch
# Central fixture/cache flow, Render-safe scheduler and fixed alerts
# =========================

# The original Telegram General topic is now used as the admin Testing topic.
# Telegram usually sends that topic with message_thread_id=None. Production scheduled
# posts still use explicit topic IDs, so they do not post into Testing/General.
TESTING_TOPIC_ID = int(os.environ.get("TESTING_TOPIC_ID", "0") or 0)


def is_testing_topic(thread_id):
    if thread_id is None:
        return True
    try:
        return int(thread_id) == int(TESTING_TOPIC_ID)
    except Exception:
        return False


# Override the earlier General blocker. General/Testing is allowed for command replies,
# but scheduled production functions never use thread_id=None.
def is_general_chat_target(chat_id, thread_id):
    return False


def london_date_for_event(event):
    dt = parse_event_datetime(event.get("commence_time"))
    if not dt:
        return None
    return dt.astimezone(ZoneInfo("Europe/London")).date()


# Override date matching so scans use UK calendar dates, not raw UTC date.
def event_is_on_date(event, target_date):
    event_date = london_date_for_event(event)
    return bool(event_date and event_date == target_date)


def get_events_for_date(target_date=None, sport_keys=None, allow_refresh=True, max_age_hours=18):
    """Single source of truth for fixture loading.

    1. Try cache first.
    2. If cache is missing/stale and refresh is allowed, call Odds API once.
    3. Save the API response back into cache.
    """
    target_date = target_date or london_today()
    sport_keys = sport_keys or FOOTBALL_SPORT_KEYS
    events, errors = read_football_cache(target_date, sport_keys, max_age_hours=max_age_hours)
    if events is not None:
        return events, errors, "cache"
    if not allow_refresh:
        return [], errors or ["cache missing and refresh disabled"], "cache_missing"
    events, errors = refresh_football_cache(target_date, sport_keys)
    return events, errors, "api"


def build_rows_from_events(events, source="scan", store=True, threshold=None, limit=None):
    rows = []
    threshold = get_score_threshold() if threshold is None else int(threshold)
    for event in events or []:
        scored = score_football_event(event)
        if not scored:
            continue
        setup = select_best_setup(scored)
        assessed_score = fixture_assessment_score(scored, setup)
        if assessed_score < threshold:
            continue
        message = build_football_setup_message(scored)
        if not message:
            continue
        record = None
        if store:
            record = store_qualifying_fixture(event, setup, assessed_score, source=source)
        scored["message"] = message
        scored["assessment_score"] = assessed_score
        scored["setup"] = setup
        rows.append({
            "event": event,
            "scored": scored,
            "setup": setup,
            "score": assessed_score,
            "message": message,
            "record": record,
            "pick": choose_bot_pick(setup),
        })
    rows.sort(key=lambda r: r.get("score", 0), reverse=True)
    if limit:
        return rows[:limit]
    return rows


# Override scanner so manual scans also populate fixture store for Morning / Final Call / Bets Closed.
def scan_football(target_date=None, sport_keys=None):
    target_date = target_date or london_today()
    events, errors, source = get_events_for_date(target_date, sport_keys, allow_refresh=True)
    rows = build_rows_from_events(events, source="scan", store=True, threshold=get_score_threshold(), limit=MAX_FOOTBALL_POSTS)
    scored_events = [row["scored"] for row in rows]
    return scored_events, errors, len(events)


# Override score preview to use cache/refresh rather than raw API every time.
def scan_all_football_scores(limit=10, target_date=None, sport_keys=None):
    target_date = target_date or london_today()
    events, errors, source = get_events_for_date(target_date, sport_keys, allow_refresh=True)
    scored_events = []
    for event in events:
        scored = score_football_event(event)
        if scored:
            setup = select_best_setup(scored)
            scored["assessment_score"] = fixture_assessment_score(scored, setup)
            scored_events.append(scored)
    scored_events.sort(key=lambda item: item.get("assessment_score", item["score"]), reverse=True)
    return scored_events[:limit], errors, len(events)


# Override fixture builder so scheduled jobs use cache first, API only when required.
def build_and_store_fixtures(target_date, source="scan", allow_refresh=True):
    target_date = target_date or london_today()
    events, errors, data_source = get_events_for_date(target_date, FOOTBALL_SPORT_KEYS, allow_refresh=allow_refresh)
    rows = build_rows_from_events(events, source=source, store=True, threshold=get_score_threshold())
    return rows, events, errors


def active_stored_records_for_date(target_date):
    store = load_fixture_store()
    active = []
    for record in store.get("fixtures", {}).values():
        kickoff = parse_event_datetime(record.get("commence_time"))
        if kickoff and kickoff.astimezone(ZoneInfo("Europe/London")).date() == target_date:
            active.append(record)
    active.sort(key=lambda r: parse_event_datetime(r.get("commence_time")) or now_utc())
    return active


# Override Morning Briefing. It now self-primes today's fixtures if not already stored.
def build_morning_message():
    today = london_today()
    rows, events, errors = build_and_store_fixtures(today, source="morning", allow_refresh=True)
    active_today = active_stored_records_for_date(today)
    safe = sum(1 for r in active_today if (r.get("bot_pick") or {}).get("key") == "safe")
    value = sum(1 for r in active_today if (r.get("bot_pick") or {}).get("key") == "value")
    risky = sum(1 for r in active_today if (r.get("bot_pick") or {}).get("key") == "risky")
    lines = [
        "☀️ <b>GOOD MORNING</b>",
        "",
        "📚 <b>THE BLACK BOOK</b>",
        "",
        "Today’s card is ready to follow.",
        "",
        f"⚽ Fixtures Checked: <b>{len(events)}</b>",
        f"⚽ Official Picks: <b>{len(active_today)}</b>",
        f"🟢 Safe: <b>{safe}</b>",
        f"🟡 Value: <b>{value}</b>",
        f"🔴 Risky: <b>{risky}</b>",
    ]
    if active_today:
        top = sorted(active_today, key=lambda r: int(r.get("assessment_score", 0) or 0), reverse=True)[0]
        pick = top.get("bot_pick") or {}
        combo = pick.get("combo") or {}
        lines.extend([
            "",
            "🔥 <b>Highest Rated</b>",
            f"{fixture_display(top.get('home_team'), top.get('away_team'))}",
            f"Score: <b>{int(top.get('assessment_score', 0) or 0)}/100</b>",
            f"{pick.get('label', 'Official Pick')}",
            f"{compact_legs(combo.get('leg_names', []))}",
        ])
    else:
        lines.extend(["", "No official picks are live yet. The bot will keep checking the saved card."])
    if errors:
        lines.append("")
        lines.append("<b>API notes:</b>")
        for err in errors[:4]:
            lines.append(f"• {err}")
    lines.extend(["", "━━━━━━━━━━━━━━", "📚 The Black Book", "Find The Edge."])
    return "\n".join(lines)


# Override preview command to use central cache flow and store qualifying picks for alerts.
def build_previewfootball_message(limit=5, target_date=None, sport_keys=None, league_key=None):
    target_date = target_date or london_today()
    events, errors, data_source = get_events_for_date(target_date, sport_keys, allow_refresh=True)
    rows = []
    for event in events:
        scored = score_football_event(event)
        if not scored:
            continue
        setup = select_best_setup(scored)
        assessed_score = fixture_assessment_score(scored, setup)
        if assessed_score >= get_score_threshold():
            store_qualifying_fixture(event, setup, assessed_score, source="preview")
        rows.append({"event": event, "setup": setup, "assessed_score": assessed_score})
    rows.sort(key=lambda r: (r["assessed_score"], r["setup"].get("best_combo_score", 0)), reverse=True)
    lines = [
        "🧠 <b>THE BLACK BOOK PREVIEW</b>",
        "",
        f"Date: <b>{scan_date_label(target_date)}</b>",
        f"League: <b>{league_display_name(league_key)}</b>",
        f"Fixtures: <b>{len(events)}</b>",
        f"Post score: <b>{get_score_threshold()}</b>",
        f"Source: <b>{data_source}</b>",
        "",
    ]
    if not rows:
        lines.append("No scorable fixtures found.")
    else:
        for index, row in enumerate(rows[:limit], start=1):
            event = row["event"]
            setup = row["setup"]
            status = "✅ POST" if row["assessed_score"] >= get_score_threshold() else "❌ NO POST"
            pick = setup.get("value") or setup.get("safe") or setup.get("risky")
            pick_text = "None"
            if pick:
                pick_text = f"{compact_legs(pick['leg_names'])} @ {format_odds(pick['odds'])}"
            lines.append(
                f"<b>{index}. {fixture_display(event.get('home_team'), event.get('away_team'))}</b>\n"
                f"{status} | Fixture <b>{row['assessed_score']}/100</b> | Combo <b>{setup.get('best_combo_score', 0)}/100</b>\n"
                f"Pick: {pick_text}\n"
            )
    if errors:
        lines.append("<b>API notes:</b>")
        for err in errors[:4]:
            lines.append(f"• {err}")
    return "\n".join(lines)


# Override matchday update so the posted message and stored fixtures come from the same data.
def build_matchday_update_message():
    target_date = london_today()
    rows, events, errors = build_and_store_fixtures(target_date, source="matchday_update", allow_refresh=True)
    lines = [
        "📚 <b>THE BLACK BOOK</b>",
        "🕛 <b>MATCH DAY UPDATE</b>",
        "",
        f"📅 Date: <b>{scan_date_label(target_date)}</b>",
        f"Fixtures checked: <b>{len(events)}</b>",
        f"Active setups: <b>{len(rows)}</b>",
        "",
    ]
    if not rows:
        lines.append("No active qualifying setups found.")
    else:
        top = rows[0]
        event = top["event"]
        lines.append("🔥 <b>Current Top Setup</b>")
        lines.append(f"{fixture_display(event.get('home_team'), event.get('away_team'))}")
        lines.append(f"Fixture: <b>{top['score']}/100</b>")
        if top.get("pick"):
            lines.append(f"🎯 BOT PICK: <b>{top['pick']['label']}</b>")
            lines.append(compact_legs(top["pick"]["combo"]["leg_names"]))
        lines.append("\nNo unnecessary changes unless the data moves clearly.")
    if errors:
        lines.append("")
        lines.append("<b>API notes:</b>")
        for err in errors[:4]:
            lines.append(f"• {err}")
    lines.extend(["━━━━━━━━━━━━━━", "📚 The Black Book", "Find The Edge."])
    return "\n".join(lines)


def run_matchday_update_stable():
    message = build_matchday_update_message()
    send_to_football_topic(message)
    return {"ok": True, "task": "matchday_update"}


# Override Tomorrow Preview so one run builds/stores tomorrow and posts accas from same cache.
def build_tomorrow_preview_message_stored():
    target_date = london_tomorrow()
    rows, events, errors = build_and_store_fixtures(target_date, source="tomorrow_preview", allow_refresh=True)
    lines = [
        "📚 <b>THE BLACK BOOK</b>",
        "🌙 <b>TOMORROW'S PREVIEW</b>",
        "",
        f"📅 Date: <b>{scan_date_label(target_date)}</b>",
        f"Fixtures checked: <b>{len(events)}</b>",
        f"Official picks: <b>{len(rows)}</b>",
        "",
    ]
    if not rows:
        lines.append("No qualifying official picks found for tomorrow yet.")
    else:
        for index, row in enumerate(rows[:5], start=1):
            event = row["event"]
            pick = row.get("pick")
            pick_text = "No official pick"
            if pick:
                pick_text = f"{pick['label']} — {compact_legs(pick['combo']['leg_names'])}"
            lines.append(f"<b>{index}. {fixture_display(event.get('home_team'), event.get('away_team'))}</b>\n🔥 Score: <b>{row['score']}/100</b>\n🏆 Official Pick: {pick_text}\n")
    if errors:
        lines.append("<b>API notes:</b>")
        for err in errors[:4]:
            lines.append(f"• {err}")
    lines.extend(["━━━━━━━━━━━━━━", "Accas are posted in ⚽ Football Accas.", "Alerts are now scheduled from saved fixtures.", "📚 The Black Book", "Find The Edge."])
    return "\n".join(lines), rows


# Prepare stored picks from cache without calling Odds API. Used by the 5-minute alert loop.
def prime_today_store_from_cache_only():
    today = london_today()
    events, errors, source = get_events_for_date(today, FOOTBALL_SPORT_KEYS, allow_refresh=False, max_age_hours=24)
    if events:
        build_rows_from_events(events, source="alert_cache_prime", store=True, threshold=get_score_threshold())
    return len(events), errors


# Override alert loop. It is cache-only, but first converts cached raw events into stored official picks.
def run_stored_fixture_alerts():
    prime_today_store_from_cache_only()
    store = load_fixture_store()
    sent_final = 0
    sent_closed = 0
    checked = 0
    for key, record in list(store.get("fixtures", {}).items()):
        kickoff = parse_event_datetime(record.get("commence_time"))
        if not kickoff or kickoff.astimezone(ZoneInfo("Europe/London")).date() != london_today():
            continue
        mins = minutes_until_record_kickoff(record)
        if mins is None or mins < -180:
            continue
        checked += 1
        event = record_to_event(record)
        setup = record_to_setup(record)
        score = int(record.get("assessment_score", 0) or 0)
        final_lower = FINAL_CALL_MINUTES_BEFORE - FINAL_CALL_WINDOW_MINUTES
        final_upper = FINAL_CALL_MINUTES_BEFORE + FINAL_CALL_WINDOW_MINUTES
        if not record.get("final_call_sent") and final_lower <= mins <= final_upper:
            send_to_football_topic(build_final_call_message(event, setup, score))
            record["final_call_sent"] = True
            record["final_call_sent_at"] = now_utc().isoformat()
            sent_final += 1
        if not record.get("bets_closed_sent") and -BETS_CLOSED_WINDOW_MINUTES <= mins <= BETS_CLOSED_WINDOW_MINUTES:
            send_to_football_topic(build_bets_closed_message(event, setup))
            record["bets_closed_sent"] = True
            record["bets_closed_sent_at"] = now_utc().isoformat()
            sent_closed += 1
        store["fixtures"][key] = record
    save_fixture_store(store)
    return {"ok": True, "task": "stored_alerts", "checked": checked, "final_call_sent": sent_final, "bets_closed_sent": sent_closed}



# =========================
# v4.0.3 Production Scheduler Patch
# Catch-up scheduling, success-only duplicate protection and task logging
# =========================

SCHEDULER_LOOP_SECONDS = int(os.environ.get("SCHEDULER_LOOP_SECONDS", "30") or 30)
SCHEDULER_ALERT_INTERVAL_MINUTES = int(os.environ.get("SCHEDULER_ALERT_INTERVAL_MINUTES", "5") or 5)


def uk_now_and_minutes():
    uk_now = now_utc().astimezone(ZoneInfo("Europe/London"))
    return uk_now, (uk_now.hour * 60) + uk_now.minute


def schedule_minutes(hour, minute):
    return (int(hour) * 60) + int(minute)


def scheduler_key_sent(state, key):
    return bool(state.get("sent", {}).get(key) or state.get(key))


def mark_scheduler_key_sent(state, key, result=None):
    state.setdefault("sent", {})[key] = {
        "sent_at": now_utc().isoformat(),
        "result": result or {},
    }
    # Keep old flat key compatibility so /storage or older helper code still sees it.
    state[key] = now_utc().isoformat()
    save_scheduler_state(state)


def log_scheduler_event(task_name, status="ok", result=None, error=None):
    state = load_scheduler_state()
    entry = {
        "at": now_utc().isoformat(),
        "task": task_name,
        "status": status,
    }
    if result is not None:
        try:
            entry["result"] = result
        except Exception:
            entry["result"] = str(result)[:300]
    if error:
        entry["error"] = str(error)[:500]
    state.setdefault("task_log", []).append(entry)
    state["task_log"] = state["task_log"][-60:]
    save_scheduler_state(state)


def run_task_and_mark_once(task_key, task_name, func):
    """Run a scheduled task once, but only mark it sent if the task completed.

    v4.0.2 marked tasks as sent before running them. If Telegram/API/cache failed,
    the scheduler would never retry that task for the day. v4.0.3 fixes that.
    """
    state = load_scheduler_state()
    if scheduler_key_sent(state, task_key):
        return {"ok": True, "skipped": True, "reason": "already_sent", "task": task_name}
    result = safe_run_task(task_name, func)
    ok = bool(isinstance(result, dict) and result.get("ok", True) is not False)
    if ok:
        state = load_scheduler_state()
        mark_scheduler_key_sent(state, task_key, result=result)
        log_scheduler_event(task_name, "ok", result=result)
    else:
        log_scheduler_event(task_name, "error", result=result, error=(result or {}).get("error"))
    return result


def within_schedule_window(now_minutes, start_hour, start_minute, end_minutes=None):
    start = schedule_minutes(start_hour, start_minute)
    if now_minutes < start:
        return False
    if end_minutes is not None and now_minutes >= end_minutes:
        return False
    return True


def run_scheduler_tick():
    if not AUTO_SCHEDULER_ENABLED:
        return {"ok": True, "enabled": False}

    uk_now, now_minutes = uk_now_and_minutes()
    date_key = uk_now.strftime("%Y-%m-%d")

    morning_start = schedule_minutes(MORNING_UPDATE_HOUR, MORNING_UPDATE_MINUTE)
    matchday_start = schedule_minutes(MATCHDAY_UPDATE_HOUR, MATCHDAY_UPDATE_MINUTE)
    tomorrow_start = schedule_minutes(TOMORROW_PREVIEW_HOUR, TOMORROW_PREVIEW_MINUTE)

    ran = []

    # Alerts run every 5-minute block. This avoids exact-minute misses while still
    # preventing repeated posts inside the same block.
    interval = max(1, SCHEDULER_ALERT_INTERVAL_MINUTES)
    block = now_minutes // interval
    alert_key = f"alerts|{date_key}|{block:04d}"
    ran.append(run_task_and_mark_once(alert_key, "alerts", run_stored_fixture_alerts))

    # Morning should not arrive after midday. If Render sleeps through the whole morning,
    # skip it rather than posting an awkward late "Good Morning".
    if within_schedule_window(now_minutes, MORNING_UPDATE_HOUR, MORNING_UPDATE_MINUTE, end_minutes=matchday_start):
        ran.append(run_task_and_mark_once(f"morning|{date_key}", "morning", run_morning_message))

    # Match Day Update should catch up any time from 12:00 until the 20:00 preview window.
    if within_schedule_window(now_minutes, MATCHDAY_UPDATE_HOUR, MATCHDAY_UPDATE_MINUTE, end_minutes=tomorrow_start):
        ran.append(run_task_and_mark_once(f"matchday_update|{date_key}", "matchday_update", run_matchday_update_stable))

    # Tomorrow Preview + Accas should catch up any time after 20:00, once only.
    if within_schedule_window(now_minutes, TOMORROW_PREVIEW_HOUR, TOMORROW_PREVIEW_MINUTE):
        ran.append(run_task_and_mark_once(f"tomorrow_preview|{date_key}", "tomorrow_preview", run_tomorrow_preview_stable))

    return {"ok": True, "at_uk": uk_now.isoformat(), "ran": ran}


def run_internal_scheduler_loop():
    while True:
        try:
            run_scheduler_tick()
        except Exception as exc:
            log_scheduler_event("scheduler_loop", "error", error=exc)
        time.sleep(max(10, SCHEDULER_LOOP_SECONDS))


# Replace safe_run_task with a version that logs exceptions and never hides them silently.
def safe_run_task(task_name, func):
    try:
        result = func()
        if isinstance(result, dict):
            return result
        return {"ok": True, "task": task_name, "result": result}
    except Exception as exc:
        log_scheduler_event(task_name, "error", error=exc)
        return {"ok": False, "task": task_name, "error": str(exc)}


# Admin-visible scheduler status for /storage and future debug commands.
def build_scheduler_status_message():
    state = load_scheduler_state()
    sent = state.get("sent", {}) if isinstance(state.get("sent", {}), dict) else {}
    log = state.get("task_log", []) if isinstance(state.get("task_log", []), list) else []
    uk_now, _ = uk_now_and_minutes()
    lines = [
        "🕒 <b>THE BLACK BOOK SCHEDULER</b>",
        "",
        f"Version: <b>{VERSION}</b>",
        f"UK time: <b>{uk_now.strftime('%d %b %Y %H:%M')}</b>",
        f"Enabled: <b>{AUTO_SCHEDULER_ENABLED}</b>",
        "",
        "<b>Today’s sent keys</b>",
    ]
    today = uk_now.strftime("%Y-%m-%d")
    todays = [k for k in sent.keys() if today in k]
    if todays:
        for key in sorted(todays)[-12:]:
            lines.append(f"• <code>{key}</code>")
    else:
        lines.append("No scheduled tasks marked sent today yet.")
    lines.append("")
    lines.append("<b>Recent scheduler log</b>")
    if log:
        for item in log[-8:]:
            lines.append(f"• {item.get('at', '')[:16]} — {item.get('task')} — {item.get('status')}")
    else:
        lines.append("No scheduler log yet.")
    return "\n".join(lines)




# =========================
# v4.1 Ledger, routing, admin controls and chat management patch
# =========================

# Re-resolve ledger file after DATA_DIR has been created in the original config block.
LEDGER_FILE = os.environ.get("LEDGER_FILE", str(DATA_DIR / "ledger.json"))
CHAT_REDIRECT_STATE = {}


def topic_routes():
    return {
        "members": MEMBERS_CHAT_TOPIC_ID,
        "football_svr": FOOTBALL_SVR_TOPIC_ID,
        "football_accas": FOOTBALL_ACCAS_TOPIC_ID,
        "performance": PERFORMANCE_TOPIC_ID,
        "bet_builder": BET_BUILDER_TOPIC_ID,
        "specials": SPECIALS_TOPIC_ID,
        "testing": TESTING_TOPIC_ID,
    }


def route_topic(name):
    return topic_routes().get(name)


def send_to_route(route_name, text):
    return send_telegram_message(FOOTBALL_CHAT_ID, text, thread_id=route_topic(route_name), allow_general=(route_name == "testing"))


def send_to_testing(text):
    return send_to_route("testing", text)


def send_to_performance_topic(text):
    return send_to_route("performance", text)


def send_to_bet_builder_topic(text):
    return send_to_route("bet_builder", text)


def send_to_specials_topic(text):
    return send_to_route("specials", text)


def delete_telegram_message(chat_id, message_id):
    try:
        return requests.post(api_url("deleteMessage"), json={"chat_id": chat_id, "message_id": message_id}, timeout=10)
    except Exception:
        return None


def is_bot_user(from_user):
    return bool((from_user or {}).get("is_bot"))


def topic_key(thread_id):
    if thread_id is None:
        return "testing"
    try:
        return int(thread_id)
    except Exception:
        return thread_id


def is_testing_topic(thread_id):
    if thread_id is None:
        return True
    if TESTING_TOPIC_ID is None:
        return False
    try:
        return int(thread_id) == int(TESTING_TOPIC_ID)
    except Exception:
        return False


def allowed_member_topic_ids():
    return {MEMBERS_CHAT_TOPIC_ID, PERFORMANCE_TOPIC_ID, BET_BUILDER_TOPIC_ID}


def restricted_topic_ids():
    return {FOOTBALL_SVR_TOPIC_ID, FOOTBALL_ACCAS_TOPIC_ID, SPECIALS_TOPIC_ID}


def is_restricted_member_topic(thread_id):
    if is_testing_topic(thread_id):
        return True
    try:
        return int(thread_id) in restricted_topic_ids()
    except Exception:
        return False


def handle_chat_management(chat_id, message, from_user):
    """Keep restricted topics clean.

    Non-admin member messages in SVR/Accas/Testing are deleted.
    If the message is a valid assistant question, the bot answers it first and then
    deletes the member message, so members can ask about that topic without the
    official channels becoming messy.
    """
    thread_id = message.get("message_thread_id")
    message_id = message.get("message_id")
    user_id = (from_user or {}).get("id")
    if is_bot_user(from_user) or is_admin_user(user_id):
        return False
    if not is_restricted_member_topic(thread_id):
        return False

    text = str(message.get("text", "") or "")

    # Allow the assistant to respond in-context, but do not leave the member
    # message sitting inside the read-only SVR/Accas/Testing topics.
    if assistant_should_respond(text, message):
        try:
            handle_ai_assistant_message(chat_id, message, from_user)
        except Exception as exc:
            try:
                send_to_testing("⚠️ <b>Assistant moderation reply failed</b>\n\n" + str(exc)[:300])
            except Exception:
                pass
        delete_telegram_message(chat_id, message_id)
        return True

    delete_telegram_message(chat_id, message_id)
    now_ts = time.time()
    key = f"{user_id}|{topic_key(thread_id)}"
    last = CHAT_REDIRECT_STATE.get(key, 0)
    if now_ts - last >= CHAT_REDIRECT_COOLDOWN_SECONDS:
        CHAT_REDIRECT_STATE[key] = now_ts
        send_to_members_chat("📚 <b>THE BLACK BOOK</b>\n\nPlease use Members Chat for questions. Official selections stay read-only so everyone can follow the bets clearly.")
    return True

def load_ledger_state():
    data = read_json_file(LEDGER_FILE, {"picks": [], "sequence": {}})
    if not isinstance(data, dict):
        data = {"picks": [], "sequence": {}}
    data.setdefault("picks", [])
    data.setdefault("sequence", {})
    return data


def save_ledger_state(state):
    write_json_file(LEDGER_FILE, state)


def next_pick_id(state, pick_date):
    key = str(pick_date).replace("-", "")
    current = int(state.setdefault("sequence", {}).get(key, 0) or 0) + 1
    state["sequence"][key] = current
    return f"BB-{key}-{current:03d}"


def decimal_odds_from_combo(combo):
    try:
        return round(float((combo or {}).get("odds", 0) or 0), 2)
    except Exception:
        return 0


def extract_official_combo(setup):
    pick = choose_bot_pick(setup or {})
    if pick and pick.get("combo"):
        category = str(pick.get("key") or "svr").upper()
        return category, pick.get("combo"), pick.get("reason", "")
    for category in ("safe", "value", "risky"):
        combo = (setup or {}).get(category)
        if combo:
            return category.upper(), combo, "Official SVR selection."
    return "SVR", None, ""


def ledger_duplicate_exists(state, event, combo, source):
    home = event.get("home_team")
    away = event.get("away_team")
    commence = event.get("commence_time")
    selection = compact_legs((combo or {}).get("leg_names", []))
    for pick in state.get("picks", []):
        if pick.get("home_team") == home and pick.get("away_team") == away and pick.get("kickoff_time") == commence and pick.get("selection") == selection and pick.get("source") == source:
            return True
    return False


def log_official_pick(event, setup, assessed_score=0, source="svr", posted_topic="football_svr", posted_message_id=None):
    category, combo, reason = extract_official_combo(setup)
    if not combo:
        return None
    state = load_ledger_state()
    if ledger_duplicate_exists(state, event, combo, source):
        return None
    kickoff = parse_event_datetime(event.get("commence_time"))
    pick_date = (kickoff.astimezone(ZoneInfo("Europe/London")).date().isoformat() if kickoff else london_today().isoformat())
    odds_decimal = decimal_odds_from_combo(combo)
    stake_points = 1.0 if category != "RISKY" else 0.5
    record = {
        "pick_id": next_pick_id(state, pick_date),
        "date": pick_date,
        "sport": "football",
        "event_id": str(event.get("id") or f"{event.get('home_team')}|{event.get('away_team')}|{event.get('commence_time')}"),
        "fixture_key": str(event.get("id") or f"{event.get('home_team')}|{event.get('away_team')}|{event.get('commence_time')}"),
        "fixture": f"{event.get('home_team', 'Home')} vs {event.get('away_team', 'Away')}",
        "home_team": event.get("home_team", "Home"),
        "away_team": event.get("away_team", "Away"),
        "kickoff_time": event.get("commence_time"),
        "market": " + ".join((combo or {}).get("leg_names", [])),
        "selection": compact_legs((combo or {}).get("leg_names", [])),
        "category": category,
        "odds_decimal": odds_decimal,
        "odds_fractional": format_odds(odds_decimal),
        "confidence_score": int((combo or {}).get("score", 0) or 0),
        "fixture_score": int(assessed_score or 0),
        "combo_score": int((combo or {}).get("score", 0) or 0),
        "stake_points": stake_points,
        "status": "pending",
        "result": None,
        "profit_points": 0,
        "posted_at": now_utc().isoformat(),
        "posted_topic": posted_topic,
        "posted_message_id": posted_message_id,
        "source": source,
        "notes": reason,
    }
    state.setdefault("picks", []).append(record)
    save_ledger_state(state)
    return record


def settled_picks():
    return [p for p in load_ledger_state().get("picks", []) if p.get("status") in ("won", "lost", "void", "postponed")]


def pending_picks_for_date(target_date=None):
    target = (target_date or london_today()).isoformat()
    return [p for p in load_ledger_state().get("picks", []) if p.get("date") == target and p.get("status") == "pending"]


def build_record_message():
    picks = load_ledger_state().get("picks", [])
    settled = [p for p in picks if p.get("status") in ("won", "lost", "void")]
    won = len([p for p in settled if p.get("status") == "won"])
    lost = len([p for p in settled if p.get("status") == "lost"])
    void = len([p for p in settled if p.get("status") == "void"])
    pending = len([p for p in picks if p.get("status") == "pending"])
    profit = sum(float(p.get("profit_points", 0) or 0) for p in settled)
    staked = sum(float(p.get("stake_points", 1) or 1) for p in settled if p.get("status") != "void")
    win_rate = (won / max(1, won + lost)) * 100
    roi = (profit / staked * 100) if staked else 0
    return "\n".join([
        "📊 <b>THE BLACK BOOK PERFORMANCE</b>", "",
        f"Official Picks: <b>{len(picks)}</b>",
        f"Pending: <b>{pending}</b>",
        f"Won/Lost/Void: <b>{won}/{lost}/{void}</b>",
        f"Win Rate: <b>{win_rate:.1f}%</b>",
        f"Official Profit: <b>{profit:+.2f} Points</b>",
        f"ROI: <b>{roi:+.1f}%</b>", "",
        "<i>Settlement is manual/coming next. This ledger currently proves every official logged pick.</i>",
    ])


def member_pick_lines(p):
    category = str(p.get("category") or "").upper()
    icon = "🟢" if category == "SAFE" else "🟡" if category == "VALUE" else "🔴" if category == "RISKY" else "🎯"
    status = str(p.get("status") or "pending").upper()
    status_icon = "⏳" if status == "PENDING" else "✅" if status == "WON" else "❌" if status == "LOST" else "⚪"
    return (
        f"<b>{p.get('fixture')}</b>\n"
        f"🎯 {p.get('selection')}\n"
        f"{icon} {category.title()} | {p.get('odds_fractional')} | {status_icon} {status.title()}\n"
        f"🕒 {kickoff_text(p.get('kickoff_time'))}"
    )


def build_openbets_message():
    picks = [p for p in load_ledger_state().get("picks", []) if p.get("status") == "pending"]
    lines = ["📖 <b>THE BLACK BOOK OPEN BETS</b>", "", "Current official selections still pending:", ""]
    if not picks:
        lines.append("No pending official picks logged.")
    for p in picks[-20:]:
        lines.append(member_pick_lines(p))
        lines.append("")
    return "\n".join(lines).strip()

def build_history_message():
    picks = load_ledger_state().get("picks", [])[-20:]
    lines = ["📚 <b>THE BLACK BOOK HISTORY</b>", "", "Last 20 official logged picks:", ""]
    if not picks:
        lines.append("No official picks logged yet.")
    for p in picks:
        lines.append(member_pick_lines(p))
        lines.append("")
    return "\n".join(lines).strip()

def build_results_message(target_date=None):
    target_date = target_date or london_today()
    target = target_date.isoformat()
    picks = [p for p in load_ledger_state().get("picks", []) if p.get("date") == target]
    profit = sum(float(p.get("profit_points", 0) or 0) for p in picks)
    lines = ["📈 <b>THE BLACK BOOK RESULTS</b>", "", f"Date: <b>{scan_date_label(target_date)}</b>", f"Official Picks: <b>{len(picks)}</b>", f"Profit: <b>{profit:+.2f} Points</b>", ""]
    if not picks:
        lines.append("No official picks logged for this date yet.")
    for cat in ["SAFE", "VALUE", "RISKY", "ACCA"]:
        cat_picks = [p for p in picks if p.get("category") == cat]
        if cat_picks:
            won = len([p for p in cat_picks if p.get("status") == "won"])
            lost = len([p for p in cat_picks if p.get("status") == "lost"])
            pending = len([p for p in cat_picks if p.get("status") == "pending"])
            lines.append(f"{cat}: <b>{won}W / {lost}L / {pending}P</b>")
    return "\n".join(lines)


def build_monthly_message():
    today = london_today()
    prefix = today.strftime("%Y-%m")
    picks = [p for p in load_ledger_state().get("picks", []) if str(p.get("date", "")).startswith(prefix)]
    settled = [p for p in picks if p.get("status") in ("won", "lost", "void")]
    won = len([p for p in settled if p.get("status") == "won"])
    lost = len([p for p in settled if p.get("status") == "lost"])
    profit = sum(float(p.get("profit_points", 0) or 0) for p in settled)
    win_rate = (won / max(1, won + lost)) * 100
    return "\n".join(["📆 <b>THE BLACK BOOK MONTHLY</b>", "", f"Month: <b>{today.strftime('%B %Y')}</b>", f"Picks: <b>{len(picks)}</b>", f"Win Rate: <b>{win_rate:.1f}%</b>", f"Profit: <b>{profit:+.2f} Points</b>"])


def build_weekly_message():
    today = london_today()
    start = today - timedelta(days=today.weekday())
    picks = []
    for p in load_ledger_state().get("picks", []):
        try:
            d = datetime.fromisoformat(str(p.get("date"))).date()
            if start <= d <= today:
                picks.append(p)
        except Exception:
            pass
    return "\n".join(["📅 <b>THE BLACK BOOK WEEKLY</b>", "", f"Week From: <b>{scan_date_label(start)}</b>", f"Picks: <b>{len(picks)}</b>", f"Pending: <b>{len([p for p in picks if p.get('status') == 'pending'])}</b>"])


def build_ledger_status_message():
    state = load_ledger_state()
    picks = state.get("picks", [])
    return "\n".join(["📒 <b>THE BLACK BOOK LEDGER</b>", "", f"File: <code>{LEDGER_FILE}</code>", f"Total picks: <b>{len(picks)}</b>", f"Pending: <b>{len([p for p in picks if p.get('status') == 'pending'])}</b>", f"Last pick: <b>{picks[-1].get('pick_id') if picks else 'None'}</b>"])



# =========================
# v5.0.4 Member Challenge + manual settlement
# =========================

CHALLENGE_FILE = os.environ.get("CHALLENGE_FILE", str(DATA_DIR / "challenge.json"))


def load_challenge_state():
    data = read_json_file(CHALLENGE_FILE, {"choices": []})
    if not isinstance(data, dict):
        data = {"choices": []}
    data.setdefault("choices", [])
    return data


def save_challenge_state(state):
    write_json_file(CHALLENGE_FILE, state)


def user_identity(from_user):
    from_user = from_user or {}
    username = str(from_user.get("username") or "").strip()
    first = str(from_user.get("first_name") or "").strip()
    label = f"@{username}" if username else (first or str(from_user.get("id") or "Member"))
    return str(from_user.get("id") or ""), label


def normalise_challenge_category(text):
    t = normalise_ai_text(text)
    if any(x in t for x in ["sit out", "sitting out", "no bet", "skip", "pass"]):
        return "NO BET"
    if any(x in t for x in ["safe", "banker", "low risk", "safer"]):
        return "SAFE"
    if any(x in t for x in ["value", "middle", "balanced"]):
        return "VALUE"
    if any(x in t for x in ["risky", "risk", "longshot", "long shot", "outsider", "spicy", "big odds"]):
        return "RISKY"
    return None


def challenge_choice_requested(text):
    t = normalise_ai_text(text)
    cat = normalise_challenge_category(t)
    if not cat:
        return None
    triggers = [
        "i pick", "i choose", "my pick", "my choice", "put me", "put us", "i m on", "im on", "i am on",
        "i ll take", "ill take", "i will take", "for me", "lock me", "give me", "go safe", "go value", "go risky",
        "take safe", "take value", "take risky", "choose safe", "choose value", "choose risky"
    ]
    if any(x in t for x in triggers):
        return cat
    # Short replies in Members Chat such as "safe for me" or "value today" are allowed when the bot is mentioned.
    if t in {"safe", "value", "risky", "no bet"} or t.endswith(" for me"):
        return cat
    return None


def upsert_challenge_choice(from_user, category, target_date=None, fixture_key=None, fixture=None, selection=None, poll_id=None):
    target_date = target_date or london_today()
    user_id, label = user_identity(from_user)
    if not user_id:
        return None
    state = load_challenge_state()
    choices = state.setdefault("choices", [])
    target = target_date.isoformat()
    fixture_key = str(fixture_key or "daily")
    existing = None
    for c in choices:
        # v5.0.6: if the choice is from a fixture-specific poll, store one
        # member choice per fixture. Legacy/manual choices still use daily.
        if str(c.get("user_id")) == str(user_id) and c.get("date") == target and str(c.get("fixture_key", "daily")) == fixture_key:
            existing = c
            break
    record = {
        "date": target,
        "fixture_key": fixture_key,
        "fixture": fixture or "",
        "selection": selection or "",
        "poll_id": str(poll_id or ""),
        "user_id": str(user_id),
        "username": str((from_user or {}).get("username") or ""),
        "label": label,
        "category": category,
        "updated_at": now_utc().isoformat(),
    }
    if existing:
        existing.update(record)
    else:
        choices.append(record)
    save_challenge_state(state)
    return record

def category_picks_for_date(target_date, category, fixture_key=None):
    target = (target_date or london_today()).isoformat()
    picks = [p for p in load_ledger_state().get("picks", []) if p.get("date") == target and str(p.get("category", "")).upper() == str(category).upper()]
    if fixture_key and str(fixture_key) != "daily":
        picks = [p for p in picks if str(p.get("event_id") or p.get("fixture_key") or p.get("fixture") or "") == str(fixture_key) or str(p.get("fixture") or "") == str(fixture_key)]
    return picks


def category_result_for_date(target_date, category, fixture_key=None):
    if category == "NO BET":
        return {"status": "void", "profit": 0.0, "picks": [], "summary": "No bet selected"}
    picks = category_picks_for_date(target_date, category, fixture_key=fixture_key)
    if not picks:
        return {"status": "pending", "profit": 0.0, "picks": [], "summary": "No category picks logged"}
    if any(p.get("status") == "pending" for p in picks):
        return {"status": "pending", "profit": 0.0, "picks": picks, "summary": "Awaiting settlement"}
    settled = [p for p in picks if p.get("status") in ("won", "lost", "void")]
    profit = sum(float(p.get("profit_points", 0) or 0) for p in settled)
    if not settled:
        status = "pending"
    elif profit > 0:
        status = "won"
    elif profit < 0:
        status = "lost"
    else:
        status = "void"
    return {"status": status, "profit": profit, "picks": picks, "summary": f"{len(settled)} settled pick(s)"}

def emoji_for_category(category):
    return {"SAFE": "🟢", "VALUE": "🟡", "RISKY": "🔴", "NO BET": "⚪"}.get(str(category).upper(), "📌")


def build_challenge_choice_message(from_user, category, target_date=None):
    target_date = target_date or london_today()
    rec = upsert_challenge_choice(from_user, category, target_date)
    label = assistant_user_label(from_user)
    lines = [
        assistant_prefix(from_user),
        "🏆 <b>Daily Challenge Entry Saved</b>",
        "",
        f"Date: <b>{scan_date_label(target_date)}</b>",
        f"Your Selection: <b>{emoji_for_category(category)} {category}</b>",
        "",
    ]
    if category == "NO BET":
        lines.extend(["You're sitting this one out today.", "No problem — discipline counts too."])
    else:
        picks = category_picks_for_date(target_date, category)
        if picks:
            lines.append(f"Logged {category} picks today: <b>{len(picks)}</b>")
            for p in picks[:3]:
                lines.append(f"• {p.get('selection')} — <i>{p.get('fixture')}</i>")
        else:
            lines.append(f"No {category} pick is logged yet for that date.")
            lines.append("Your choice is saved and will track once picks/results are available.")
    lines.extend(["", "Ask me <b>how am I doing?</b> any time to see your record."])
    return "\n".join(lines)


def challenge_records_for_user(user_id):
    state = load_challenge_state()
    return [c for c in state.get("choices", []) if str(c.get("user_id")) == str(user_id)]


def build_myrecord_message(from_user):
    user_id, label = user_identity(from_user)
    choices = challenge_records_for_user(user_id)
    won = lost = void = pending = 0
    profit = 0.0
    by_cat = {}
    recent = []
    for c in choices:
        try:
            d = datetime.fromisoformat(str(c.get("date"))).date()
        except Exception:
            continue
        cat = str(c.get("category", "")).upper()
        res = category_result_for_date(d, cat)
        status = res.get("status")
        profit += float(res.get("profit", 0) or 0)
        by_cat.setdefault(cat, {"total": 0, "won": 0, "lost": 0, "profit": 0.0})
        by_cat[cat]["total"] += 1
        by_cat[cat]["profit"] += float(res.get("profit", 0) or 0)
        if status == "won":
            won += 1; by_cat[cat]["won"] += 1
        elif status == "lost":
            lost += 1; by_cat[cat]["lost"] += 1
        elif status == "void":
            void += 1
        else:
            pending += 1
        recent.append((d, cat, status, float(res.get("profit", 0) or 0)))
    settled = won + lost
    win_rate = (won / max(1, settled)) * 100
    best_cat = "None yet"
    if by_cat:
        best_cat = max(by_cat.items(), key=lambda kv: (kv[1].get("profit", 0), kv[1].get("won", 0)))[0]
    lines = [
        assistant_prefix(from_user),
        "🏆 <b>Your Black Book Challenge Record</b>",
        "",
        f"Selections Made: <b>{len(choices)}</b>",
        f"Won/Lost/Void/Pending: <b>{won}/{lost}/{void}/{pending}</b>",
        f"Win Rate: <b>{win_rate:.1f}%</b>",
        f"Profit: <b>{profit:+.2f} Points</b>",
        f"Best Category: <b>{emoji_for_category(best_cat)} {best_cat}</b>",
        "",
    ]
    if by_cat:
        lines.append("<b>Category Breakdown</b>")
        for cat in ["SAFE", "VALUE", "RISKY", "NO BET"]:
            if cat in by_cat:
                b = by_cat[cat]
                lines.append(f"{emoji_for_category(cat)} {cat}: {b['total']} entries | {b['won']}W/{b['lost']}L | {b['profit']:+.2f} pts")
        lines.append("")
    if recent:
        lines.append("<b>Recent Entries</b>")
        for d, cat, status, pts in sorted(recent, key=lambda x: x[0], reverse=True)[:5]:
            icon = "✅" if status == "won" else "❌" if status == "lost" else "➖" if status == "void" else "⏳"
            lines.append(f"{d.strftime('%d %b')} — {emoji_for_category(cat)} {cat} — {icon} {status.upper()} ({pts:+.2f} pts)")
    else:
        lines.extend(["No challenge selections yet.", "Try: <code>@the_blackbookbot put me on Safe today</code>"])
    return "\n".join(lines)


def user_challenge_summary(user_id):
    # Used for leaderboard.
    dummy = {"id": user_id}
    choices = challenge_records_for_user(user_id)
    won = lost = pending = 0
    profit = 0.0
    label = "Member"
    for c in choices:
        label = c.get("label") or label
        try:
            d = datetime.fromisoformat(str(c.get("date"))).date()
        except Exception:
            continue
        res = category_result_for_date(d, str(c.get("category", "")).upper())
        if res.get("status") == "won": won += 1
        elif res.get("status") == "lost": lost += 1
        elif res.get("status") == "pending": pending += 1
        profit += float(res.get("profit", 0) or 0)
    return {"user_id": user_id, "label": label, "entries": len(choices), "won": won, "lost": lost, "pending": pending, "profit": profit, "win_rate": (won / max(1, won + lost)) * 100}


def build_leaderboard_message():
    state = load_challenge_state()
    user_ids = sorted({str(c.get("user_id")) for c in state.get("choices", []) if c.get("user_id")})
    rows = [user_challenge_summary(uid) for uid in user_ids]
    rows = [r for r in rows if r["entries"] > 0]
    rows.sort(key=lambda r: (r["profit"], r["win_rate"], r["entries"]), reverse=True)
    lines = ["🏆 <b>THE BLACK BOOK CHALLENGE LEADERBOARD</b>", "", "Ranked by profit points, then win rate.", ""]
    if not rows:
        lines.append("No challenge entries yet.")
    for i, r in enumerate(rows[:10], start=1):
        medal = "🥇" if i == 1 else "🥈" if i == 2 else "🥉" if i == 3 else f"{i}."
        lines.append(f"{medal} <b>{r['label']}</b> — {r['profit']:+.2f} pts | {r['win_rate']:.1f}% | {r['won']}W/{r['lost']}L | {r['entries']} entries")
    return "\n".join(lines)


def build_challenge_menu_message(target_date=None):
    target_date = target_date or london_today()
    picks = pending_picks_for_date(target_date)
    cats = sorted({str(p.get("category", "")).upper() for p in picks if str(p.get("category", "")).upper() in {"SAFE", "VALUE", "RISKY"}})
    lines = [
        "🏆 <b>THE BLACK BOOK DAILY CHALLENGE</b>",
        "━━━━━━━━━━━━━━",
        f"Date: <b>{scan_date_label(target_date)}</b>",
        "",
        "Which route are you backing today?",
        "",
        "🟢 SAFE",
        "🟡 VALUE",
        "🔴 RISKY",
        "⚪ NO BET",
        "",
        "Reply naturally, for example:",
        "<code>@the_blackbookbot put me on Safe</code>",
        "<code>@the_blackbookbot value for me</code>",
        "",
    ]
    if cats:
        lines.append("Currently logged categories: <b>" + ", ".join(cats) + "</b>")
    else:
        lines.append("No SVR categories are logged yet. You can still make a choice and it will track once results are available.")
    return "\n".join(lines)


CHALLENGE_POLL_OPTIONS = ["🟢 SAFE", "🟡 VALUE", "🔴 RISKY", "⚪ NO BET"]


def clean_poll_text(text, max_len=95):
    text = str(text or "").replace("<b>", "").replace("</b>", "").replace("<i>", "").replace("</i>", "")
    text = " ".join(text.split())
    if len(text) <= max_len:
        return text
    return text[:max_len - 1].rstrip() + "…"


def send_telegram_poll(chat_id, question, options, thread_id=None, is_anonymous=False, reply_to_message_id=None):
    payload = {
        "chat_id": chat_id,
        "question": clean_poll_text(question, 290),
        "options": [clean_poll_text(o, 95) for o in options],
        "is_anonymous": is_anonymous,
        "allows_multiple_answers": False,
    }
    if thread_id is not None:
        payload["message_thread_id"] = thread_id
    if reply_to_message_id:
        # Older Bot API parameter still widely supported; keeps the challenge
        # visually attached to the SVR card it belongs to.
        payload["reply_to_message_id"] = reply_to_message_id
        payload["allow_sending_without_reply"] = True
    return requests.post(api_url("sendPoll"), json=payload, timeout=20)


def challenge_category_from_poll_option(option_id, option_categories=None, option_text=None):
    # v5.0.7: fixture-specific polls can have dynamic options, e.g. no RISKY
    # option if that fixture did not actually post a risky selection. Prefer the
    # stored option_categories list, then fall back to parsing the visible option.
    if option_id is None:
        return None

    try:
        idx = int(option_id)
    except Exception:
        return None

    if option_categories and 0 <= idx < len(option_categories):
        return str(option_categories[idx]).upper()

    text = str(option_text or "").upper()
    if "SAFE" in text:
        return "SAFE"
    if "VALUE" in text:
        return "VALUE"
    if "RISKY" in text:
        return "RISKY"
    if "NO BET" in text or "SKIP" in text or "SITTING" in text:
        return "NO BET"

    mapping = {0: "SAFE", 1: "VALUE", 2: "RISKY", 3: "NO BET"}
    return mapping.get(idx)


def remember_challenge_poll(poll_id, target_date=None, source="svr_scan", fixture_key=None, fixture=None, options=None, option_categories=None, bot_pick_category=None):
    if not poll_id:
        return
    target_date = target_date or london_today()
    state = load_challenge_state()
    polls = state.setdefault("polls", {})
    polls[str(poll_id)] = {
        "date": target_date.isoformat(),
        "source": source,
        "fixture_key": str(fixture_key or "daily"),
        "fixture": fixture or "",
        "options": options or CHALLENGE_POLL_OPTIONS,
        "option_categories": option_categories or ["SAFE", "VALUE", "RISKY", "NO BET"],
        "bot_pick_category": str(bot_pick_category or "").upper(),
        "created_at": now_utc().isoformat(),
    }
    save_challenge_state(state)


def fixture_key_for_scored_setup(scored):
    event = (scored or {}).get("event", {})
    return str(event.get("id") or f"{event.get('home_team')}|{event.get('away_team')}|{event.get('commence_time')}")


def fixture_name_for_scored_setup(scored):
    event = (scored or {}).get("event", {})
    return f"{event.get('home_team', 'Home')} vs {event.get('away_team', 'Away')}"


def combos_equivalent_for_poll(a, b):
    """Return True when two setup combos represent the same visible selection.

    The SVR card intentionally does not print Risky if it is the same as Value.
    The Community Verdict must mirror the card, so duplicate hidden routes should
    not appear as separate voting options.
    """
    if not a or not b:
        return False
    try:
        a_names = [str(x) for x in (a.get("leg_names") or [])]
        b_names = [str(x) for x in (b.get("leg_names") or [])]
        return sorted(a_names) == sorted(b_names) and round(float(a.get("odds", 0) or 0), 2) == round(float(b.get("odds", 0) or 0), 2)
    except Exception:
        return False


def combo_is_visible_on_svr_card(scored, category):
    """Only allow poll choices that are actually visible on the SVR card.

    build_football_setup_message() prints:
    - SAFE if safe exists
    - VALUE if value exists
    - RISKY only if risky exists AND risky != value

    This function keeps the Community Verdict options in sync with that exact
    presentation, so members cannot vote for a route that was not officially
    shown on the card.
    """
    setup = (scored or {}).get("setup", {}) or {}
    key = str(category or "").lower()
    combo = setup.get(key)
    if not combo:
        return False

    if key == "risky":
        value = setup.get("value")
        if combos_equivalent_for_poll(combo, value):
            return False

    return True


def selection_for_category_from_scored(scored, category):
    if not combo_is_visible_on_svr_card(scored, category):
        return None
    setup = (scored or {}).get("setup", {}) or {}
    combo = setup.get(str(category or "").lower())
    if not combo:
        return None
    return compact_legs(combo.get("leg_names", [])) or "Available"


def bot_pick_category_from_scored(scored):
    try:
        pick = choose_bot_pick((scored or {}).get("setup", {}) or {})
        key = str((pick or {}).get("key") or "").upper()
        if key in {"SAFE", "VALUE", "RISKY"}:
            return key
    except Exception:
        pass
    return ""


def send_fixture_challenge_poll(scored, target_date=None, route_name="football_svr", reply_to_message_id=None):
    target_date = target_date or london_today()
    fixture = fixture_name_for_scored_setup(scored)
    kickoff = kickoff_text(((scored or {}).get("event") or {}).get("commence_time"))
    bot_pick_category = bot_pick_category_from_scored(scored)

    # Only show official routes that actually exist on this SVR card.
    # If no RISKY setup was posted, the poll must not offer RISKY.
    category_rows = [
        ("SAFE", "🟢", selection_for_category_from_scored(scored, "safe")),
        ("VALUE", "🟡", selection_for_category_from_scored(scored, "value")),
        ("RISKY", "🔴", selection_for_category_from_scored(scored, "risky")),
    ]

    options = []
    option_categories = []
    for category, emoji, selection in category_rows:
        if not selection:
            continue
        star = " ⭐" if category == bot_pick_category else ""
        options.append(f"{emoji} {category}{star} — {selection}")
        option_categories.append(category)

    options.append("⚪ NO BET")
    option_categories.append("NO BET")

    question = f"📊 Community Verdict — {fixture}\n🕒 {kickoff}\nWhich official route are YOU backing?"
    response = send_telegram_poll(
        FOOTBALL_CHAT_ID,
        question,
        options,
        thread_id=route_topic(route_name),
        is_anonymous=False,
        reply_to_message_id=reply_to_message_id,
    )
    try:
        if response.status_code == 200:
            poll_id = ((response.json().get("result") or {}).get("poll") or {}).get("id")
            remember_challenge_poll(
                poll_id,
                target_date,
                source=route_name,
                fixture_key=fixture_key_for_scored_setup(scored),
                fixture=fixture,
                options=options,
                option_categories=option_categories,
                bot_pick_category=bot_pick_category,
            )
    except Exception:
        pass
    return response

def send_daily_challenge_poll(target_date=None, route_name="football_svr"):
    # Kept for manual /challenge compatibility. Official SVR scans now use
    # send_fixture_challenge_poll() once per posted setup.
    target_date = target_date or london_today()
    question = f"📊 Community Verdict — {scan_date_label(target_date)}\nWhich route are YOU backing?"
    response = send_telegram_poll(
        FOOTBALL_CHAT_ID,
        question,
        CHALLENGE_POLL_OPTIONS,
        thread_id=route_topic(route_name),
        is_anonymous=False,
    )
    try:
        if response.status_code == 200:
            poll_id = ((response.json().get("result") or {}).get("poll") or {}).get("id")
            remember_challenge_poll(poll_id, target_date, source=route_name)
    except Exception:
        pass
    return response

def handle_challenge_poll_answer(update):
    answer = update.get("poll_answer") or {}
    if not answer:
        return None
    poll_id = str(answer.get("poll_id") or "")
    option_ids = answer.get("option_ids") or []
    if not poll_id or not option_ids:
        return {"ok": True, "ignored": "empty_poll_answer"}
    state = load_challenge_state()
    poll_meta = state.get("polls", {}).get(poll_id)
    if not poll_meta:
        return {"ok": True, "ignored": "unknown_poll"}
    option_id = option_ids[0]
    option_text = ""
    try:
        option_text = (poll_meta.get("options") or [])[int(option_id)]
    except Exception:
        option_text = ""
    category = challenge_category_from_poll_option(option_id, poll_meta.get("option_categories"), option_text)
    if not category:
        return {"ok": True, "ignored": "unknown_option"}
    try:
        target_date = datetime.fromisoformat(str(poll_meta.get("date"))).date()
    except Exception:
        target_date = london_today()
    if not option_text:
        option_text = category
    upsert_challenge_choice(
        answer.get("user") or {},
        category,
        target_date,
        fixture_key=poll_meta.get("fixture_key"),
        fixture=poll_meta.get("fixture"),
        selection=option_text,
        poll_id=poll_id,
    )
    return {"ok": True, "challenge_vote_saved": True, "category": category, "fixture": poll_meta.get("fixture", "")}

def settle_pick_by_id(pick_id, status, result_text=""):
    status = str(status or "").lower().strip()
    if status not in {"won", "lost", "void", "postponed", "pending"}:
        return False, "Status must be won/lost/void/postponed/pending."
    state = load_ledger_state()
    for p in state.get("picks", []):
        if str(p.get("pick_id", "")).lower() == str(pick_id or "").lower():
            stake = float(p.get("stake_points", 1) or 1)
            odds = float(p.get("odds_decimal", 1) or 1)
            if status == "won":
                profit = stake * (odds - 1)
            elif status == "lost":
                profit = -stake
            else:
                profit = 0.0
            p["status"] = status
            p["result"] = result_text or status
            p["profit_points"] = round(profit, 2)
            p["settled_at"] = now_utc().isoformat()
            save_ledger_state(state)
            return True, f"{p.get('pick_id')} settled as {status.upper()} ({profit:+.2f} pts)."
    return False, "Pick ID not found."


def build_settle_help_message():
    return "\n".join([
        "🧾 <b>Manual Settlement</b>",
        "",
        "Use after the game result is known:",
        "<code>/settle BB-20260706-001 won 2-1</code>",
        "<code>/settle BB-20260706-002 lost 0-0</code>",
        "<code>/settle BB-20260706-003 void postponed</code>",
        "",
        "Once a pick is settled, member challenge records update automatically from the ledger.",
    ])


def fetch_scores_for_sport(sport_key, days_from=None):
    days_from = days_from or SCORES_DAYS_FROM
    return odds_api_get(f"/sports/{sport_key}/scores", params={"daysFrom": days_from, "dateFormat": "iso"}) or []


def normalise_team_name(name):
    return "".join(ch.lower() for ch in str(name or "") if ch.isalnum())


def score_event_lookup(days_from=None):
    rows = []
    errors = []
    for sport_key in FOOTBALL_SPORT_KEYS:
        try:
            for ev in fetch_scores_for_sport(sport_key, days_from=days_from):
                ev["sport_key_used"] = sport_key
                rows.append(ev)
        except Exception as e:
            errors.append(f"{sport_key}: {clean_api_error(e)}")
    return rows, errors


def find_score_event_for_pick(pick, score_events):
    pick_event_id = str(pick.get("event_id") or "")
    home = normalise_team_name(pick.get("home_team"))
    away = normalise_team_name(pick.get("away_team"))
    kickoff = parse_event_datetime(pick.get("kickoff_time"))
    for ev in score_events or []:
        if pick_event_id and str(ev.get("id") or "") == pick_event_id:
            return ev
    for ev in score_events or []:
        eh = normalise_team_name(ev.get("home_team"))
        ea = normalise_team_name(ev.get("away_team"))
        if {home, away} == {eh, ea}:
            ev_time = parse_event_datetime(ev.get("commence_time"))
            if kickoff and ev_time:
                if abs((kickoff - ev_time).total_seconds()) <= 6 * 3600:
                    return ev
            else:
                return ev
    return None


def final_score_from_event(score_event):
    if not score_event or not bool(score_event.get("completed")):
        return None
    scores = score_event.get("scores") or []
    if not scores or len(scores) < 2:
        return None
    result = {}
    for item in scores:
        name = item.get("name")
        try:
            result[normalise_team_name(name)] = int(item.get("score"))
        except Exception:
            return None
    return result


def settle_status_from_score_pick(pick, score_event):
    score_map = final_score_from_event(score_event)
    if score_map is None:
        return None, "not complete"
    home = normalise_team_name(pick.get("home_team"))
    away = normalise_team_name(pick.get("away_team"))
    if home not in score_map or away not in score_map:
        return None, "teams not matched"
    home_goals = int(score_map[home])
    away_goals = int(score_map[away])
    total_goals = home_goals + away_goals
    selection = str(pick.get("selection") or "").lower()
    home_name = str(pick.get("home_team") or "").lower()
    away_name = str(pick.get("away_team") or "").lower()
    leg_results = []
    if " win" in selection or selection.endswith("win"):
        if home_name and home_name in selection:
            leg_results.append(home_goals > away_goals)
        elif away_name and away_name in selection:
            leg_results.append(away_goals > home_goals)
    if "over 2.5" in selection:
        leg_results.append(total_goals > 2.5)
    if "under 2.5" in selection:
        leg_results.append(total_goals < 2.5)
    if "btts" in selection and "yes" in selection:
        leg_results.append(home_goals > 0 and away_goals > 0)
    if "btts" in selection and "no" in selection:
        leg_results.append(not (home_goals > 0 and away_goals > 0))
    if not leg_results:
        return None, "market not score-settleable yet"
    return ("won" if all(leg_results) else "lost"), f"{pick.get('home_team')} {home_goals}-{away_goals} {pick.get('away_team')}"


def auto_result_check_and_settle():
    state = load_ledger_state()
    picks = [p for p in state.get("picks", []) if p.get("status") == "pending"]
    if not picks:
        return {"checked": 0, "settled": 0, "messages": ["No pending picks."], "errors": []}
    score_events, errors = score_event_lookup(days_from=SCORES_DAYS_FROM)
    checked = settled = 0
    messages = []
    for p in picks:
        checked += 1
        ev = find_score_event_for_pick(p, score_events)
        if not ev:
            continue
        status, result_text = settle_status_from_score_pick(p, ev)
        if status in {"won", "lost", "void"}:
            ok, msg = settle_pick_by_id(p.get("pick_id"), status, result_text)
            if ok:
                settled += 1
                messages.append(msg)
    return {"checked": checked, "settled": settled, "messages": messages, "errors": errors}


def build_result_checking_message():
    result = auto_result_check_and_settle()
    lines = [
        "🧠 <b>THE BLACK BOOK RESULT CHECK</b>",
        "",
        f"Open picks checked: <b>{result.get('checked', 0)}</b>",
        f"Auto-settled: <b>{result.get('settled', 0)}</b>",
        "",
    ]
    if result.get("messages"):
        lines.append("<b>Settlement Log</b>")
        for msg in result.get("messages", [])[:10]:
            lines.append(f"• {msg}")
    else:
        lines.append("No completed score-derived SVR picks were ready to settle yet.")
    if result.get("errors"):
        lines.append("")
        lines.append("<b>API Notes</b>")
        for err in result.get("errors", [])[:5]:
            lines.append(f"• {err}")
    lines.extend(["", "Score-based settlement currently supports Team Win, Over/Under 2.5, BTTS, and simple combos from those legs."])
    return "\n".join(lines)

def build_helpadmin_message():
    return "\n".join([
        "👑 <b>THE BLACK BOOK ADMIN</b>", "",
        "<b>Core</b>", "/helpadmin", "/chatid", "/settings", "/score", "/storage", "/cache", "/apiusage", "/schedulerstatus", "/ledgerstatus", "/versionupdate", "",
        "<b>Manual Tests</b>", "/testmorning", "/testpreview", "/testaccas", "/testspecials", "/testfinalcall", "/testbetsclosed", "/testmatchday", "/testwelcome", "",
        "<b>Specials Diagnostics</b>", "/marketsfootball tomorrow", "/discovermarkets tomorrow", "/findspecials tomorrow", "/forcespecials tomorrow", "",
        "<b>Maintenance</b>", "/clearcache", "/clearscheduler", "/clearledger", "/rebuildledger", "/settle BB-YYYYMMDD-001 won", "/resultcheck", "/forcepreview", "/forceaccas", "/forcesettle", "/reloadfixtures",
    ])


def build_help_message():
    return "\n".join([
        "📚 <b>THE BLACK BOOK HELP</b>", "", "<b>Members</b>", "/record", "/results", "/openbets", "/history", "/monthly", "/stake 20 football today", "/challenge safe", "/myrecord", "/leaderboard", "", "<b>Specials</b>", "Ask: any specials today?", "Ask: any goalscorers today?", "Ask: any cards or corners?", "", "<b>Football</b>", "/scanfootball tomorrow", "/previewfootball tomorrow", "/dailyacca tomorrow", "/showallfootball tomorrow", "", "<i>Official picks post in Football SVR. Accas post in Football Accas. Specials post in ⭐ Specials when they qualify.</i>",
    ])


def build_cache_status_message():
    cache = load_cache_state()
    football = cache.get("football", {}) if isinstance(cache, dict) else {}
    return "\n".join(["🧊 <b>THE BLACK BOOK CACHE</b>", "", f"Football cache keys: <b>{len(football)}</b>", f"File: <code>{CACHE_FILE}</code>"])


def build_member_scan_summary(result, target_date=None, league_key=None, destination="Football SVR"):
    return "\n".join([
        "📚 <b>THE BLACK BOOK</b>", "", "Scan Complete", "━━━━━━━━━━━━━━",
        f"📅 Date: <b>{scan_date_label(target_date or london_today())}</b>",
        f"🏆 League: <b>{league_display_name(league_key)}</b>",
        f"⚽ Fixtures Checked: <b>{result.get('scanned_count', 0)}</b>",
        f"🔥 Official Picks: <b>{len(result.get('setups', []))}</b>", "",
        f"Official selections have been posted in ⚽ <b>{destination}</b>.",
        "Please check the SVR channel.", "", "Find The Edge.",
    ])


def build_member_acca_summary(target_date=None, destination="Football Accas"):
    return "\n".join(["📚 <b>THE BLACK BOOK</b>", "", "Daily Accas Updated", "━━━━━━━━━━━━━━", f"📅 Date: <b>{scan_date_label(target_date or london_today())}</b>", "", f"Accas have been posted in ⚽ <b>{destination}</b>.", "Please check the Accas channel.", "", "Find The Edge."])


def build_specials_test_message():
    return "\n".join([
        "⭐ <b>THE BLACK BOOK SPECIAL</b>",
        "━━━━━━━━━━━━━━",
        "",
        "💎 <b>BBIE SPECIAL FOUNDATION</b>",
        "",
        "This channel is now ready for:",
        "• 🏆 Tournament Specials",
        "• 👤 Player Specials",
        "• 📈 Market Specials",
        "• 🎯 Value Specials",
        "• 💎 Premium BBIE Specials",
        "",
        "Specials are separate from daily SVR and will only be posted when an opportunity deserves its own card.",
        "",
        "📚 The Black Book",
        "Find The Edge.",
    ])


def build_member_specials_summary():
    return "\n".join([
        "📚 <b>THE BLACK BOOK</b>",
        "",
        "⭐ Specials Updated",
        "━━━━━━━━━━━━━━",
        "",
        "A Specials test card has been posted in ⭐ <b>Specials</b>.",
        "",
        "Find The Edge.",
    ])




# =========================
# v5.2 Working Specials Engine
# =========================

def special_rating(score):
    try:
        score = int(score)
    except Exception:
        score = 0
    if score >= 95:
        return "💎 Diamond"
    if score >= 92:
        return "🥇 Platinum"
    if score >= 88:
        return "⭐ Gold"
    return "✨ Silver"


def special_type_for_market(market_key, outcome_name=""):
    key = str(market_key or "").lower()
    if "goalscorer" in key or ("goal" in key and "player" in key):
        return "👤 PLAYER SPECIAL"
    if "shot" in key:
        return "🎯 SHOTS SPECIAL"
    if "corner" in key:
        return "🚩 CORNERS SPECIAL"
    if "card" in key or "booking" in key:
        return "🟨 CARDS SPECIAL"
    if "winner" in key or "outright" in key or "tournament" in key:
        return "🏆 TOURNAMENT SPECIAL"
    return "📈 MARKET SPECIAL"


def score_special_candidate(price, bookmaker_count=1, market_key="", outcome_name=""):
    try:
        price = float(price)
    except Exception:
        return 0, []
    reasons = []
    score = 50
    if 1.65 <= price <= 3.50:
        score += 22
        reasons.append("Odds sit in a strong Specials range")
    elif 3.50 < price <= 6.00:
        score += 14
        reasons.append("Higher return but still within a usable range")
    elif 1.35 <= price < 1.65:
        score += 8
        reasons.append("Likely outcome, but price is shorter than ideal")
    else:
        score -= 8
        reasons.append("Price carries extra risk")
    if bookmaker_count >= 5:
        score += 16
        reasons.append("Strong bookmaker coverage")
    elif bookmaker_count >= 3:
        score += 10
        reasons.append("Reasonable bookmaker coverage")
    elif bookmaker_count >= 1:
        score += 4
        reasons.append("Limited bookmaker coverage")
    key = str(market_key or "").lower()
    if "goalscorer" in key:
        score += 5
        reasons.append("Player goalscorer market selected for Specials")
    elif "shot" in key:
        score += 4
        reasons.append("Player shots market selected for Specials")
    elif "corner" in key:
        score += 3
        reasons.append("Corners market selected for Specials")
    elif "card" in key:
        score += 2
        reasons.append("Cards market selected for Specials")
    return max(0, min(100, int(score))), reasons[:4]


def find_special_candidates_from_events(events):
    candidates = []
    special_market_set = {m.lower() for m in SPECIAL_MARKET_ATTEMPTS}
    for event in events or []:
        home = event.get("home_team", "Home")
        away = event.get("away_team", "Away")
        fixture = f"{home} vs {away}"
        kickoff = event.get("commence_time")
        sport_key = event.get("sport_key_used", event.get("sport_key", "football"))
        by_key = {}
        for bookmaker in event.get("bookmakers", []) or []:
            book_title = bookmaker.get("title", bookmaker.get("key", "Bookmaker"))
            for market in bookmaker.get("markets", []) or []:
                market_key = str(market.get("key") or "").lower()
                if market_key not in special_market_set:
                    continue
                for outcome in market.get("outcomes", []) or []:
                    name = str(outcome.get("name") or "").strip()
                    price = safe_float(outcome.get("price"))
                    if not name or price is None or price <= 1:
                        continue
                    selection_key = (fixture, market_key, name)
                    rec = by_key.setdefault(selection_key, {
                        "event": event,
                        "fixture": fixture,
                        "home_team": home,
                        "away_team": away,
                        "kickoff_time": kickoff,
                        "sport_key": sport_key,
                        "market_key": market_key,
                        "selection": name,
                        "best_price": price,
                        "bookmakers": set(),
                        "best_bookmaker": book_title,
                    })
                    rec["bookmakers"].add(book_title)
                    if price > rec.get("best_price", 0):
                        rec["best_price"] = price
                        rec["best_bookmaker"] = book_title
        for rec in by_key.values():
            bookmaker_count = len(rec.get("bookmakers", []))
            score, reasons = score_special_candidate(rec.get("best_price"), bookmaker_count, rec.get("market_key"), rec.get("selection"))
            if score >= SPECIALS_MIN_SCORE:
                rec["score"] = score
                rec["reasons"] = reasons
                rec["bookmaker_count"] = bookmaker_count
                rec["type"] = special_type_for_market(rec.get("market_key"), rec.get("selection"))
                candidates.append(rec)
    candidates.sort(key=lambda r: (int(r.get("score", 0)), float(r.get("best_price", 0))), reverse=True)
    return candidates[:max(1, SPECIALS_MAX_POSTS)]


def build_special_card(candidate):
    score = int(candidate.get("score", 0) or 0)
    odds = float(candidate.get("best_price", 0) or 0)
    lines = [
        "⭐ <b>THE BLACK BOOK SPECIAL</b>",
        "━━━━━━━━━━━━━━",
        "",
        f"{candidate.get('type', '📈 MARKET SPECIAL')}",
        "",
        f"<b>{fixture_display(candidate.get('home_team'), candidate.get('away_team'))}</b>",
        f"🏆 {compact_league_name(candidate.get('sport_key'))} | 🕒 {kickoff_text(candidate.get('kickoff_time'))}",
        "",
        f"🎯 <b>{candidate.get('selection')}</b>",
        f"📊 Odds: <b>{format_odds(odds)}</b>",
        f"💎 Rating: <b>{special_rating(score)}</b>",
        f"🧠 Special Score: <b>{score}/100</b>",
        "",
        "<b>Why it made Specials</b>",
    ]
    for reason in candidate.get("reasons", [])[:4]:
        lines.append(f"• {reason}")
    lines.extend([
        "",
        "<i>Specials are alternative markets only. They do not duplicate SVR Safe/Value/Risky routes.</i>",
        "",
        "📚 The Black Book",
        "Find The Edge.",
    ])
    return "\n".join(lines)


def send_specials_from_scan(events):
    if not SPECIALS_ENABLED:
        return {"posted": 0, "candidates": 0, "errors": []}
    candidates = find_special_candidates_from_events(events)
    posted = 0
    errors = []
    for candidate in candidates:
        response = send_to_specials_topic(build_special_card(candidate))
        if getattr(response, "status_code", 500) == 200:
            posted += 1
        else:
            errors.append(getattr(response, "text", "special send failed"))
    return {"posted": posted, "candidates": len(candidates), "errors": errors}


# =========================
# v5.2.1 Specials diagnostics / market visibility
# =========================

def diagnostic_market_attempts():
    core = ["h2h", "totals", "btts"]
    extras = [m for m in SPECIAL_MARKET_ATTEMPTS if m not in core]
    return core + extras


def inspect_football_markets(target_date=None, sport_keys=None):
    target_date = target_date or london_today()
    sport_keys = sport_keys or FOOTBALL_SPORT_KEYS
    markets = diagnostic_market_attempts()
    fixtures = {}
    market_totals = {m: 0 for m in markets}
    errors = []

    for sport_key in sport_keys:
        for market_name in markets:
            try:
                data = odds_api_get(
                    f"/sports/{sport_key}/odds",
                    params={
                        "regions": ODDS_REGION,
                        "markets": market_name,
                        "oddsFormat": "decimal",
                        "dateFormat": "iso",
                    },
                )
                if not data:
                    continue
                for event in data:
                    if not event_is_on_date(event, target_date):
                        continue
                    event_id = event.get("id") or f"{event.get('home_team')}|{event.get('away_team')}|{event.get('commence_time')}"
                    row = fixtures.setdefault(event_id, {
                        "home": event.get("home_team", "Home"),
                        "away": event.get("away_team", "Away"),
                        "kickoff": event.get("commence_time"),
                        "sport_key": sport_key,
                        "markets": {},
                    })
                    bm_count = 0
                    outcome_count = 0
                    for bookmaker in event.get("bookmakers", []) or []:
                        found_bookmaker_market = False
                        for market in bookmaker.get("markets", []) or []:
                            if str(market.get("key") or "").lower() == market_name.lower():
                                found_bookmaker_market = True
                                outcome_count += len(market.get("outcomes", []) or [])
                        if found_bookmaker_market:
                            bm_count += 1
                    if bm_count or outcome_count:
                        row["markets"][market_name] = {
                            "bookmakers": bm_count,
                            "outcomes": outcome_count,
                        }
                        market_totals[market_name] += 1
            except Exception as exc:
                errors.append(f"{sport_key}/{market_name}: {clean_api_error(exc)}")

    return {
        "target_date": target_date,
        "markets": markets,
        "fixtures": list(fixtures.values()),
        "market_totals": market_totals,
        "errors": errors,
    }


def build_marketsfootball_message(args_text=""):
    target_date, _, sport_keys, league_key = parse_scan_args(args_text or "today")
    report = inspect_football_markets(target_date, sport_keys)
    fixtures = report.get("fixtures", [])
    lines = [
        "🧪 <b>THE BLACK BOOK MARKET CHECK</b>",
        "",
        f"Date: <b>{scan_date_label(target_date)}</b>",
        f"League: <b>{league_display_name(league_key)}</b>",
        f"Fixtures found: <b>{len(fixtures)}</b>",
        "",
        "<b>Markets requested</b>",
        ", ".join(report.get("markets", [])),
        "",
        "<b>Market visibility</b>",
    ]
    totals = report.get("market_totals", {})
    for market_name in report.get("markets", []):
        count = totals.get(market_name, 0)
        status = "✅" if count else "❌"
        lines.append(f"{status} <code>{market_name}</code> — {count} fixture(s)")

    lines.append("")
    lines.append("<b>Fixture sample</b>")
    if not fixtures:
        lines.append("No fixtures returned for this date/league.")
    else:
        for row in fixtures[:8]:
            market_bits = []
            for name, info in sorted(row.get("markets", {}).items()):
                market_bits.append(f"{name}({info.get('bookmakers',0)}b/{info.get('outcomes',0)}o)")
            lines.append(
                f"\n<b>{fixture_display(row.get('home'), row.get('away'))}</b>\n"
                f"🕒 {kickoff_text(row.get('kickoff'))}\n"
                f"Markets: {', '.join(market_bits) if market_bits else 'None'}"
            )

    errors = report.get("errors", [])
    if errors:
        lines.append("")
        lines.append("<b>API notes</b>")
        for err in errors[:10]:
            lines.append(f"• {err}")
    return "\n".join(lines)


def build_findspecials_message(args_text=""):
    target_date, _, sport_keys, league_key = parse_scan_args(args_text or "today")
    events, errors = fetch_football_odds(target_date, sport_keys)
    candidates = find_special_candidates_from_events(events)

    # Also inspect market visibility so we can tell the difference between no markets and low scores.
    visibility = inspect_football_markets(target_date, sport_keys)
    special_visibility = {
        k: v for k, v in visibility.get("market_totals", {}).items()
        if k in {m.lower() for m in SPECIAL_MARKET_ATTEMPTS}
    }

    lines = [
        "⭐ <b>THE BLACK BOOK SPECIALS DIAGNOSTIC</b>",
        "",
        f"Date: <b>{scan_date_label(target_date)}</b>",
        f"League: <b>{league_display_name(league_key)}</b>",
        f"Fixtures checked: <b>{len(events or [])}</b>",
        f"Specials threshold: <b>{SPECIALS_MIN_SCORE}/100</b>",
        f"Max posts: <b>{SPECIALS_MAX_POSTS}</b>",
        "",
        "<b>Special markets checked</b>",
    ]
    for market_name in SPECIAL_MARKET_ATTEMPTS:
        count = special_visibility.get(market_name.lower(), 0)
        status = "✅" if count else "❌"
        lines.append(f"{status} <code>{market_name}</code> — {count} fixture(s)")

    lines.append("")
    lines.append(f"Candidates above threshold: <b>{len(candidates)}</b>")

    if candidates:
        lines.append("")
        lines.append("<b>Best candidates</b>")
        for i, c in enumerate(candidates[:5], start=1):
            lines.append(
                f"\n<b>{i}. {c.get('selection')}</b>\n"
                f"{fixture_display(c.get('home_team'), c.get('away_team'))}\n"
                f"{c.get('type')} | {format_odds(c.get('best_price'))} | <b>{c.get('score')}/100</b>\n"
                f"Bookmakers: {c.get('bookmaker_count', 0)} | Market: <code>{c.get('market_key')}</code>"
            )
        lines.append("")
        lines.append("Use <code>/forcespecials today</code> or <code>/forcespecials tomorrow</code> to post qualifying candidates.")
    else:
        lines.append("")
        lines.append("No Special reached the posting threshold.")
        lines.append("This usually means one of three things:")
        lines.append("• The market is not available for these fixtures.")
        lines.append("• Odds are available but the score is below threshold.")
        lines.append("• The bookmaker/outcome coverage is too thin.")

    if errors or visibility.get("errors"):
        lines.append("")
        lines.append("<b>API notes</b>")
        for err in (errors + visibility.get("errors", []))[:10]:
            lines.append(f"• {err}")
    return "\n".join(lines)


def force_specials_post(args_text=""):
    target_date, _, sport_keys, league_key = parse_scan_args(args_text or "today")
    events, errors = fetch_football_odds(target_date, sport_keys)
    result = send_specials_from_scan(events)
    lines = [
        "⭐ <b>SPECIALS FORCE POST</b>",
        "",
        f"Date: <b>{scan_date_label(target_date)}</b>",
        f"League: <b>{league_display_name(league_key)}</b>",
        f"Fixtures checked: <b>{len(events or [])}</b>",
        f"Candidates: <b>{result.get('candidates', 0)}</b>",
        f"Posted: <b>{result.get('posted', 0)}</b>",
    ]
    all_errors = (errors or []) + result.get("errors", [])
    if all_errors:
        lines.append("")
        lines.append("<b>Notes</b>")
        for err in all_errors[:8]:
            lines.append(f"• {err}")
    if result.get("posted", 0) == 0:
        lines.append("")
        lines.append("Nothing posted. Run <code>/findspecials</code> to see why.")
    return "\n".join(lines)


def build_assistant_specials(from_user, target_date=None):
    target_date = target_date or london_today()
    lines = [assistant_prefix(from_user), "⭐ <b>Specials</b>", "━━━━━━━━━━━━━━", ""]
    lines.extend([
        "Specials are alternative markets only:",
        "• 👤 Goalscorers / player props",
        "• 🚩 Corners",
        "• 🟨 Cards",
        "• 🏆 Tournament/outrights later",
        "",
        "They are separate from SVR and only post when the Specials Engine finds something above threshold.",
        "",
        "📍 Check the ⭐ <b>Specials</b> topic for active cards.",
    ])
    return "\n".join(lines)
def parse_stake_command(args_text):
    """Parse /stake commands with flexible word order.

    Supported examples:
    /stake 20 football tomorrow
    /stake football tomorrow 20
    /stake tomorrow football £20
    /stake I have got 60 to spend tomorrow
    /stake 20 acca
    /stake 20 both

    Default is SVR singles only when the member does not specify acca/SVR.
    """
    import re
    raw = str(args_text or "").strip()
    if not raw:
        return None, "football", london_today(), True, False

    text = raw.lower().replace("£", " £ ")
    amount = None
    for pat in [
        r"£\s*(\d+(?:\.\d+)?)",
        r"(\d+(?:\.\d+)?)\s*(?:pound|pounds|quid)",
        r"(?:stake|spend|split|use|budget|bankroll|put|got|have|invest)\s*(?:of\s*)?(\d+(?:\.\d+)?)",
        r"(\d+(?:\.\d+)?)",
    ]:
        m = re.search(pat, text, flags=re.I)
        if m:
            amount = safe_float(m.group(1))
            if amount is not None:
                break

    sport = "football"
    include_svr = False
    include_acca = False

    sport_tokens = {"football", "footy", "soccer", "ball"}
    svr_tokens = {"svr", "single", "singles", "pick", "picks", "selection", "selections"}
    acca_tokens = {"acca", "accas", "accumulator", "accumulators", "dailyacca", "dailyaccas"}
    both_tokens = {"both", "all", "everything", "svracca", "svrandacca"}
    specials_tokens = {"special", "specials"}

    tokens = [t.strip(" ,./") for t in text.split() if t.strip(" ,./")]
    date_tokens = []
    for token in tokens:
        clean = token.replace("_", "").replace("-", "")
        if clean in sport_tokens:
            sport = "football"
        elif clean in svr_tokens:
            include_svr = True
        elif clean in acca_tokens:
            include_acca = True
        elif clean in both_tokens:
            include_svr = True
            include_acca = True
        elif clean in specials_tokens:
            pass
        elif clean in {"today", "tomorrow", "tmr", "tmrw", "todays"} or re.match(r"^\d{1,2}[\.\-/]\d{1,2}([\.\-/]\d{2,4})?$", clean):
            date_tokens.append(clean)

    if not include_svr and not include_acca:
        include_svr = True

    date_text = " ".join(date_tokens).strip() or ("tomorrow" if "tomorrow" in text or "tmr" in text or "tmrw" in text else "today")
    target_date, _ = parse_scan_date(date_text)
    return amount, sport, target_date, include_svr, include_acca

def split_integer_amount(total, weights):
    """Split a stake into whole-pound allocations that add back to total."""
    try:
        total = int(round(float(total)))
    except Exception:
        total = 0
    if total <= 0 or not weights:
        return []
    total_w = sum(max(0, float(w or 0)) for w in weights) or 1
    allocations = [max(1, round(total * max(0, float(w or 0)) / total_w)) for w in weights]
    diff = total - sum(allocations)
    i = 0
    while diff != 0 and allocations:
        idx = i % len(allocations)
        if diff > 0:
            allocations[idx] += 1
            diff -= 1
        elif allocations[idx] > 1:
            allocations[idx] -= 1
            diff += 1
        else:
            # Cannot reduce this leg below £1, try the next one.
            pass
        i += 1
        if i > 200:
            break
    return allocations


def clean_user_label(user_label):
    label = str(user_label or "").strip()
    if not label:
        return ""
    return label if label.startswith("@") else f"@{label}"


def build_svr_stake_rows(picks, stake):
    weights = {"SAFE": 1.0, "VALUE": 0.65, "RISKY": 0.35}
    ranked = sorted(
        picks,
        key=lambda p: (weights.get(str(p.get("category", "")).upper(), 0.5) * max(1, int(p.get("confidence_score", 50) or 50))),
        reverse=True,
    )
    max_picks = int(min(len(ranked), max(1, int(round(float(stake or 0))))))
    used = ranked[:max_picks]
    raw_weights = [weights.get(str(p.get("category", "")).upper(), 0.5) * max(1, int(p.get("confidence_score", 50) or 50)) for p in used]
    allocations = split_integer_amount(stake, raw_weights)
    return list(zip(allocations, used))


def acca_from_picks(picks):
    if len(picks) < 2:
        return None
    ranked = sorted(picks, key=lambda p: int(p.get("confidence_score", 50) or 50), reverse=True)[:3]
    odds = 1.0
    selections = []
    for p in ranked:
        try:
            odds *= float(p.get("odds_decimal", 1) or 1)
        except Exception:
            odds *= 1
        selections.append(str(p.get("selection", "Pick")))
    return {
        "selection": " + ".join(selections),
        "odds_decimal": round(odds, 2),
        "odds_fractional": format_odds(odds),
        "legs": ranked,
    }


def build_stake_message(args_text, user_label=None):
    stake, sport, target_date, include_svr, include_acca = parse_stake_command(args_text)
    if stake is None or stake <= 0:
        return "💰 <b>BLACK BOOK BET BUILDER</b>\n\nUse: <code>/stake 20 football today</code>"
    if sport != "football":
        return "💰 <b>BLACK BOOK BET BUILDER</b>\n\nFootball is available first. Other sports can plug into the same ledger later."

    all_picks = pending_picks_for_date(target_date)
    svr_picks = [p for p in all_picks if str(p.get("category", "")).upper() != "ACCA"]
    acca_picks = [p for p in all_picks if str(p.get("category", "")).upper() == "ACCA"]

    if include_svr and not svr_picks and not include_acca:
        return "💰 <b>BLACK BOOK BET BUILDER</b>\n\nNo official SVR picks are logged for that date yet."
    if include_acca and not acca_picks and not svr_picks:
        return "💰 <b>BLACK BOOK BET BUILDER</b>\n\nNo official Black Book picks are logged for that date yet."

    total_stake = int(round(float(stake)))
    if include_svr and include_acca:
        acca_stake = max(1, int(round(total_stake * 0.20)))
        svr_stake = max(0, total_stake - acca_stake)
    elif include_acca and not include_svr:
        acca_stake = total_stake
        svr_stake = 0
    else:
        svr_stake = total_stake
        acca_stake = 0

    lines = ["💰 <b>BLACK BOOK BET BUILDER</b>", "━━━━━━━━━━━━━━"]
    label = clean_user_label(user_label)
    if label:
        lines.extend([f"👤 For: <b>{label}</b>", ""])
    lines.extend([
        f"Stake Size: <b>{money(total_stake)}</b>",
        f"Date: <b>{scan_date_label(target_date)}</b>",
        f"Plan: <b>{'SVR + Acca' if include_svr and include_acca else 'Acca only' if include_acca else 'SVR only'}</b>",
        f"Official SVR Picks Found: <b>{len(svr_picks)}</b>",
    ])
    if include_acca:
        lines.append(f"Official Accas Found: <b>{len(acca_picks)}</b>")
    lines.append("")

    total_allocated = 0

    if include_svr:
        if svr_picks and svr_stake > 0:
            lines.extend(["🎯 <b>SVR Recommended Spread</b>", ""])
            for amount, p in build_svr_stake_rows(svr_picks, svr_stake):
                total_allocated += int(amount)
                lines.append(f"{money(amount)} — {p.get('selection')}\n<i>{p.get('fixture')} | {p.get('category')} | {p.get('odds_fractional')}</i>")
            lines.append("")
        else:
            lines.extend(["🎯 <b>SVR Recommended Spread</b>", "No official SVR picks are logged for that date yet.", ""])

    if include_acca:
        lines.extend(["🏆 <b>Acca Section</b>"])
        if acca_picks:
            # Use the highest-confidence logged acca if/when daily accas are logged into the ledger.
            best_acca = sorted(acca_picks, key=lambda p: int(p.get("confidence_score", 50) or 50), reverse=True)[0]
            total_allocated += int(acca_stake)
            lines.extend([
                f"{money(acca_stake)} — {best_acca.get('selection')}",
                f"<i>{best_acca.get('fixture')} | ACCA | {best_acca.get('odds_fractional')}</i>",
            ])
        else:
            # Until full daily acca logging is added, build a small acca only when the user requests it.
            acca = acca_from_picks(svr_picks)
            if acca:
                total_allocated += int(acca_stake)
                lines.extend([
                    f"{money(acca_stake)} — Small Acca from SVR picks",
                    acca["selection"],
                    f"Total Odds: <b>{acca['odds_fractional']}</b>",
                    "<i>No separate daily acca is logged yet, so this is built from official SVR picks only.</i>",
                ])
            else:
                lines.append("No acca available for that date yet. Ask for SVR only or wait for Football Accas to be posted.")
        lines.append("")

    lines.extend([
        f"Total Stake: <b>{money(total_allocated or total_stake)}</b>",
        "",
        "<i>Default is SVR only. Add 'acca' or 'svr acca' if you want accas included. Built only from official logged Black Book selections.</i>",
    ])
    return "\n".join(lines)


# Override run_football_scan so official SVR posts are logged to ledger.
def run_football_scan(post_to_topic=True, target_date=None, sport_keys=None, league_key=None):
    setups, errors, scanned_count = scan_football(target_date, sport_keys)
    posts_sent = 0
    send_errors = []
    logged = 0
    if post_to_topic:
        for setup in setups:
            response = send_to_football_topic(setup["message"])
            if response.status_code == 200:
                posts_sent += 1
                message_id = None
                try:
                    message_id = (response.json().get("result") or {}).get("message_id")
                except Exception:
                    pass
                rec = log_official_pick(setup.get("event", {}), setup.get("setup", {}), setup.get("assessment_score", setup.get("score", 0)), source="svr", posted_topic="football_svr", posted_message_id=message_id)
                if rec:
                    logged += 1
                poll_response = send_fixture_challenge_poll(setup, target_date or london_today(), route_name="football_svr", reply_to_message_id=message_id)
                if getattr(poll_response, "status_code", 500) != 200:
                    send_errors.append(getattr(poll_response, "text", "poll send failed"))
            else:
                send_errors.append(response.text)
    summary = (
        "📖 <b>THE BLACK BOOK SCAN</b>\n\n"
        f"📅 Date: <b>{scan_date_label(target_date or london_today())}</b>\n"
        f"🏆 League: <b>{league_display_name(league_key)}</b>\n"
        f"⚽ Fixtures: <b>{scanned_count}</b>\n"
        f"🔥 Setups: <b>{len(setups)}</b>\n"
        f"📤 Posted: <b>{posts_sent}</b>\n"
        f"📒 Logged: <b>{logged}</b>\n"
        f"🗳️ Challenge Polls: <b>{posts_sent if (post_to_topic and setups) else 0}</b>\n"
        f"⚙️ Score: <b>{get_score_threshold()}</b>\n\n"
    )
    if not setups:
        summary += "No qualifying setups found.\n"
    if errors:
        summary += "\n<b>API notes:</b>\n" + "\n".join([f"• {e}" for e in errors[:5]]) + "\n"
    specials_result = {"posted": 0, "candidates": 0, "errors": []}
    if post_to_topic and SPECIALS_ENABLED:
        try:
            special_events, _special_errors = cached_or_refresh_football_odds(target_date, sport_keys)
            specials_result = send_specials_from_scan(special_events)
            if specials_result.get("posted", 0):
                summary += f"⭐ Specials: <b>{specials_result.get('posted', 0)}</b> posted\n"
        except Exception as e:
            send_errors.append("Specials: " + clean_api_error(e))
    if send_errors:
        summary += "\n<b>Telegram send errors:</b>\n" + "\n".join(send_errors[:3]) + "\n"
    return {"setups": setups, "errors": errors, "scanned_count": scanned_count, "posts_sent": posts_sent, "logged": logged, "specials": specials_result, "summary": summary}


# Enhanced scheduler status with ledger count.
def build_scheduler_status_message():
    state = load_scheduler_state()
    sent = state.get("sent", {}) if isinstance(state.get("sent", {}), dict) else {}
    log = state.get("task_log", []) if isinstance(state.get("task_log", []), list) else []
    uk_now, _ = uk_now_and_minutes()
    ledger_count = len(load_ledger_state().get("picks", []))
    today = uk_now.strftime("%Y-%m-%d")
    lines = ["🕒 <b>THE BLACK BOOK SCHEDULER</b>", "", f"Version: <b>{VERSION}</b>", f"UK time: <b>{uk_now.strftime('%d %b %Y %H:%M')}</b>", f"Enabled: <b>{AUTO_SCHEDULER_ENABLED}</b>", f"Ledger count: <b>{ledger_count}</b>", "", "<b>Today’s sent keys</b>"]
    todays = [k for k in sent.keys() if today in k]
    if todays:
        for key in sorted(todays)[-12:]:
            lines.append(f"• <code>{key}</code>")
    else:
        lines.append("No scheduled tasks marked sent today yet.")
    lines.append("")
    lines.append("<b>Recent scheduler log</b>")
    if log:
        for item in log[-8:]:
            lines.append(f"• {item.get('at', '')[:16]} — {item.get('task')} — {item.get('status')}")
    else:
        lines.append("No scheduler log yet.")
    return "\n".join(lines)


# =========================
# v5.0 AI Assistant
# =========================

ASSISTANT_CONTEXT = {}


def assistant_user_label(from_user):
    from_user = from_user or {}
    username = str(from_user.get("username") or "").strip()
    if username:
        return "@" + username
    first = str(from_user.get("first_name") or "").strip()
    if first:
        return first
    return "Member"


def assistant_bot_mentioned(text):
    raw = str(text or "").lower()
    compact = raw.replace("_", "").replace(" ", "")
    aliases = set(globals().get("BOT_USERNAME_ALIASES", set()) or set())
    if globals().get("BOT_USERNAME"):
        aliases.add(str(globals().get("BOT_USERNAME")).lower())
    # Support both the real Telegram username and common typed variants.
    aliases.update({"theblackbookbot", "the_blackbookbot", "blackbookbot"})
    for alias in aliases:
        clean = str(alias or "").strip().lstrip("@").lower()
        if not clean:
            continue
        if "@" + clean in raw:
            return True
        if clean.replace("_", "") in compact:
            return True
    if "black book bot" in raw or "the black book" in raw:
        return True
    return False


def normalise_ai_text(text):
    import re
    t = str(text or "").lower()
    aliases = set(globals().get("BOT_USERNAME_ALIASES", set()) or set())
    if globals().get("BOT_USERNAME"):
        aliases.add(str(globals().get("BOT_USERNAME")).lower())
    aliases.update({"theblackbookbot", "the_blackbookbot", "blackbookbot"})
    for alias in aliases:
        clean = str(alias or "").strip().lstrip("@").lower()
        if clean:
            t = t.replace("@" + clean, " ").replace(clean, " ").replace(clean.replace("_", ""), " ")
    t = t.replace("black book bot", " ").replace("the black book", " ")
    t = t.replace("£", " £ ")
    t = re.sub(r"[^a-z0-9£\.\s]", " ", t)
    t = re.sub(r"\s+", " ", t).strip()
    return t


def assistant_should_respond(text, message):
    if not AI_ASSISTANT_ENABLED:
        return False
    raw = str(text or "")
    if raw.startswith("/"):
        return False
    if assistant_bot_mentioned(raw):
        return True
    if message.get("reply_to_message"):
        replied = message.get("reply_to_message") or {}
        user = replied.get("from") or {}
        if user.get("is_bot"):
            return True
    # In Bet Builder, allow natural stake requests without a mention.
    thread_id = message.get("message_thread_id")
    try:
        if thread_id is not None and int(thread_id) == int(BET_BUILDER_TOPIC_ID):
            t = normalise_ai_text(raw)
            stake_words = {"stake", "spend", "split", "use", "bankroll", "budget", "put", "got", "have", "invest"}
            if any(w in t.split() for w in stake_words) or assistant_extract_money(raw) is not None or "£" in t:
                return True
    except Exception:
        pass
    return False


def assistant_topic_name(thread_id):
    if is_testing_topic(thread_id):
        return "testing"
    try:
        tid = int(thread_id)
    except Exception:
        return "members"
    if tid == MEMBERS_CHAT_TOPIC_ID:
        return "members"
    if tid == FOOTBALL_SVR_TOPIC_ID:
        return "football_svr"
    if tid == FOOTBALL_ACCAS_TOPIC_ID:
        return "football_accas"
    if tid == PERFORMANCE_TOPIC_ID:
        return "performance"
    if tid == BET_BUILDER_TOPIC_ID:
        return "bet_builder"
    try:
        if tid == SPECIALS_TOPIC_ID:
            return "specials"
    except Exception:
        pass
    return "members"


def assistant_extract_money(text):
    import re
    t = str(text or "")
    patterns = [r"£\s*(\d+(?:\.\d+)?)", r"\b(\d+(?:\.\d+)?)\s*(?:pound|pounds|quid)\b", r"\b(?:stake|split|bankroll)\s*(\d+(?:\.\d+)?)\b"]
    for pat in patterns:
        m = re.search(pat, t, flags=re.I)
        if m:
            try:
                return float(m.group(1))
            except Exception:
                pass
    return None


def assistant_detect_date(text):
    t = normalise_ai_text(text)
    if "tomorrow" in t or "tmr" in t or "tmrw" in t:
        return london_tomorrow()
    return london_today()


def phrase_score(text, phrases):
    score = 0
    for phrase, weight in phrases:
        if phrase in text:
            score += weight
    return score


ASSISTANT_INTENTS = {
    "responsible_gambling": [("paycheck", 20), ("wage", 12), ("rent money", 20), ("all in", 12), ("everything i have", 20), ("borrow", 10), ("loan", 10)],
    "bet_builder": [("stake", 12), ("spend", 12), ("split", 12), ("use", 8), ("budget", 10), ("bankroll", 10), ("got", 8), ("have", 7), ("put", 8), ("invest", 8), ("what if i had", 10), ("if i had", 8), ("i have got", 12), ("ive got", 12), ("i ve got", 12), ("staking", 8), ("allocate", 8), ("plan", 5), ("£", 8)],
    "today_summary": [("what s up", 12), ("whats up", 12), ("anything today", 12), ("bets today", 12), ("what do you fancy", 12), ("what s on", 10), ("whats on", 10), ("worth backing", 10), ("worth betting", 10), ("today", 4), ("tonight", 5), ("morning", 5), ("any football", 7), ("got anything", 10), ("what we saying", 9), ("any picks", 10), ("anything decent", 10), ("anything on", 10)],
    "best_bet": [("best bet", 16), ("top pick", 16), ("strongest", 12), ("safest", 12), ("banker", 12), ("cert", 10), ("lock", 10), ("one bet", 12), ("favourite", 10), ("favorite", 10), ("number one", 10), ("most confident", 14), ("highest confidence", 14)],
    "value_pick": [("value", 14), ("best value", 18), ("decent odds", 10), ("worth the odds", 10), ("price", 5)],
    "risky_pick": [("risky", 14), ("longshot", 14), ("long shot", 14), ("outsider", 12), ("underdog", 12), ("spicy", 10), ("hail mary", 12), ("big odds", 12), ("high return", 10)],
    "my_record": [("how am i doing", 22), ("hows my selections", 20), ("how are my selections", 20), ("my selections", 18), ("my record", 18), ("my stats", 18), ("my results", 18), ("my picks", 16), ("am i in profit", 18), ("my roi", 16), ("my streak", 16), ("how am i getting on", 20)],
    "leaderboard": [("leaderboard", 20), ("who s winning", 18), ("whos winning", 18), ("who is winning", 18), ("top ten", 14), ("rankings", 14), ("am i top", 14)],
    "challenge_choice": [("i pick", 18), ("i choose", 18), ("my pick", 16), ("my choice", 16), ("put me", 18), ("i m on", 18), ("im on", 18), ("for me", 12), ("lock me", 16), ("safe for me", 20), ("value for me", 20), ("risky for me", 20), ("no bet", 16)],
    "challenge_menu": [("challenge", 16), ("daily challenge", 20), ("vote", 12), ("community pick", 14), ("what can i pick", 12)],
    "performance": [("record", 12), ("roi", 12), ("win rate", 12), ("streak", 10), ("how are we doing", 14), ("results", 10), ("monthly", 8), ("weekly", 8), ("performance", 10), ("profit", 8)],
    "open_bets": [("open bets", 16), ("pending", 12), ("still running", 10), ("what s open", 10), ("whats open", 10), ("live bets", 10)],
    "acca": [("acca", 14), ("accas", 14), ("accumulator", 12), ("safe acca", 16), ("value acca", 16), ("risky acca", 16), ("does the acca", 12)],
    "specials": [("special", 16), ("specials", 16), ("goalscorer", 14), ("goal scorer", 14), ("player bet", 12), ("player bets", 12), ("shots", 12), ("corners", 12), ("cards", 12), ("hidden gem", 12), ("anything different", 12), ("outside svr", 10)],
    "why_explain": [("why", 12), ("explain", 12), ("reason", 10), ("because", 6), ("breakdown", 12), ("confidence", 10), ("score", 8), ("how likely", 12), ("chance", 8), ("what about", 8), ("why not", 14), ("not posted", 12), ("didn t post", 12), ("didnt post", 12), ("close to qualifying", 14)],
    "greeting": [("morning", 8), ("hello", 8), ("hi ", 6), ("evening", 8), ("thanks", 6), ("cheers", 6), ("nice", 4)],
}


def assistant_detect_intent(text, topic_name=None):
    t = normalise_ai_text(text)
    money_value = assistant_extract_money(text)
    scores = {}
    for intent, phrases in ASSISTANT_INTENTS.items():
        scores[intent] = phrase_score(t, phrases)
    if money_value is not None:
        scores["bet_builder"] = scores.get("bet_builder", 0) + 18
    if topic_name == "performance":
        scores["performance"] = scores.get("performance", 0) + 6
    if topic_name == "bet_builder":
        scores["bet_builder"] = scores.get("bet_builder", 0) + 8
    if challenge_choice_requested(text):
        scores["challenge_choice"] = scores.get("challenge_choice", 0) + 24
    if topic_name == "football_accas":
        scores["acca"] = scores.get("acca", 0) + 8
    if topic_name == "specials":
        scores["specials"] = scores.get("specials", 0) + 8
    if topic_name == "football_svr" and scores.get("why_explain", 0) == 0:
        if any(x in t for x in ["this", "that", "pick", "selection"]):
            scores["why_explain"] = scores.get("why_explain", 0) + 6
    best = max(scores.items(), key=lambda kv: kv[1]) if scores else ("unknown", 0)
    if best[1] <= 0:
        return "unknown", 0, scores
    return best[0], best[1], scores


def assistant_context_key(chat_id, user_id):
    return f"{chat_id}|{user_id}"


def assistant_set_context(chat_id, user_id, data):
    if not chat_id or not user_id:
        return
    ASSISTANT_CONTEXT[assistant_context_key(chat_id, user_id)] = {"updated_at": time.time(), **(data or {})}


def assistant_get_context(chat_id, user_id):
    ctx = ASSISTANT_CONTEXT.get(assistant_context_key(chat_id, user_id), {})
    if not ctx:
        return {}
    if time.time() - float(ctx.get("updated_at", 0) or 0) > 3600:
        return {}
    return ctx


def ledger_picks_for_date(target_date=None, include_all=True):
    target = (target_date or london_today()).isoformat()
    picks = [p for p in load_ledger_state().get("picks", []) if p.get("date") == target]
    if include_all:
        return picks
    return [p for p in picks if p.get("status") == "pending"]


def pick_strength(p):
    cat_weight = {"SAFE": 28, "VALUE": 22, "RISKY": 10, "ACCA": 8}.get(str(p.get("category", "")).upper(), 12)
    return cat_weight + int(p.get("fixture_score", 0) or 0) + int(p.get("confidence_score", 0) or 0)


def best_ledger_pick(target_date=None, category=None):
    picks = ledger_picks_for_date(target_date, include_all=False)
    if category:
        picks = [p for p in picks if str(p.get("category", "")).upper() == category.upper()]
    if not picks:
        return None
    return max(picks, key=pick_strength)


def format_pick_short(p):
    if not p:
        return "No official pick logged."
    return f"{p.get('selection')}\n<i>{p.get('fixture')} | {p.get('category')} | {p.get('odds_fractional')} | {p.get('fixture_score', 0)}/100</i>"


def assistant_prefix(from_user, title="THE BLACK BOOK"):
    user = assistant_user_label(from_user)
    lines = []
    if user:
        lines.append(f"<b>{user}</b>")
        lines.append("")
    lines.extend([
        f"📚 <b>{title}</b>",
        "━━━━━━━━━━━━━━",
    ])
    return "\n".join(lines) + "\n"


def format_pick_premium(p, label="Best Bet"):
    if not p:
        return "No official pick logged."
    emoji = "⭐"
    category = str(p.get("category", "")).upper()
    if category == "SAFE":
        emoji = "🟢"
    elif category == "VALUE":
        emoji = "🟡"
    elif category == "RISKY":
        emoji = "🔴"
    elif category == "ACCA":
        emoji = "🎟️"
    return "\n".join([
        f"{emoji} <b>{label}</b>",
        f"<b>{p.get('selection')}</b>",
        f"<i>{p.get('fixture')}</i>",
        f"{p.get('category')} | {p.get('odds_fractional')} | {p.get('fixture_score', 0)}/100",
    ])


def build_assistant_today_summary(from_user, target_date=None):
    target_date = target_date or london_today()
    picks = ledger_picks_for_date(target_date, include_all=False)
    best = best_ledger_pick(target_date)
    lines = [assistant_prefix(from_user), f"📅 <b>{scan_date_label(target_date)}</b>", ""]
    if not picks:
        lines.extend([
            "🧊 <b>Quiet day so far.</b>",
            "",
            "No official Black Book picks are logged for this date yet.",
            "I'd rather wait than force a bet.",
            "",
            "Check back after the scan or keep an eye on ⚽ <b>Football SVR</b>.",
            "",
            "<i>Find The Edge.</i>",
        ])
        return "\n".join(lines)
    lines.extend([
        f"✅ We've got <b>{len(picks)}</b> official selection{'s' if len(picks) != 1 else ''} logged.",
        "",
    ])
    if best:
        lines.extend([format_pick_premium(best, "Best Bet"), ""])
    lines.extend([
        "📍 Full cards are in ⚽ <b>Football SVR</b>.",
    ])
    if any(str(p.get("category", "")).upper() == "ACCA" for p in picks):
        lines.append("🎟️ Accas are in ⚽ <b>Football Accas</b>.")
    lines.extend(["", "<i>Find The Edge.</i>"])
    return "\n".join(lines)


def build_assistant_best_bet(from_user, target_date=None, category=None):
    target_date = target_date or london_today()
    p = best_ledger_pick(target_date, category=category)
    lines = [assistant_prefix(from_user), f"📅 <b>{scan_date_label(target_date)}</b>", ""]
    if not p:
        if category == "RISKY":
            fallback = best_ledger_pick(target_date)
            lines.extend([
                "🔴 <b>Risky Check</b>",
                "",
                "No RISKY official pick is logged for that date yet.",
                "That normally means no high-odds setup has met Black Book standards.",
            ])
            if fallback:
                lines.extend(["", "I'd lean towards the strongest logged SVR pick instead:", "", format_pick_premium(fallback, "Strongest Logged Pick")])
            lines.extend(["", "📍 Check ⚽ <b>Football SVR</b> once the scan has posted."])
            return "\n".join(lines)
        label = f"{category} " if category else ""
        lines.extend([
            f"No {label}official pick is logged for that date yet.",
            "Check ⚽ <b>Football SVR</b> once the scan has posted.",
        ])
        return "\n".join(lines)
    title = "Best Bet"
    if category == "SAFE":
        title = "Safest Pick"
    elif category == "VALUE":
        title = "Best Value Pick"
    elif category == "RISKY":
        title = "Risky Pick"
    lines.extend([format_pick_premium(p, title), "", "This is based only on official Black Book selections already logged."])
    return "\n".join(lines)


def build_assistant_safe_vs_risky(from_user, target_date=None):
    target_date = target_date or london_today()
    safe = best_ledger_pick(target_date, category="SAFE")
    risky = best_ledger_pick(target_date, category="RISKY")
    best = best_ledger_pick(target_date)
    lines = [assistant_prefix(from_user), f"📅 <b>{scan_date_label(target_date)}</b>", "", "⚖️ <b>Safe vs Risky</b>", ""]
    if not safe and not risky and not best:
        lines.extend([
            "No official SVR picks are logged for that date yet.",
            "I'd wait for the scan before choosing a staking style.",
            "",
            "📍 Check ⚽ <b>Football SVR</b> once selections are posted.",
        ])
        return "\n".join(lines)
    if risky and safe:
        lines.extend([
            "I'd lean <b>Safe first</b> unless you're deliberately chasing a bigger return.",
            "",
            format_pick_premium(safe, "Safer Route"),
            "",
            format_pick_premium(risky, "Riskier Route"),
            "",
            "My view: keep the bigger stake on Safe/Value and keep Risky smaller.",
        ])
    elif risky and not safe:
        lines.extend([
            "There is a Risky pick logged, but no Safe pick for that date.",
            "I'd keep the stake smaller than normal.",
            "",
            format_pick_premium(risky, "Risky Option"),
        ])
    else:
        lines.extend([
            "I'd avoid forcing a Risky play here.",
            "No RISKY official pick is logged, so the better route is the strongest SVR pick already posted.",
            "",
            format_pick_premium(safe or best, "Recommended Route"),
        ])
    lines.extend(["", "📍 Full cards are in ⚽ <b>Football SVR</b>.", "", "<i>Find The Edge.</i>"])
    return "\n".join(lines)


def build_assistant_performance(from_user, mode="record"):
    base = build_openbets_message() if mode == "open" else build_record_message()
    return f"{assistant_user_label(from_user)}\n\n" + base


def build_assistant_pick_explain(from_user, topic_name, target_date=None):
    target_date = target_date or london_today()
    category = None
    if topic_name == "football_accas":
        category = "ACCA"
    p = best_ledger_pick(target_date, category=category) or best_ledger_pick(target_date)
    lines = [assistant_prefix(from_user), "🧠 <b>Quick Explanation</b>", ""]
    if not p:
        lines.extend(["I can't explain a specific pick yet because no official pick is logged for that date.", "Once a selection is posted, I can explain the score, category, odds and confidence."])
        return "\n".join(lines)
    lines.extend([f"<b>{p.get('fixture')}</b>", f"🎯 {p.get('selection')}", f"Category: <b>{p.get('category')}</b>", f"Odds: <b>{p.get('odds_fractional')}</b>", f"Fixture Score: <b>{p.get('fixture_score', 0)}/100</b>", f"Combo Confidence: <b>{p.get('confidence_score', 0)}/100</b>", ""])
    notes = str(p.get("notes") or "").strip()
    if notes:
        lines.append(f"Reason: <i>{notes}</i>")
    else:
        lines.append("Reason: this was the strongest logged profile from the official scan.")
    lines.extend(["", "Full breakdown is in the relevant Black Book topic."])
    return "\n".join(lines)


def build_assistant_acca(from_user, target_date=None):
    target_date = target_date or london_today()
    picks = [p for p in ledger_picks_for_date(target_date, include_all=False) if str(p.get("category", "")).upper() == "ACCA"]
    lines = [assistant_prefix(from_user), "🎟️ <b>Acca Check</b>", "━━━━━━━━━━━━━━", ""]
    if not picks:
        lines.extend(["No official acca is logged for that date yet.", "Check Football Accas once the daily accas are posted."])
    else:
        lines.append(f"There are <b>{len(picks)}</b> acca selections logged.")
        for p in picks[-3:]:
            lines.append("")
            lines.append(format_pick_short(p))
        lines.extend(["", "Accas are higher risk, so keep stakes smaller than singles."])
    return "\n".join(lines)


def build_assistant_responsible(from_user):
    return "\n".join([assistant_prefix(from_user), "I wouldn't recommend staking money you can't comfortably afford to lose.", "", "If you're using today's selections, keep it sensible and use Bet Builder for a smaller balanced split."])


def build_assistant_stake_from_text(from_user, text):
    amount = assistant_extract_money(text)
    target_date = assistant_detect_date(text)
    if amount is None or amount <= 0:
        return f"{assistant_user_label(from_user)}\n\n💰 <b>BLACK BOOK BET BUILDER</b>\n\nTell me the stake size, for example: <code>split £20 today</code>"
    return build_stake_message(f"{amount:g} football {target_date.strftime('%d.%m.%y')}", user_label=assistant_user_label(from_user))


def build_assistant_reply(text, message, from_user):
    thread_id = message.get("message_thread_id")
    topic_name = assistant_topic_name(thread_id)
    target_date = assistant_detect_date(text)
    intent, confidence, scores = assistant_detect_intent(text, topic_name)
    chat_id = (message.get("chat") or {}).get("id")
    user_id = (from_user or {}).get("id")
    ctx = assistant_get_context(chat_id, user_id)
    if intent == "unknown" and str(text or "").strip().lower() in ("why", "why?", "how", "how?", "explain", "explain?"):
        intent = ctx.get("last_intent") or "why_explain"
    debug = f"\n\n<i>AI Debug: {intent} ({confidence}) | topic={topic_name}</i>" if AI_DEBUG_MODE and is_admin_user(user_id) else ""
    if intent == "challenge_choice":
        reply = build_challenge_choice_message(from_user, challenge_choice_requested(text), target_date)
    elif intent == "my_record":
        reply = build_myrecord_message(from_user)
    elif intent == "leaderboard":
        reply = build_leaderboard_message()
    elif intent == "challenge_menu":
        reply = build_challenge_menu_message(target_date)
    elif intent == "safe_vs_risky":
        reply = build_assistant_safe_vs_risky(from_user, target_date)
    elif intent == "responsible_gambling":
        reply = build_assistant_responsible(from_user)
    elif intent == "bet_builder":
        reply = build_assistant_stake_from_text(from_user, text)
    elif intent == "best_bet":
        reply = build_assistant_best_bet(from_user, target_date)
    elif intent == "value_pick":
        reply = build_assistant_best_bet(from_user, target_date, "VALUE")
    elif intent == "risky_pick":
        reply = build_assistant_best_bet(from_user, target_date, "RISKY")
    elif intent == "performance":
        reply = build_assistant_performance(from_user, "record")
    elif intent == "open_bets":
        reply = build_assistant_performance(from_user, "open")
    elif intent == "specials" or topic_name == "specials":
        reply = build_assistant_specials(from_user, target_date)
    elif intent == "acca" or topic_name == "football_accas":
        reply = build_assistant_acca(from_user, target_date)
    elif intent == "why_explain" or topic_name == "football_svr":
        reply = build_assistant_pick_explain(from_user, topic_name, target_date)
    elif intent == "greeting":
        reply = build_assistant_today_summary(from_user, target_date)
    else:
        reply = build_assistant_today_summary(from_user, target_date)
    assistant_set_context(chat_id, user_id, {"last_intent": intent, "topic": topic_name, "target_date": target_date.isoformat()})
    return reply + debug


def handle_ai_assistant_message(chat_id, message, from_user):
    text = str(message.get("text", "") or "").strip()
    if not assistant_should_respond(text, message):
        return None
    reply = build_assistant_reply(text, message, from_user)
    thread_id = message.get("message_thread_id")
    return send_telegram_message(chat_id, reply, thread_id=thread_id)


def send_admin_reply(text):
    return send_to_testing(text)


def telegram_webhook_v41():
    try:
        update = request.get_json(force=True) or {}
        poll_result = handle_challenge_poll_answer(update)
        if poll_result is not None:
            return jsonify(poll_result), 200
        welcome_result = handle_new_members(update)
        if welcome_result is not None:
            return jsonify(welcome_result), 200
        message = update.get("message") or update.get("edited_message")
        if not message:
            return jsonify({"ok": True, "ignored": "no_message"}), 200
        text = str(message.get("text", "")).strip()
        chat = message.get("chat", {})
        chat_id = chat.get("id")
        thread_id = message.get("message_thread_id")
        from_user = message.get("from", {}) or {}
        from_user_id = from_user.get("id")
        if not chat_id:
            return jsonify({"ok": True, "ignored": "no_chat_id"}), 200
        if handle_chat_management(chat_id, message, from_user):
            return jsonify({"ok": True, "moderated": True}), 200
        if not text.startswith("/"):
            ai_response = handle_ai_assistant_message(chat_id, message, from_user)
            if ai_response is not None:
                return jsonify({"ok": ai_response.status_code == 200, "assistant": True, "telegram_status": ai_response.status_code}), 200
            return jsonify({"ok": True, "ignored": "not_a_command"}), 200
        lower_text = text.lower()
        command = text.split()[0]
        args_text = text[len(command):].strip()
        admin_prefixes = ("/helpadmin", "/score", "/settings", "/chatid", "/versionupdate", "/storage", "/cache", "/apiusage", "/schedulerstatus", "/ledgerstatus", "/clearcache", "/clearscheduler", "/clearledger", "/rebuildledger", "/forcepreview", "/forceaccas", "/forcesettle", "/forcespecials", "/specials", "/reloadfixtures", "/settle", "/resultcheck", "/marketsfootball", "/discovermarkets", "/findspecials", "/testmorning", "/testpreview", "/testaccas", "/testspecials", "/testfinalcall", "/testbetsclosed", "/testmatchday", "/testwelcome", "/routes", "/alerts", "/alertstatus", "/fixturestore", "/tomorrowpreview", "/matchdayupdate", "/morning", "/welcome")
        if lower_text.startswith(admin_prefixes) and not is_admin_user(from_user_id):
            return jsonify({"ok": True, "ignored": "admin_only"}), 200
        tg_response = None
        if lower_text.startswith("/helpadmin"):
            tg_response = send_admin_reply(build_helpadmin_message())
        elif lower_text.startswith("/start") or lower_text.startswith("/help"):
            tg_response = send_telegram_message(chat_id, build_help_message(), thread_id=thread_id)
        elif lower_text.startswith("/versionupdate"):
            result = send_version_update_once(force=True)
            tg_response = send_admin_reply("📢 Version update posted in Testing Channel.")
        elif lower_text.startswith("/version"):
            tg_response = send_telegram_message(chat_id, "📚 <b>THE BLACK BOOK</b>\n\n" + f"Version: <b>{VERSION}</b>\n\n" + "✅ <b>Latest Changes</b>\n" + latest_changes_text(), thread_id=thread_id)
        elif lower_text.startswith("/record") or lower_text.startswith("/stats"):
            tg_response = send_to_performance_topic(build_record_message())
        elif lower_text.startswith("/openbets"):
            tg_response = send_to_performance_topic(build_openbets_message())
        elif lower_text.startswith("/history"):
            tg_response = send_to_performance_topic(build_history_message())
        elif lower_text.startswith("/results"):
            target_date, _ = parse_scan_date(args_text)
            tg_response = send_to_performance_topic(build_results_message(target_date))
        elif lower_text.startswith("/monthly"):
            tg_response = send_to_performance_topic(build_monthly_message())
        elif lower_text.startswith("/weekly"):
            tg_response = send_to_performance_topic(build_weekly_message())
        elif lower_text.startswith("/stake"):
            tg_response = send_to_bet_builder_topic(build_stake_message(args_text, user_label=assistant_user_label(from_user)))
        elif lower_text.startswith("/challenge"):
            cat = normalise_challenge_category(args_text)
            if cat:
                tg_response = send_to_members_chat(build_challenge_choice_message(from_user, cat, london_today()))
            else:
                send_to_members_chat(build_challenge_menu_message(london_today()))
                tg_response = send_daily_challenge_poll(london_today(), route_name="football_svr")
        elif lower_text.startswith("/myrecord") or lower_text.startswith("/mychallenge"):
            tg_response = send_to_performance_topic(build_myrecord_message(from_user))
        elif lower_text.startswith("/leaderboard"):
            tg_response = send_to_performance_topic(build_leaderboard_message())
        elif lower_text.startswith("/testwelcome") or lower_text.startswith("/welcome"):
            tg_response = send_admin_reply(build_member_welcome_message("test member"))
        elif lower_text.startswith("/testmorning") or lower_text.startswith("/morning"):
            tg_response = send_admin_reply(build_morning_message())
        elif lower_text.startswith("/testpreview"):
            tg_response = send_admin_reply(build_test_preview_card())
        elif lower_text.startswith("/forcepreview") or lower_text.startswith("/tomorrowpreview"):
            result = run_tomorrow_preview_stable(); tg_response = send_admin_reply(f"🌙 Tomorrow preview sent. Saved fixtures: {result.get('saved', 0)}")
        elif lower_text.startswith("/testmatchday"):
            tg_response = send_admin_reply(build_test_matchday_card())
        elif lower_text.startswith("/matchdayupdate"):
            result = run_matchday_update_stable(); tg_response = send_admin_reply(f"🕛 Match day update sent. Saved fixtures: {result.get('saved', 0)}")
        elif lower_text.startswith("/testaccas") or lower_text.startswith("/forceaccas"):
            target_date, _, sport_keys, league_key = parse_scan_args(args_text or "tomorrow")
            reply = build_daily_acca_message(target_date=target_date, sport_keys=sport_keys, league_key=league_key)
            send_to_football_accas_topic(reply)
            tg_response = send_admin_reply("🎟 Test accas posted to Football Accas.")
        elif lower_text.startswith("/marketsfootball") or lower_text.startswith("/marketcheck") or lower_text.startswith("/discovermarkets"):
            tg_response = send_admin_reply(build_marketsfootball_message(args_text or "today"))
        elif lower_text.startswith("/findspecials") or lower_text.startswith("/specialscheck"):
            tg_response = send_admin_reply(build_findspecials_message(args_text or "today"))
        elif lower_text.startswith("/forcespecials") or lower_text.startswith("/postspecials") or lower_text.startswith("/specials"):
            tg_response = send_admin_reply(force_specials_post(args_text or "today"))
        elif lower_text.startswith("/testspecials") or lower_text.startswith("/specialstest"):
            tg_response = send_admin_reply(build_specials_test_message() + "\n\n<i>Testing only. Use /forcespecials tomorrow to post real qualifying Specials into ⭐ Specials.</i>")
        elif lower_text.startswith("/testfinalcall"):
            tg_response = send_admin_reply(build_test_final_call_card())
        elif lower_text.startswith("/testbetsclosed"):
            tg_response = send_admin_reply(build_test_bets_closed_card())
        elif lower_text.startswith("/alerts") or lower_text.startswith("/alertstatus"):
            result = run_stored_fixture_alerts(); tg_response = send_admin_reply(f"🚨 Alerts checked. Final Call: {result.get('final_call_sent', 0)} | Bets Closed: {result.get('bets_closed_sent', 0)} | Checked: {result.get('checked', 0)}")
        elif lower_text.startswith("/apiusage"):
            tg_response = send_admin_reply(build_apiusage_message())
        elif lower_text.startswith("/schedulerstatus") or lower_text.startswith("/storage"):
            tg_response = send_admin_reply(build_scheduler_status_message())
        elif lower_text.startswith("/ledgerstatus"):
            tg_response = send_admin_reply(build_ledger_status_message())
        elif lower_text.startswith("/resultcheck"):
            tg_response = send_admin_reply(build_result_checking_message())
        elif lower_text.startswith("/settle"):
            parts = args_text.split(maxsplit=2)
            if len(parts) < 2:
                tg_response = send_admin_reply(build_settle_help_message())
            else:
                ok, msg = settle_pick_by_id(parts[0], parts[1], parts[2] if len(parts) > 2 else "")
                tg_response = send_admin_reply(("✅ " if ok else "⚠️ ") + msg)
        elif lower_text.startswith("/cache"):
            tg_response = send_admin_reply(build_cache_status_message())
        elif lower_text.startswith("/settings"):
            tg_response = send_admin_reply(build_settings_message())
        elif lower_text.startswith("/score"):
            tg_response = send_admin_reply(build_score_message(args_text))
        elif lower_text.startswith("/chatid"):
            tg_response = send_admin_reply(build_chatid_message(chat_id, thread_id))
        elif lower_text.startswith("/routes"):
            routes = topic_routes()
            tg_response = send_admin_reply("🧭 <b>THE BLACK BOOK ROUTES</b>\n\n" + "\n".join([f"{k}: <b>{v}</b>" for k, v in routes.items()]))
        elif lower_text.startswith("/clearcache"):
            save_cache_state({"football": {}}); tg_response = send_admin_reply("🧊 Cache cleared.")
        elif lower_text.startswith("/clearscheduler"):
            save_scheduler_state({}); tg_response = send_admin_reply("🕒 Scheduler state cleared.")
        elif lower_text.startswith("/clearledger"):
            save_ledger_state({"picks": [], "sequence": {}}); tg_response = send_admin_reply("📒 Ledger cleared.")
        elif lower_text.startswith("/rebuildledger"):
            tg_response = send_admin_reply("📒 Rebuild ledger is reserved for settlement/backfill v4.1.2. Current ledger is safe.")
        elif lower_text.startswith("/dailyaccatomorrow") or lower_text.startswith("/accatomorrow"):
            target_date, _, sport_keys, league_key = parse_scan_args("tomorrow")
            reply = build_daily_acca_message(target_date=target_date, sport_keys=sport_keys, league_key=league_key)
            send_to_football_accas_topic(reply)
            tg_response = send_to_members_chat(build_member_acca_summary(target_date))
        elif lower_text.startswith("/dailyacca") or lower_text.startswith("/acca"):
            target_date, _, sport_keys, league_key = parse_scan_args(args_text)
            reply = build_daily_acca_message(target_date=target_date, sport_keys=sport_keys, league_key=league_key)
            send_to_football_accas_topic(reply)
            tg_response = send_to_members_chat(build_member_acca_summary(target_date))
        elif lower_text.startswith("/previewtomorrow"):
            target_date, _, sport_keys, league_key = parse_scan_args("tomorrow")
            tg_response = send_telegram_message(chat_id, build_previewfootball_message(limit=8, target_date=target_date, sport_keys=sport_keys, league_key=league_key), thread_id=thread_id)
        elif lower_text.startswith("/previewfootball") or lower_text.startswith("/preview"):
            target_date, _, sport_keys, league_key = parse_scan_args(args_text)
            tg_response = send_telegram_message(chat_id, build_previewfootball_message(limit=8, target_date=target_date, sport_keys=sport_keys, league_key=league_key), thread_id=thread_id)
        elif lower_text.startswith("/showallfootball") or lower_text.startswith("/showfootball"):
            target_date, _, sport_keys, league_key = parse_scan_args(args_text)
            tg_response = send_telegram_message(chat_id, build_showallfootball_message(limit=10, target_date=target_date, sport_keys=sport_keys, league_key=league_key), thread_id=thread_id)
        elif lower_text.startswith("/scantomorrow"):
            target_date, _, sport_keys, league_key = parse_scan_args("tomorrow")
            result = run_football_scan(post_to_topic=True, target_date=target_date, sport_keys=sport_keys, league_key=league_key)
            tg_response = send_to_members_chat(build_member_scan_summary(result, target_date, league_key))
        elif lower_text.startswith("/scanfootball") or lower_text.startswith("/scan"):
            target_date, _, sport_keys, league_key = parse_scan_args(args_text)
            result = run_football_scan(post_to_topic=True, target_date=target_date, sport_keys=sport_keys, league_key=league_key)
            tg_response = send_to_members_chat(build_member_scan_summary(result, target_date, league_key))
        elif lower_text.startswith("/marketsfootball") or lower_text.startswith("/footballmarkets"):
            tg_response = send_telegram_message(chat_id, build_marketsfootball_message(), thread_id=thread_id)
        elif lower_text.startswith("/leagues"):
            tg_response = send_telegram_message(chat_id, build_leagues_message(), thread_id=thread_id)
        elif lower_text.startswith("/sports"):
            tg_response = send_telegram_message(chat_id, build_sports_message(), thread_id=thread_id)
        elif lower_text.startswith("/top"):
            tg_response = send_telegram_message(chat_id, build_top_message(), thread_id=thread_id)
        elif lower_text.startswith("/risky"):
            tg_response = send_telegram_message(chat_id, build_risky_message(), thread_id=thread_id)
        else:
            return jsonify({"ok": True, "ignored": "unknown_command"}), 200
        return jsonify({"ok": tg_response.status_code == 200, "telegram_status": tg_response.status_code}), 200
    except Exception as e:
        try:
            send_to_testing("⚠️ <b>The Black Book</b>\n\nCommand error: " + str(e)[:300])
        except Exception:
            pass
        return jsonify({"ok": False, "error": str(e)}), 500




# ============================================================
# v5.3.0 Odds API event-market integration override
# Official flow:
# 1) /sports/{sport}/events
# 2) /sports/{sport}/events/{eventId}/markets
# 3) /sports/{sport}/events/{eventId}/odds with supported markets only
# ============================================================

EVENT_MARKET_REGIONS = os.environ.get("EVENT_MARKET_REGIONS", os.environ.get("SPECIALS_REGIONS", "us,uk")).strip() or ODDS_REGION
EVENT_MARKET_CACHE_FILE = os.environ.get("EVENT_MARKET_CACHE_FILE", str(DATA_DIR / "event_markets_cache.json")) if "DATA_DIR" in globals() else os.environ.get("EVENT_MARKET_CACHE_FILE", "/tmp/the_black_book/event_markets_cache.json")
EVENT_MARKET_CACHE_HOURS = float(os.environ.get("EVENT_MARKET_CACHE_HOURS", "2") or 2)
EVENT_ODDS_CHUNK_SIZE = int(os.environ.get("EVENT_ODDS_CHUNK_SIZE", "8") or 8)

SVR_MARKET_KEYS = {
    "h2h", "h2h_lay", "spreads", "alternate_spreads", "totals", "alternate_totals", "btts",
    "draw_no_bet", "double_chance", "team_totals", "alternate_team_totals", "outrights"
}

SPECIAL_MARKET_KEY_HINTS = (
    "player", "scorer", "goal_scorer", "goalscorer", "anytime", "first_goal", "last_goal",
    "shots", "shot", "sot", "assist", "assists", "corner", "corners", "card", "cards",
    "booking", "bookings", "foul", "fouls"
)


def _read_json_file_safe(path, default):
    try:
        p = Path(path)
        if not p.exists():
            return default
        return json.loads(p.read_text())
    except Exception:
        return default


def _write_json_file_safe(path, data):
    try:
        p = Path(path)
        p.parent.mkdir(parents=True, exist_ok=True)
        p.write_text(json.dumps(data, indent=2, default=str))
        return True
    except Exception:
        return False


def _chunks(items, size):
    items = list(items or [])
    size = max(1, int(size or 1))
    for i in range(0, len(items), size):
        yield items[i:i + size]


def _date_bounds_utc(target_date):
    if target_date is None:
        target_date = london_today()
    start = datetime(target_date.year, target_date.month, target_date.day, tzinfo=timezone.utc)
    end = start + timedelta(days=1)
    return start.isoformat().replace("+00:00", "Z"), end.isoformat().replace("+00:00", "Z")


def get_events_for_date_event_api(target_date=None, sport_keys=None):
    """Fetch fixtures using the official /events endpoint. This endpoint has no odds and does not count against quota."""
    target_date = target_date or london_today()
    sport_keys = sport_keys or FOOTBALL_SPORT_KEYS
    start_iso, end_iso = _date_bounds_utc(target_date)
    events = []
    errors = []
    seen = set()
    for sport_key in sport_keys:
        try:
            data = odds_api_get(
                f"/sports/{sport_key}/events",
                params={
                    "dateFormat": "iso",
                    "commenceTimeFrom": start_iso,
                    "commenceTimeTo": end_iso,
                },
            ) or []
            for event in data:
                if not event_is_on_date(event, target_date):
                    continue
                event_id = event.get("id") or f"{sport_key}|{event.get('home_team')}|{event.get('away_team')}|{event.get('commence_time')}"
                key = (sport_key, event_id)
                if key in seen:
                    continue
                seen.add(key)
                event["sport_key_used"] = sport_key
                event["sport_key"] = event.get("sport_key") or sport_key
                events.append(event)
        except Exception as exc:
            errors.append(f"{sport_key}/events: {clean_api_error(exc)}")
    events.sort(key=lambda e: str(e.get("commence_time") or ""))
    return events, errors


def extract_market_keys_from_market_response(market_response):
    keys = set()
    bookmaker_counts = {}
    for bookmaker in (market_response or {}).get("bookmakers", []) or []:
        for market in bookmaker.get("markets", []) or []:
            key = str(market.get("key") or "").strip().lower()
            if not key:
                continue
            keys.add(key)
            bookmaker_counts[key] = bookmaker_counts.get(key, 0) + 1
    return sorted(keys), bookmaker_counts


def get_event_markets_event_api(sport_key, event_id, regions=None, use_cache=True):
    """Discover market keys for one event using the official event markets endpoint."""
    regions = (regions or EVENT_MARKET_REGIONS or ODDS_REGION).strip()
    cache = _read_json_file_safe(EVENT_MARKET_CACHE_FILE, {})
    cache_key = f"{sport_key}|{event_id}|{regions}"
    if use_cache and cache_key in cache:
        try:
            saved_at = datetime.fromisoformat(str(cache[cache_key].get("saved_at")).replace("Z", "+00:00"))
            if saved_at.tzinfo is None:
                saved_at = saved_at.replace(tzinfo=timezone.utc)
            age_hours = (now_utc() - saved_at.astimezone(timezone.utc)).total_seconds() / 3600
            if age_hours <= EVENT_MARKET_CACHE_HOURS:
                return cache[cache_key].get("markets", []), cache[cache_key].get("bookmaker_counts", {}), cache[cache_key].get("raw", {}), []
        except Exception:
            pass
    try:
        raw = odds_api_get(
            f"/sports/{sport_key}/events/{event_id}/markets",
            params={"regions": regions, "dateFormat": "iso"},
        ) or {}
        markets, counts = extract_market_keys_from_market_response(raw)
        cache[cache_key] = {
            "saved_at": now_utc().isoformat(),
            "sport_key": sport_key,
            "event_id": event_id,
            "regions": regions,
            "markets": markets,
            "bookmaker_counts": counts,
            "raw": raw,
        }
        _write_json_file_safe(EVENT_MARKET_CACHE_FILE, cache)
        return markets, counts, raw, []
    except Exception as exc:
        return [], {}, {}, [f"{sport_key}/{event_id}/markets: {clean_api_error(exc)}"]


def is_special_market_key(market_key):
    key = str(market_key or "").lower()
    if not key or key in SVR_MARKET_KEYS:
        return False
    return any(hint in key for hint in SPECIAL_MARKET_KEY_HINTS)


def is_svr_market_key(market_key):
    return str(market_key or "").lower() in SVR_MARKET_KEYS


def fetch_event_odds_event_api(sport_key, event_id, market_keys, regions=None):
    regions = (regions or EVENT_MARKET_REGIONS or ODDS_REGION).strip()
    market_keys = [str(m).strip().lower() for m in (market_keys or []) if str(m).strip()]
    if not market_keys:
        return None, []
    merged = None
    errors = []
    for batch in _chunks(market_keys, EVENT_ODDS_CHUNK_SIZE):
        try:
            data = odds_api_get(
                f"/sports/{sport_key}/events/{event_id}/odds",
                params={
                    "regions": regions,
                    "markets": ",".join(batch),
                    "oddsFormat": "decimal",
                    "dateFormat": "iso",
                },
            )
            if not data:
                continue
            if merged is None:
                merged = data
            else:
                merged.setdefault("bookmakers", [])
                merged["bookmakers"].extend(data.get("bookmakers", []) or [])
        except Exception as exc:
            errors.append(f"{sport_key}/{event_id}/odds({','.join(batch)}): {clean_api_error(exc)}")
    return merged, errors


def candidate_selection_text_from_outcome(market_key, outcome):
    key = str(market_key or "").lower()
    name = str(outcome.get("name") or "").strip()
    desc = str(outcome.get("description") or "").strip()
    point = outcome.get("point")
    # Player-prop responses often use name=Over/Under and description=player.
    if desc and name.lower() in ("over", "under"):
        if point is not None:
            return f"{desc} {name} {point}"
        return f"{desc} {name}"
    if desc and desc.lower() not in name.lower():
        if point is not None:
            return f"{desc} — {name} {point}"
        return f"{desc} — {name}"
    if point is not None and name.lower() in ("over", "under"):
        return f"{name} {point}"
    return name or desc or key


def find_special_candidates_from_event_odds(events, max_candidates=None):
    """Discover event markets first, then fetch only supported special markets and score them."""
    max_candidates = max_candidates or SPECIALS_MAX_POSTS
    candidates = []
    errors = []
    diagnostics = []
    for base_event in events or []:
        sport_key = base_event.get("sport_key_used") or base_event.get("sport_key") or ""
        event_id = base_event.get("id")
        if not sport_key or not event_id:
            continue
        home = base_event.get("home_team", "Home")
        away = base_event.get("away_team", "Away")
        markets, market_counts, _raw, market_errors = get_event_markets_event_api(sport_key, event_id)
        errors.extend(market_errors)
        special_markets = [m for m in markets if is_special_market_key(m)]
        svr_markets = [m for m in markets if is_svr_market_key(m)]
        diagnostics.append({
            "event": base_event,
            "sport_key": sport_key,
            "event_id": event_id,
            "markets": markets,
            "special_markets": special_markets,
            "svr_markets": svr_markets,
            "market_counts": market_counts,
        })
        if not special_markets:
            continue
        event_odds, odds_errors = fetch_event_odds_event_api(sport_key, event_id, special_markets)
        errors.extend(odds_errors)
        if not event_odds:
            continue
        fixture = f"{home} vs {away}"
        by_key = {}
        for bookmaker in event_odds.get("bookmakers", []) or []:
            book_title = bookmaker.get("title", bookmaker.get("key", "Bookmaker"))
            for market in bookmaker.get("markets", []) or []:
                market_key = str(market.get("key") or "").lower()
                if market_key not in special_markets:
                    continue
                for outcome in market.get("outcomes", []) or []:
                    price = safe_float(outcome.get("price"))
                    if price is None or price <= 1:
                        continue
                    selection = candidate_selection_text_from_outcome(market_key, outcome)
                    if not selection:
                        continue
                    selection_key = (event_id, market_key, selection)
                    rec = by_key.setdefault(selection_key, {
                        "event": base_event,
                        "event_id": event_id,
                        "fixture": fixture,
                        "home_team": home,
                        "away_team": away,
                        "kickoff_time": base_event.get("commence_time"),
                        "sport_key": sport_key,
                        "market_key": market_key,
                        "selection": selection,
                        "best_price": price,
                        "bookmakers": set(),
                        "best_bookmaker": book_title,
                    })
                    rec["bookmakers"].add(book_title)
                    if price > rec.get("best_price", 0):
                        rec["best_price"] = price
                        rec["best_bookmaker"] = book_title
        for rec in by_key.values():
            bookmaker_count = len(rec.get("bookmakers", []))
            score, reasons = score_special_candidate(rec.get("best_price"), bookmaker_count, rec.get("market_key"), rec.get("selection"))
            rec["score"] = score
            rec["reasons"] = reasons
            rec["bookmaker_count"] = bookmaker_count
            rec["type"] = special_type_for_market(rec.get("market_key"), rec.get("selection"))
            candidates.append(rec)
    candidates.sort(key=lambda r: (int(r.get("score", 0)), int(r.get("bookmaker_count", 0)), float(r.get("best_price", 0))), reverse=True)
    return candidates[:max_candidates], diagnostics, errors


def inspect_football_markets(target_date=None, sport_keys=None):
    """v5.3 override: inspect via official Events -> Event Markets flow."""
    target_date = target_date or london_today()
    sport_keys = sport_keys or FOOTBALL_SPORT_KEYS
    events, event_errors = get_events_for_date_event_api(target_date, sport_keys)
    fixtures = []
    market_totals = {}
    errors = list(event_errors or [])
    for event in events:
        sport_key = event.get("sport_key_used") or event.get("sport_key")
        event_id = event.get("id")
        markets, counts, _raw, market_errors = get_event_markets_event_api(sport_key, event_id)
        errors.extend(market_errors)
        for m in markets:
            market_totals[m] = market_totals.get(m, 0) + 1
        fixtures.append({
            "event_id": event_id,
            "home": event.get("home_team", "Home"),
            "away": event.get("away_team", "Away"),
            "kickoff": event.get("commence_time"),
            "sport_key": sport_key,
            "markets": {m: {"bookmakers": int(counts.get(m, 0)), "outcomes": 0} for m in markets},
            "svr_markets": [m for m in markets if is_svr_market_key(m)],
            "special_markets": [m for m in markets if is_special_market_key(m)],
        })
    all_markets = sorted(market_totals.keys())
    return {
        "target_date": target_date,
        "markets": all_markets,
        "fixtures": fixtures,
        "market_totals": market_totals,
        "errors": errors,
        "event_flow": True,
        "regions": EVENT_MARKET_REGIONS,
    }


def build_marketsfootball_message(args_text=""):
    target_date, _, sport_keys, league_key = parse_scan_args(args_text or "today")
    report = inspect_football_markets(target_date, sport_keys)
    fixtures = report.get("fixtures", [])
    lines = [
        "🔍 <b>THE BLACK BOOK EVENT MARKET DISCOVERY</b>",
        "",
        f"Date: <b>{scan_date_label(target_date)}</b>",
        f"League: <b>{league_display_name(league_key)}</b>",
        f"Regions: <code>{report.get('regions', EVENT_MARKET_REGIONS)}</code>",
        f"Events found: <b>{len(fixtures)}</b>",
        "",
        "<i>Using official Odds API flow: events → event markets → event odds.</i>",
        "",
        "<b>Markets discovered across events</b>",
    ]
    totals = report.get("market_totals", {})
    if not totals:
        lines.append("No event markets discovered for this date/league.")
    else:
        for market_name, count in sorted(totals.items(), key=lambda item: (-item[1], item[0]))[:40]:
            tag = "⭐" if is_special_market_key(market_name) else ("⚽" if is_svr_market_key(market_name) else "•")
            lines.append(f"{tag} <code>{market_name}</code> — {count} event(s)")
    lines.append("")
    lines.append("<b>Fixture sample</b>")
    if not fixtures:
        lines.append("No fixtures returned by the /events endpoint.")
    else:
        for row in fixtures[:8]:
            special_bits = row.get("special_markets", [])[:8]
            svr_bits = row.get("svr_markets", [])[:8]
            all_count = len(row.get("markets", {}))
            lines.append(
                f"\n<b>{fixture_display(row.get('home'), row.get('away'))}</b>\n"
                f"🕒 {kickoff_text(row.get('kickoff'))}\n"
                f"🆔 <code>{row.get('event_id')}</code>\n"
                f"Markets: <b>{all_count}</b>\n"
                f"⚽ SVR: {', '.join(svr_bits) if svr_bits else 'None'}\n"
                f"⭐ Specials: {', '.join(special_bits) if special_bits else 'None seen yet'}"
            )
    errors = report.get("errors", [])
    if errors:
        lines.append("")
        lines.append("<b>API notes</b>")
        for err in errors[:12]:
            lines.append(f"• {err}")
    return "\n".join(lines)


def build_findspecials_message(args_text=""):
    target_date, _, sport_keys, league_key = parse_scan_args(args_text or "today")
    events, event_errors = get_events_for_date_event_api(target_date, sport_keys)
    candidates, diagnostics, errors = find_special_candidates_from_event_odds(events, max_candidates=10)
    above = [c for c in candidates if int(c.get("score", 0)) >= SPECIALS_MIN_SCORE]
    discovered_specials = sorted({m for d in diagnostics for m in d.get("special_markets", [])})
    discovered_svr = sorted({m for d in diagnostics for m in d.get("svr_markets", [])})
    total_markets = sorted({m for d in diagnostics for m in d.get("markets", [])})
    lines = [
        "⭐ <b>THE BLACK BOOK SPECIALS DIAGNOSTIC</b>",
        "",
        f"Date: <b>{scan_date_label(target_date)}</b>",
        f"League: <b>{league_display_name(league_key)}</b>",
        f"Regions: <code>{EVENT_MARKET_REGIONS}</code>",
        f"Events checked: <b>{len(events or [])}</b>",
        f"Specials threshold: <b>{SPECIALS_MIN_SCORE}/100</b>",
        "",
        "<b>Automatic flow</b>",
        "1️⃣ Events loaded",
        "2️⃣ Event markets discovered",
        "3️⃣ Supported Special markets fetched",
        "4️⃣ Candidates scored",
        "",
        f"Markets discovered: <b>{len(total_markets)}</b>",
        f"⚽ SVR-capable: {', '.join(discovered_svr[:12]) if discovered_svr else 'None'}",
        f"⭐ Specials-capable: {', '.join(discovered_specials[:12]) if discovered_specials else 'None seen yet'}",
        "",
        f"Candidates found: <b>{len(candidates)}</b>",
        f"Candidates above threshold: <b>{len(above)}</b>",
    ]
    if diagnostics:
        lines.append("")
        lines.append("<b>Event coverage</b>")
        for d in diagnostics[:6]:
            event = d.get("event", {})
            lines.append(
                f"\n<b>{fixture_display(event.get('home_team'), event.get('away_team'))}</b>\n"
                f"🕒 {kickoff_text(event.get('commence_time'))}\n"
                f"Markets: <b>{len(d.get('markets', []))}</b> | Specials: <b>{len(d.get('special_markets', []))}</b>"
            )
    if candidates:
        lines.append("")
        lines.append("<b>Best candidates</b>")
        for i, c in enumerate(candidates[:5], start=1):
            status = "✅ qualifies" if int(c.get("score", 0)) >= SPECIALS_MIN_SCORE else "below threshold"
            lines.append(
                f"\n<b>{i}. {c.get('selection')}</b>\n"
                f"{fixture_display(c.get('home_team'), c.get('away_team'))}\n"
                f"{c.get('type')} | {format_odds(c.get('best_price'))} | <b>{c.get('score')}/100</b> — {status}\n"
                f"Bookmakers: {c.get('bookmaker_count', 0)} | Market: <code>{c.get('market_key')}</code>"
            )
        lines.append("")
        lines.append("Use <code>/forcespecials today</code> or <code>/forcespecials tomorrow</code> to post qualifying candidates.")
    else:
        lines.append("")
        lines.append("No Special candidates were found from the event-specific markets.")
        lines.append("If Specials-capable is empty, the API has not exposed alternative markets for these fixtures/regions yet.")
    all_errors = (event_errors or []) + (errors or [])
    if all_errors:
        lines.append("")
        lines.append("<b>API notes</b>")
        for err in all_errors[:12]:
            lines.append(f"• {err}")
    return "\n".join(lines)


def send_specials_from_scan(events):
    """v5.3 override: post Specials using event-specific discovered markets."""
    if not SPECIALS_ENABLED:
        return {"posted": 0, "candidates": 0, "errors": []}
    candidates, _diagnostics, errors = find_special_candidates_from_event_odds(events, max_candidates=max(1, SPECIALS_MAX_POSTS * 3))
    qualifying = [c for c in candidates if int(c.get("score", 0)) >= SPECIALS_MIN_SCORE]
    posted = 0
    send_errors = []
    for candidate in qualifying[:max(1, SPECIALS_MAX_POSTS)]:
        response = send_to_specials_topic(build_special_card(candidate))
        if getattr(response, "status_code", 500) == 200:
            posted += 1
        else:
            send_errors.append(getattr(response, "text", "special send failed"))
    return {"posted": posted, "candidates": len(qualifying), "errors": (errors or []) + send_errors}


def force_specials_post(args_text=""):
    target_date, _, sport_keys, league_key = parse_scan_args(args_text or "today")
    events, event_errors = get_events_for_date_event_api(target_date, sport_keys)
    result = send_specials_from_scan(events)
    lines = [
        "⭐ <b>SPECIALS FORCE POST</b>",
        "",
        f"Date: <b>{scan_date_label(target_date)}</b>",
        f"League: <b>{league_display_name(league_key)}</b>",
        f"Events checked: <b>{len(events or [])}</b>",
        f"Qualifying candidates: <b>{result.get('candidates', 0)}</b>",
        f"Posted: <b>{result.get('posted', 0)}</b>",
        "",
        "<i>Uses event-specific market discovery before posting.</i>",
    ]
    all_errors = (event_errors or []) + result.get("errors", [])
    if all_errors:
        lines.append("")
        lines.append("<b>Notes</b>")
        for err in all_errors[:10]:
            lines.append(f"• {err}")
    if result.get("posted", 0) == 0:
        lines.append("")
        lines.append("Nothing posted. Run <code>/findspecials</code> to see discovered markets and candidate scores.")
    return "\n".join(lines)



# ============================================================
# v5.3.1 Specials Combo Engine override
# - Builds 2/3 leg combinations from discovered event-special markets
# - Keeps /findspecials diagnostic and /specials posting aligned with v5.3 event flow
# ============================================================

SPECIALS_COMBO_MIN_SCORE = int(os.environ.get("SPECIALS_COMBO_MIN_SCORE", str(SPECIALS_MIN_SCORE)) or SPECIALS_MIN_SCORE)
SPECIALS_COMBO_MAX_LEGS = int(os.environ.get("SPECIALS_COMBO_MAX_LEGS", "3") or 3)
SPECIALS_COMBO_MIN_ODDS = float(os.environ.get("SPECIALS_COMBO_MIN_ODDS", "2.0") or 2.0)
SPECIALS_COMBO_MAX_ODDS = float(os.environ.get("SPECIALS_COMBO_MAX_ODDS", "8.5") or 8.5)
SPECIALS_USE_COMBOS_FIRST = os.environ.get("SPECIALS_USE_COMBOS_FIRST", "true").lower() in ("1", "true", "yes", "on")


def _special_market_family(market_key):
    key = str(market_key or "").lower()
    if "shot" in key:
        return "shots"
    if "corner" in key:
        return "corners"
    if "card" in key or "booking" in key:
        return "cards"
    if "assist" in key:
        return "assists"
    if "goal" in key or "scorer" in key:
        return "goalscorer"
    if "foul" in key:
        return "fouls"
    return key.split("_")[0] if key else "market"


def _special_leg_text(candidate):
    return str(candidate.get("selection") or "Special selection").strip()


def _special_decimal(candidate):
    try:
        return float(candidate.get("best_price") or candidate.get("odds") or 0)
    except Exception:
        return 0.0


def _special_combo_odds(legs):
    odds = 1.0
    for leg in legs or []:
        price = _special_decimal(leg)
        if price <= 1:
            return 0.0
        odds *= price
    return round(odds, 2)


def _special_combo_value_score(odds):
    try:
        odds = float(odds)
    except Exception:
        return 0
    if SPECIALS_COMBO_MIN_ODDS <= odds <= 4.5:
        return 96
    if 4.5 < odds <= SPECIALS_COMBO_MAX_ODDS:
        return 88
    if 1.55 <= odds < SPECIALS_COMBO_MIN_ODDS:
        return 64
    if SPECIALS_COMBO_MAX_ODDS < odds <= 12:
        return 58
    return 30


def _special_combo_is_valid(legs):
    if not legs or len(legs) < 2:
        return False
    event_keys = {(l.get("sport_key"), l.get("event_id") or (l.get("fixture"), l.get("kickoff_time"))) for l in legs}
    if len(event_keys) > 1:
        return False
    seen = set()
    family_counts = {}
    for leg in legs:
        sel_key = (str(leg.get("market_key")), str(leg.get("selection")))
        if sel_key in seen:
            return False
        seen.add(sel_key)
        fam = _special_market_family(leg.get("market_key"))
        family_counts[fam] = family_counts.get(fam, 0) + 1
    # Avoid building a card from three near-identical outcomes from the same market family.
    if len(legs) >= 3 and max(family_counts.values() or [0]) >= 3:
        return False
    return True


def assess_special_combo(legs):
    legs = list(legs or [])
    if not _special_combo_is_valid(legs):
        return None
    odds = _special_combo_odds(legs)
    if odds <= 1:
        return None
    avg_score = sum(int(l.get("score", 0) or 0) for l in legs) / len(legs)
    avg_bookmakers = sum(int(l.get("bookmaker_count", 0) or 0) for l in legs) / len(legs)
    families = {_special_market_family(l.get("market_key")) for l in legs}
    diversity_score = 92 if len(families) >= 2 else 76
    value_score = _special_combo_value_score(odds)
    coverage_score = 92 if avg_bookmakers >= 5 else (82 if avg_bookmakers >= 3 else 68)
    risk_penalty = 0
    if len(legs) >= 3:
        risk_penalty += 7
    if odds > SPECIALS_COMBO_MAX_ODDS:
        risk_penalty += 18
    elif odds > 6.5:
        risk_penalty += 6
    if len(families) == 1:
        risk_penalty += 8
    final_score = round((avg_score * 0.46) + (value_score * 0.24) + (diversity_score * 0.18) + (coverage_score * 0.12) - risk_penalty)
    final_score = max(0, min(100, int(final_score)))
    first = legs[0]
    reasons = [
        "Built from event-specific markets discovered from Odds API",
        "Combination scored on price range, market diversity and bookmaker coverage",
    ]
    if len(families) >= 2:
        reasons.append("Uses different Special market families instead of repeating one angle")
    else:
        reasons.append("Same market family, so the risk penalty is higher")
    if SPECIALS_COMBO_MIN_ODDS <= odds <= SPECIALS_COMBO_MAX_ODDS:
        reasons.append("Combined odds sit inside the Specials target range")
    else:
        reasons.append("Combined odds sit outside the ideal range, so score is reduced")
    return {
        "kind": "combo",
        "event": first.get("event"),
        "fixture": first.get("fixture"),
        "home_team": first.get("home_team"),
        "away_team": first.get("away_team"),
        "kickoff_time": first.get("kickoff_time"),
        "sport_key": first.get("sport_key"),
        "market_key": "combo:" + "+".join(sorted(families)),
        "selection": " + ".join(_special_leg_text(l) for l in legs),
        "legs": legs,
        "best_price": odds,
        "score": final_score,
        "reasons": reasons[:5],
        "bookmaker_count": int(round(avg_bookmakers)),
        "type": "💎 SPECIALS COMBO",
        "combo_components": {
            "average_leg_score": int(round(avg_score)),
            "value_score": int(value_score),
            "diversity_score": int(diversity_score),
            "coverage_score": int(coverage_score),
            "risk_penalty": int(risk_penalty),
        },
    }


def build_special_combos_from_candidates(candidates, max_combos=20):
    by_event = {}
    for c in candidates or []:
        # Keep only credible legs; combinations should be built from strong singles, not every available outcome.
        if int(c.get("score", 0) or 0) < max(72, SPECIALS_MIN_SCORE - 14):
            continue
        event_key = (c.get("sport_key"), c.get("event_id") or c.get("fixture"), c.get("kickoff_time"))
        by_event.setdefault(event_key, []).append(c)
    combos = []
    for _event_key, legs in by_event.items():
        legs = sorted(legs, key=lambda x: (int(x.get("score", 0) or 0), int(x.get("bookmaker_count", 0) or 0), float(x.get("best_price", 0) or 0)), reverse=True)[:12]
        for size in range(2, min(SPECIALS_COMBO_MAX_LEGS, len(legs)) + 1):
            for parts in itertools.combinations(legs, size):
                combo = assess_special_combo(parts)
                if not combo:
                    continue
                # Prefer reasonable combo odds. Allow diagnostics to show some outside range but reduce score.
                if combo.get("best_price", 0) <= 1:
                    continue
                combos.append(combo)
    # De-dupe by fixture/selection text.
    unique = {}
    for combo in combos:
        key = (combo.get("fixture"), combo.get("selection"))
        if key not in unique or int(combo.get("score", 0)) > int(unique[key].get("score", 0)):
            unique[key] = combo
    combos = list(unique.values())
    combos.sort(key=lambda c: (int(c.get("score", 0) or 0), _special_combo_odds(c.get("legs", []))), reverse=True)
    return combos[:max_combos]


def build_special_card(candidate):
    score = int(candidate.get("score", 0) or 0)
    odds = float(candidate.get("best_price", 0) or 0)
    is_combo = candidate.get("kind") == "combo" or bool(candidate.get("legs"))
    header_type = candidate.get("type", "📈 MARKET SPECIAL")
    lines = [
        "⭐ <b>THE BLACK BOOK SPECIAL</b>",
        "━━━━━━━━━━━━━━",
        "",
        f"{header_type}",
        "",
        f"<b>{fixture_display(candidate.get('home_team'), candidate.get('away_team'))}</b>",
        f"🏆 {compact_league_name(candidate.get('sport_key'))} | 🕒 {kickoff_text(candidate.get('kickoff_time'))}",
        "",
    ]
    if is_combo:
        lines.append("<b>🎯 Special Combination</b>")
        for i, leg in enumerate(candidate.get("legs", []), start=1):
            lines.append(f"{i}. {_special_leg_text(leg)} — {format_odds(_special_decimal(leg))}")
        lines.append("")
        lines.append(f"📊 Combined Odds: <b>{format_odds(odds)}</b>")
    else:
        lines.append(f"🎯 <b>{candidate.get('selection')}</b>")
        lines.append(f"📊 Odds: <b>{format_odds(odds)}</b>")
    lines.extend([
        f"💎 Rating: <b>{special_rating(score)}</b>",
        f"🧠 Special Score: <b>{score}/100</b>",
    ])
    if candidate.get("combo_components"):
        cc = candidate.get("combo_components", {})
        lines.extend([
            "",
            "<b>Decision Score</b>",
            f"• Leg quality: <b>{cc.get('average_leg_score', 0)}/100</b>",
            f"• Odds value: <b>{cc.get('value_score', 0)}/100</b>",
            f"• Market diversity: <b>{cc.get('diversity_score', 0)}/100</b>",
            f"• Coverage: <b>{cc.get('coverage_score', 0)}/100</b>",
            f"• Risk penalty: <b>-{cc.get('risk_penalty', 0)}</b>",
        ])
    lines.append("")
    lines.append("<b>Why it made Specials</b>")
    for reason in candidate.get("reasons", [])[:5]:
        lines.append(f"• {reason}")
    lines.extend([
        "",
        "<i>Specials are alternative markets only. They do not duplicate SVR Safe/Value/Risky routes.</i>",
        "",
        "📚 The Black Book",
        "Find The Edge.",
    ])
    return "\n".join(lines)


def find_special_candidates_from_event_odds_with_combos(events, max_candidates=None):
    singles, diagnostics, errors = find_special_candidates_from_event_odds(events, max_candidates=50)
    combos = build_special_combos_from_candidates(singles, max_combos=30)
    # Return both so diagnostics can show what BBIE is choosing from.
    combined = (combos if SPECIALS_USE_COMBOS_FIRST else []) + singles
    combined.sort(key=lambda r: (1 if r.get("kind") == "combo" else 0, int(r.get("score", 0) or 0), float(r.get("best_price", 0) or 0)), reverse=True)
    max_candidates = max_candidates or 10
    return combined[:max_candidates], singles, combos, diagnostics, errors


def build_findspecials_message(args_text=""):
    target_date, _, sport_keys, league_key = parse_scan_args(args_text or "today")
    events, event_errors = get_events_for_date_event_api(target_date, sport_keys)
    candidates, singles, combos, diagnostics, errors = find_special_candidates_from_event_odds_with_combos(events, max_candidates=12)
    above = [c for c in candidates if int(c.get("score", 0)) >= SPECIALS_MIN_SCORE]
    combos_above = [c for c in combos if int(c.get("score", 0)) >= SPECIALS_COMBO_MIN_SCORE]
    discovered_specials = sorted({m for d in diagnostics for m in d.get("special_markets", [])})
    discovered_svr = sorted({m for d in diagnostics for m in d.get("svr_markets", [])})
    total_markets = sorted({m for d in diagnostics for m in d.get("markets", [])})
    lines = [
        "⭐ <b>THE BLACK BOOK SPECIALS DIAGNOSTIC</b>",
        "",
        f"Date: <b>{scan_date_label(target_date)}</b>",
        f"League: <b>{league_display_name(league_key)}</b>",
        f"Regions: <code>{EVENT_MARKET_REGIONS}</code>",
        f"Events checked: <b>{len(events or [])}</b>",
        f"Singles threshold: <b>{SPECIALS_MIN_SCORE}/100</b>",
        f"Combo threshold: <b>{SPECIALS_COMBO_MIN_SCORE}/100</b>",
        "",
        "<b>Automatic flow</b>",
        "1️⃣ Events loaded",
        "2️⃣ Event markets discovered",
        "3️⃣ Supported Special markets fetched",
        "4️⃣ Singles scored",
        "5️⃣ 2/3 leg Special combos built and scored",
        "",
        f"Markets discovered: <b>{len(total_markets)}</b>",
        f"⚽ SVR-capable: {', '.join(discovered_svr[:12]) if discovered_svr else 'None'}",
        f"⭐ Specials-capable: {', '.join(discovered_specials[:12]) if discovered_specials else 'None seen yet'}",
        "",
        f"Singles found: <b>{len(singles)}</b>",
        f"Combos built: <b>{len(combos)}</b>",
        f"Qualifying picks: <b>{len(above)}</b>",
    ]
    if diagnostics:
        lines.append("")
        lines.append("<b>Event coverage</b>")
        for d in diagnostics[:6]:
            event = d.get("event", {})
            lines.append(
                f"\n<b>{fixture_display(event.get('home_team'), event.get('away_team'))}</b>\n"
                f"🕒 {kickoff_text(event.get('commence_time'))}\n"
                f"Markets: <b>{len(d.get('markets', []))}</b> | Specials: <b>{len(d.get('special_markets', []))}</b>"
            )
    if combos:
        lines.append("")
        lines.append("<b>Best combo candidates</b>")
        for i, c in enumerate(combos[:5], start=1):
            status = "✅ qualifies" if int(c.get("score", 0)) >= SPECIALS_COMBO_MIN_SCORE else "below threshold"
            lines.append(
                f"\n<b>{i}. {c.get('selection')}</b>\n"
                f"{fixture_display(c.get('home_team'), c.get('away_team'))}\n"
                f"{c.get('type')} | {format_odds(c.get('best_price'))} | <b>{c.get('score')}/100</b> — {status}\n"
                f"Markets: <code>{c.get('market_key')}</code>"
            )
    if singles:
        lines.append("")
        lines.append("<b>Best single candidates</b>")
        for i, c in enumerate(singles[:5], start=1):
            status = "✅ qualifies" if int(c.get("score", 0)) >= SPECIALS_MIN_SCORE else "below threshold"
            lines.append(
                f"\n<b>{i}. {c.get('selection')}</b>\n"
                f"{fixture_display(c.get('home_team'), c.get('away_team'))}\n"
                f"{c.get('type')} | {format_odds(c.get('best_price'))} | <b>{c.get('score')}/100</b> — {status}\n"
                f"Bookmakers: {c.get('bookmaker_count', 0)} | Market: <code>{c.get('market_key')}</code>"
            )
        lines.append("")
        lines.append("Use <code>/specials today</code> or <code>/specials tomorrow</code> to post qualifying Specials to ⭐ Specials.")
    elif not combos:
        lines.append("")
        lines.append("No Special candidates were found from the event-specific markets.")
        lines.append("If Specials-capable is empty, the API has not exposed alternative markets for these fixtures/regions yet.")
    all_errors = (event_errors or []) + (errors or [])
    if all_errors:
        lines.append("")
        lines.append("<b>API notes</b>")
        for err in all_errors[:12]:
            lines.append(f"• {err}")
    return "\n".join(lines)


def send_specials_from_scan(events):
    """v5.3.1 override: post best Special combos first, singles as fallback."""
    if not SPECIALS_ENABLED:
        return {"posted": 0, "candidates": 0, "errors": []}
    candidates, singles, combos, _diagnostics, errors = find_special_candidates_from_event_odds_with_combos(events, max_candidates=max(10, SPECIALS_MAX_POSTS * 8))
    qualifying_combos = [c for c in combos if int(c.get("score", 0)) >= SPECIALS_COMBO_MIN_SCORE]
    qualifying_singles = [c for c in singles if int(c.get("score", 0)) >= SPECIALS_MIN_SCORE]
    posting_pool = qualifying_combos if SPECIALS_USE_COMBOS_FIRST and qualifying_combos else qualifying_singles
    posted = 0
    send_errors = []
    for candidate in posting_pool[:max(1, SPECIALS_MAX_POSTS)]:
        response = send_to_specials_topic(build_special_card(candidate))
        if getattr(response, "status_code", 500) == 200:
            posted += 1
        else:
            send_errors.append(getattr(response, "text", "special send failed"))
    return {"posted": posted, "candidates": len(posting_pool), "combo_candidates": len(qualifying_combos), "single_candidates": len(qualifying_singles), "errors": (errors or []) + send_errors}


def force_specials_post(args_text=""):
    target_date, _, sport_keys, league_key = parse_scan_args(args_text or "today")
    events, event_errors = get_events_for_date_event_api(target_date, sport_keys)
    result = send_specials_from_scan(events)
    lines = [
        "⭐ <b>SPECIALS POST</b>",
        "",
        f"Date: <b>{scan_date_label(target_date)}</b>",
        f"League: <b>{league_display_name(league_key)}</b>",
        f"Events checked: <b>{len(events or [])}</b>",
        f"Qualifying combos: <b>{result.get('combo_candidates', 0)}</b>",
        f"Qualifying singles: <b>{result.get('single_candidates', 0)}</b>",
        f"Posted to ⭐ Specials: <b>{result.get('posted', 0)}</b>",
        "",
        "<i>Uses official Odds API event flow and posts combos first when they qualify.</i>",
    ]
    all_errors = (event_errors or []) + result.get("errors", [])
    if all_errors:
        lines.append("")
        lines.append("<b>Notes</b>")
        for err in all_errors[:10]:
            lines.append(f"• {err}")
    if result.get("posted", 0) == 0:
        lines.append("")
        lines.append("Nothing posted. Run <code>/findspecials</code> to see discovered markets, combo candidates and scores.")
    return "\n".join(lines)


def build_helpadmin_message():
    return "\n".join([
        "👑 <b>THE BLACK BOOK ADMIN</b>", "",
        "<b>Core</b>", "/helpadmin", "/chatid", "/settings", "/score", "/storage", "/cache", "/apiusage", "/schedulerstatus", "/ledgerstatus", "/versionupdate", "",
        "<b>Manual Tests</b>", "/testmorning", "/testpreview", "/testaccas", "/testspecials", "/testfinalcall", "/testbetsclosed", "/testmatchday", "/testwelcome", "",
        "<b>Specials</b>", "/findspecials today", "/findspecials tomorrow", "/specials today", "/specials tomorrow", "/forcespecials tomorrow", "/discovermarkets tomorrow", "",
        "<b>Maintenance</b>", "/clearcache", "/clearscheduler", "/clearledger", "/rebuildledger", "/settle BB-YYYYMMDD-001 won", "/resultcheck", "/forcepreview", "/forceaccas", "/forcesettle", "/reloadfixtures",
    ])


def build_help_message():
    return "\n".join([
        "📚 <b>THE BLACK BOOK HELP</b>",
        "",
        "<b>Members</b>",
        "/record", "/results", "/openbets", "/history", "/monthly", "/stake 20 football today", "/challenge safe", "/myrecord", "/leaderboard",
        "",
        "<b>Specials</b>",
        "Ask: any specials today?", "Ask: any goalscorers today?", "Ask: any cards or corners?",
        "",
        "<b>Football</b>",
        "/scanfootball tomorrow", "/previewfootball tomorrow", "/dailyacca tomorrow", "/showallfootball tomorrow",
        "",
        "<i>Official picks post in Football SVR. Accas post in Football Accas. Specials post in ⭐ Specials when they qualify.</i>",
    ])

# Replace the original webhook with the v5.0 controller built on v4.1.0.
app.view_functions["telegram_webhook"] = telegram_webhook_v41


# Start scheduler when imported by Render/Gunicorn as well as when run directly.
try:
    start_internal_scheduler()
except Exception as exc:
    try:
        log_scheduler_event("scheduler_start", "error", error=exc)
    except Exception:
        pass

# ============================================================
# v5.3.2 Cache Optimisation Override
# Goal: stop normal member/admin scans from burning repeated Odds API credits.
# All football/specials flows should use cached fixtures, markets and odds unless
# an explicit admin force refresh is used.
# ============================================================

VERSION = "THE BLACK BOOK v6.0.1"

try:
    LATEST_CHANGES.insert(0, "v5.3.2 Cache Optimisation: central API tracker, fixture cache, event cache, event odds cache, specials cache and /apiusage diagnostics added to reduce scan credit waste.")
except Exception:
    pass

CACHE_TTL_FIXTURES_HOURS = float(os.environ.get("CACHE_TTL_FIXTURES_HOURS", "18") or 18)
CACHE_TTL_EVENT_FIXTURES_HOURS = float(os.environ.get("CACHE_TTL_EVENT_FIXTURES_HOURS", "18") or 18)
CACHE_TTL_ODDS_HOURS = float(os.environ.get("CACHE_TTL_ODDS_HOURS", "1") or 1)
CACHE_TTL_SPECIALS_HOURS = float(os.environ.get("CACHE_TTL_SPECIALS_HOURS", "1") or 1)
CACHE_TTL_RESULTS_HOURS = float(os.environ.get("CACHE_TTL_RESULTS_HOURS", "1") or 1)

# Preserve the last real API functions before overriding them.
_BB532_RAW_ODDS_API_GET = odds_api_get
_BB532_RAW_FETCH_FOOTBALL_ODDS = fetch_football_odds
_BB532_RAW_GET_EVENTS_FOR_DATE_EVENT_API = get_events_for_date_event_api
_BB532_RAW_FETCH_EVENT_ODDS_EVENT_API = fetch_event_odds_event_api
_BB532_RAW_FIND_SPECIAL_CANDIDATES_EVENT_ODDS = find_special_candidates_from_event_odds


def _bb532_now_iso():
    return now_utc().isoformat()


def _bb532_parse_iso(value):
    try:
        dt = datetime.fromisoformat(str(value).replace("Z", "+00:00"))
        if dt.tzinfo is None:
            dt = dt.replace(tzinfo=timezone.utc)
        return dt.astimezone(timezone.utc)
    except Exception:
        return None


def _bb532_age_hours(saved_at):
    dt = _bb532_parse_iso(saved_at)
    if not dt:
        return 999999
    return (now_utc() - dt).total_seconds() / 3600


def _bb532_date_key(target_date=None):
    target_date = target_date or london_today()
    try:
        return target_date.isoformat()
    except Exception:
        return str(target_date)


def _bb532_sport_key(sport_keys=None):
    return ",".join(sport_keys or FOOTBALL_SPORT_KEYS)


def _bb532_cache_bucket(name):
    cache = load_cache_state()
    cache.setdefault("v532", {})
    cache["v532"].setdefault(name, {})
    return cache, cache["v532"][name]


def _bb532_save_cache(cache):
    save_cache_state(cache)


def _bb532_add_api_stat(path, params=None, status="ok"):
    cache = load_cache_state()
    root = cache.setdefault("v532", {})
    stats = root.setdefault("api_usage", {})
    stats["total_requests"] = int(stats.get("total_requests", 0) or 0) + 1
    stats["last_request_at"] = _bb532_now_iso()
    stats["last_path"] = str(path)
    stats["last_status"] = str(status)
    by_path = stats.setdefault("by_path", {})
    family = str(path).split("?")[0]
    by_path[family] = int(by_path.get(family, 0) or 0) + 1
    today = london_today().isoformat()
    by_day = stats.setdefault("by_day", {})
    by_day[today] = int(by_day.get(today, 0) or 0) + 1
    _bb532_save_cache(cache)


def _bb532_add_cache_stat(kind, hit=True, saved_credit=1):
    cache = load_cache_state()
    root = cache.setdefault("v532", {})
    stats = root.setdefault("api_usage", {})
    key = "cache_hits" if hit else "cache_misses"
    stats[key] = int(stats.get(key, 0) or 0) + 1
    by_kind = stats.setdefault("cache_by_kind", {})
    kind_stats = by_kind.setdefault(str(kind), {"hits": 0, "misses": 0})
    if hit:
        kind_stats["hits"] = int(kind_stats.get("hits", 0) or 0) + 1
        stats["estimated_credits_saved"] = int(stats.get("estimated_credits_saved", 0) or 0) + int(saved_credit or 0)
    else:
        kind_stats["misses"] = int(kind_stats.get("misses", 0) or 0) + 1
    _bb532_save_cache(cache)


def odds_api_get(path, params=None):
    try:
        result = _BB532_RAW_ODDS_API_GET(path, params=params)
        _bb532_add_api_stat(path, params=params, status="ok")
        return result
    except Exception as exc:
        _bb532_add_api_stat(path, params=params, status=clean_api_error(exc))
        raise


def fetch_football_odds(target_date=None, sport_keys=None, force_refresh=False):
    """v5.3.2: cached football odds loader. Normal scans should not call API repeatedly."""
    target_date = target_date or london_today()
    sport_keys = sport_keys or FOOTBALL_SPORT_KEYS
    if not force_refresh:
        events, errors = read_football_cache(target_date, sport_keys, max_age_hours=CACHE_TTL_FIXTURES_HOURS)
        if events is not None:
            _bb532_add_cache_stat("football_odds", hit=True, saved_credit=max(1, len(sport_keys) * 3))
            return events, errors
        _bb532_add_cache_stat("football_odds", hit=False)
    events, errors = _BB532_RAW_FETCH_FOOTBALL_ODDS(target_date, sport_keys)
    save_football_cache(target_date, sport_keys, events, errors)
    return events, errors


def refresh_football_cache(target_date=None, sport_keys=None):
    target_date = target_date or london_today()
    sport_keys = sport_keys or FOOTBALL_SPORT_KEYS
    events, errors = _BB532_RAW_FETCH_FOOTBALL_ODDS(target_date, sport_keys)
    save_football_cache(target_date, sport_keys, events, errors)
    return events, errors


def cached_or_refresh_football_odds(target_date=None, sport_keys=None):
    return fetch_football_odds(target_date, sport_keys, force_refresh=False)


def get_events_for_date(target_date=None, sport_keys=None, allow_refresh=True, max_age_hours=None):
    target_date = target_date or london_today()
    sport_keys = sport_keys or FOOTBALL_SPORT_KEYS
    events, errors = read_football_cache(target_date, sport_keys, max_age_hours=max_age_hours or CACHE_TTL_FIXTURES_HOURS)
    if events is not None:
        _bb532_add_cache_stat("fixtures", hit=True, saved_credit=max(1, len(sport_keys)))
        return events, errors, "cache"
    _bb532_add_cache_stat("fixtures", hit=False)
    if not allow_refresh:
        return [], errors or ["cache missing and refresh disabled"], "cache_missing"
    events, errors = refresh_football_cache(target_date, sport_keys)
    return events, errors, "api"


def get_events_for_date_event_api(target_date=None, sport_keys=None, force_refresh=False):
    """v5.3.2: cache /events fixture discovery so /findspecials does not refetch fixtures."""
    target_date = target_date or london_today()
    sport_keys = sport_keys or FOOTBALL_SPORT_KEYS
    key = f"{_bb532_date_key(target_date)}|{_bb532_sport_key(sport_keys)}"
    cache, bucket = _bb532_cache_bucket("event_fixtures")
    record = bucket.get(key)
    if record and not force_refresh and _bb532_age_hours(record.get("saved_at")) <= CACHE_TTL_EVENT_FIXTURES_HOURS:
        _bb532_add_cache_stat("event_fixtures", hit=True, saved_credit=max(1, len(sport_keys)))
        return record.get("events", []), record.get("errors", [])
    _bb532_add_cache_stat("event_fixtures", hit=False)
    events, errors = _BB532_RAW_GET_EVENTS_FOR_DATE_EVENT_API(target_date, sport_keys)
    bucket[key] = {
        "saved_at": _bb532_now_iso(),
        "target_date": _bb532_date_key(target_date),
        "sport_keys": sport_keys,
        "events": events or [],
        "errors": errors or [],
    }
    _bb532_save_cache(cache)
    return events, errors


def fetch_event_odds_event_api(sport_key, event_id, market_keys, regions=None, force_refresh=False):
    """v5.3.2: cache event-specific odds for 60 minutes by event + market batch."""
    regions = (regions or EVENT_MARKET_REGIONS or ODDS_REGION).strip()
    market_keys = sorted([str(m).strip().lower() for m in (market_keys or []) if str(m).strip()])
    if not market_keys:
        return None, []
    cache_key = f"{sport_key}|{event_id}|{regions}|{','.join(market_keys)}"
    cache, bucket = _bb532_cache_bucket("event_odds")
    record = bucket.get(cache_key)
    if record and not force_refresh and _bb532_age_hours(record.get("saved_at")) <= CACHE_TTL_ODDS_HOURS:
        _bb532_add_cache_stat("event_odds", hit=True, saved_credit=max(1, len(market_keys)))
        return record.get("data"), record.get("errors", [])
    _bb532_add_cache_stat("event_odds", hit=False)
    data, errors = _BB532_RAW_FETCH_EVENT_ODDS_EVENT_API(sport_key, event_id, market_keys, regions=regions)
    bucket[cache_key] = {
        "saved_at": _bb532_now_iso(),
        "sport_key": sport_key,
        "event_id": event_id,
        "regions": regions,
        "market_keys": market_keys,
        "data": data,
        "errors": errors or [],
    }
    _bb532_save_cache(cache)
    return data, errors


def _bb532_specials_cache_key(target_date=None, sport_keys=None):
    return f"{_bb532_date_key(target_date)}|{_bb532_sport_key(sport_keys)}|min{SPECIALS_MIN_SCORE}|combo{globals().get('SPECIALS_COMBO_MIN_SCORE', 0)}"


def get_cached_specials_analysis(target_date=None, sport_keys=None, force_refresh=False):
    target_date = target_date or london_today()
    sport_keys = sport_keys or FOOTBALL_SPORT_KEYS
    key = _bb532_specials_cache_key(target_date, sport_keys)
    cache, bucket = _bb532_cache_bucket("specials_analysis")
    record = bucket.get(key)
    if record and not force_refresh and _bb532_age_hours(record.get("saved_at")) <= CACHE_TTL_SPECIALS_HOURS:
        _bb532_add_cache_stat("specials_analysis", hit=True, saved_credit=10)
        return record
    _bb532_add_cache_stat("specials_analysis", hit=False)
    events, event_errors = get_events_for_date_event_api(target_date, sport_keys, force_refresh=force_refresh)
    candidates, singles, combos, diagnostics, errors = find_special_candidates_from_event_odds_with_combos(events, max_candidates=12)
    record = {
        "saved_at": _bb532_now_iso(),
        "target_date": _bb532_date_key(target_date),
        "sport_keys": sport_keys,
        "events_count": len(events or []),
        "event_errors": event_errors or [],
        "candidates": candidates or [],
        "singles": singles or [],
        "combos": combos or [],
        "diagnostics": diagnostics or [],
        "errors": errors or [],
    }
    bucket[key] = record
    _bb532_save_cache(cache)
    return record


def build_findspecials_message(args_text=""):
    target_date, _, sport_keys, league_key = parse_scan_args(args_text or "today")
    analysis = get_cached_specials_analysis(target_date, sport_keys, force_refresh=False)
    candidates = analysis.get("candidates", [])
    singles = analysis.get("singles", [])
    combos = analysis.get("combos", [])
    diagnostics = analysis.get("diagnostics", [])
    above = [c for c in candidates if int(c.get("score", 0)) >= SPECIALS_MIN_SCORE]
    discovered_specials = sorted({m for d in diagnostics for m in d.get("special_markets", [])})
    discovered_svr = sorted({m for d in diagnostics for m in d.get("svr_markets", [])})
    total_markets = sorted({m for d in diagnostics for m in d.get("markets", [])})
    lines = [
        "⭐ <b>THE BLACK BOOK SPECIALS DIAGNOSTIC</b>",
        "",
        f"Date: <b>{scan_date_label(target_date)}</b>",
        f"League: <b>{league_display_name(league_key)}</b>",
        f"Source: <b>Cache-first v5.3.2</b>",
        f"Events checked: <b>{analysis.get('events_count', 0)}</b>",
        f"Singles threshold: <b>{SPECIALS_MIN_SCORE}/100</b>",
        f"Combo threshold: <b>{globals().get('SPECIALS_COMBO_MIN_SCORE', 0)}/100</b>",
        "",
        "<b>Optimised flow</b>",
        "1️⃣ Events loaded from cache where possible",
        "2️⃣ Event markets reused from cache",
        "3️⃣ Event odds reused for 60 minutes",
        "4️⃣ Specials analysis reused for 60 minutes",
        "",
        f"Markets discovered: <b>{len(total_markets)}</b>",
        f"⚽ SVR-capable: {', '.join(discovered_svr[:12]) if discovered_svr else 'None'}",
        f"⭐ Specials-capable: {', '.join(discovered_specials[:12]) if discovered_specials else 'None seen yet'}",
        "",
        f"Singles found: <b>{len(singles)}</b>",
        f"Combos built: <b>{len(combos)}</b>",
        f"Qualifying picks: <b>{len(above)}</b>",
    ]
    if diagnostics:
        lines.append("")
        lines.append("<b>Event coverage</b>")
        for d in diagnostics[:6]:
            event = d.get("event", {})
            lines.append(
                f"\n<b>{fixture_display(event.get('home_team'), event.get('away_team'))}</b>\n"
                f"🕒 {kickoff_text(event.get('commence_time'))}\n"
                f"Markets: <b>{len(d.get('markets', []))}</b> | Specials: <b>{len(d.get('special_markets', []))}</b>"
            )
    if combos:
        lines.append("")
        lines.append("<b>Best combo candidates</b>")
        for i, c in enumerate(combos[:5], start=1):
            status = "✅ qualifies" if int(c.get("score", 0)) >= globals().get("SPECIALS_COMBO_MIN_SCORE", SPECIALS_MIN_SCORE) else "below threshold"
            lines.append(
                f"\n<b>{i}. {c.get('selection')}</b>\n"
                f"{fixture_display(c.get('home_team'), c.get('away_team'))}\n"
                f"{c.get('type')} | {format_odds(c.get('best_price'))} | <b>{c.get('score')}/100</b> — {status}\n"
                f"Markets: <code>{c.get('market_key')}</code>"
            )
    if singles:
        lines.append("")
        lines.append("<b>Best single candidates</b>")
        for i, c in enumerate(singles[:5], start=1):
            status = "✅ qualifies" if int(c.get("score", 0)) >= SPECIALS_MIN_SCORE else "below threshold"
            lines.append(
                f"\n<b>{i}. {c.get('selection')}</b>\n"
                f"{fixture_display(c.get('home_team'), c.get('away_team'))}\n"
                f"{c.get('type')} | {format_odds(c.get('best_price'))} | <b>{c.get('score')}/100</b> — {status}\n"
                f"Bookmakers: {c.get('bookmaker_count', 0)} | Market: <code>{c.get('market_key')}</code>"
            )
        lines.append("")
        lines.append("Use <code>/specials today</code> or <code>/specials tomorrow</code> to post qualifying Specials to ⭐ Specials.")
    elif not combos:
        lines.append("")
        lines.append("No Special candidates were found from the cached event-specific markets.")
    all_errors = (analysis.get("event_errors", []) or []) + (analysis.get("errors", []) or [])
    if all_errors:
        lines.append("")
        lines.append("<b>API notes</b>")
        for err in all_errors[:12]:
            lines.append(f"• {err}")
    return "\n".join(lines)


def send_specials_from_scan(events=None, target_date=None, sport_keys=None, force_refresh=False):
    """v5.3.2: posts from cached specials analysis rather than repeating discovery/odds calls."""
    if not SPECIALS_ENABLED:
        return {"posted": 0, "candidates": 0, "errors": []}
    if target_date is None:
        target_date = london_today()
    analysis = get_cached_specials_analysis(target_date, sport_keys or FOOTBALL_SPORT_KEYS, force_refresh=force_refresh)
    combos = analysis.get("combos", []) or []
    singles = analysis.get("singles", []) or []
    qualifying_combos = [c for c in combos if int(c.get("score", 0)) >= globals().get("SPECIALS_COMBO_MIN_SCORE", SPECIALS_MIN_SCORE)]
    qualifying_singles = [c for c in singles if int(c.get("score", 0)) >= SPECIALS_MIN_SCORE]
    posting_pool = qualifying_combos if globals().get("SPECIALS_USE_COMBOS_FIRST", True) and qualifying_combos else qualifying_singles
    posted = 0
    send_errors = []
    for candidate in posting_pool[:max(1, SPECIALS_MAX_POSTS)]:
        response = send_to_specials_topic(build_special_card(candidate))
        if getattr(response, "status_code", 500) == 200:
            posted += 1
        else:
            send_errors.append(getattr(response, "text", "special send failed"))
    return {
        "posted": posted,
        "candidates": len(posting_pool),
        "combo_candidates": len(qualifying_combos),
        "single_candidates": len(qualifying_singles),
        "errors": (analysis.get("event_errors", []) or []) + (analysis.get("errors", []) or []) + send_errors,
    }


def force_specials_post(args_text=""):
    target_date, _, sport_keys, league_key = parse_scan_args(args_text or "today")
    # Force command is admin-only and may refresh data, but all later member requests use the saved cache.
    result = send_specials_from_scan(target_date=target_date, sport_keys=sport_keys, force_refresh=True)
    lines = [
        "⭐ <b>SPECIALS POST</b>",
        "",
        f"Date: <b>{scan_date_label(target_date)}</b>",
        f"League: <b>{league_display_name(league_key)}</b>",
        f"Qualifying combos: <b>{result.get('combo_candidates', 0)}</b>",
        f"Qualifying singles: <b>{result.get('single_candidates', 0)}</b>",
        f"Posted to ⭐ Specials: <b>{result.get('posted', 0)}</b>",
        "",
        "<i>Admin force refresh completed. Cached results are now reused by normal commands.</i>",
    ]
    if result.get("errors"):
        lines.append("")
        lines.append("<b>API notes</b>")
        for err in result.get("errors", [])[:12]:
            lines.append(f"• {err}")
    if result.get("posted", 0) <= 0:
        lines.append("")
        lines.append("Nothing posted. Run <code>/findspecials</code> to see cached candidate scores.")
    return "\n".join(lines)


def build_apiusage_message():
    cache = load_cache_state()
    root = cache.get("v532", {})
    stats = root.get("api_usage", {})
    football_records = len((cache.get("football", {}) or {}))
    event_fixtures = len((root.get("event_fixtures", {}) or {}))
    event_odds = len((root.get("event_odds", {}) or {}))
    specials = len((root.get("specials_analysis", {}) or {}))
    lines = [
        "📊 <b>THE BLACK BOOK API USAGE</b>",
        "",
        f"Version: <b>{VERSION}</b>",
        f"API requests tracked: <b>{int(stats.get('total_requests', 0) or 0)}</b>",
        f"Cache hits: <b>{int(stats.get('cache_hits', 0) or 0)}</b>",
        f"Cache misses: <b>{int(stats.get('cache_misses', 0) or 0)}</b>",
        f"Estimated credits saved: <b>{int(stats.get('estimated_credits_saved', 0) or 0)}</b>",
        "",
        "<b>Cached records</b>",
        f"Fixtures/odds cache: <b>{football_records}</b>",
        f"Event fixtures cache: <b>{event_fixtures}</b>",
        f"Event odds cache: <b>{event_odds}</b>",
        f"Specials analysis cache: <b>{specials}</b>",
        "",
        f"Last API path: <code>{stats.get('last_path', 'None')}</code>",
        f"Last API status: <code>{stats.get('last_status', 'None')}</code>",
        f"Last API time: <code>{stats.get('last_request_at', 'None')}</code>",
    ]
    by_kind = stats.get("cache_by_kind", {}) or {}
    if by_kind:
        lines.append("")
        lines.append("<b>Cache detail</b>")
        for kind, values in sorted(by_kind.items()):
            lines.append(f"• {kind}: {values.get('hits', 0)} hits / {values.get('misses', 0)} misses")
    by_path = stats.get("by_path", {}) or {}
    if by_path:
        lines.append("")
        lines.append("<b>API calls by path</b>")
        for path, count in sorted(by_path.items(), key=lambda item: item[1], reverse=True)[:8]:
            lines.append(f"• <code>{path}</code>: <b>{count}</b>")
    return "\n".join(lines)


# Scheduler helpers can call these to prime data without posting.
def prime_today_cache():
    today = london_today()
    events, errors, source = get_events_for_date(today, FOOTBALL_SPORT_KEYS, allow_refresh=True)
    event_api_events, event_api_errors = get_events_for_date_event_api(today, FOOTBALL_SPORT_KEYS, force_refresh=False)
    return {"date": today.isoformat(), "fixtures": len(events), "event_fixtures": len(event_api_events), "source": source, "errors": (errors or []) + (event_api_errors or [])}


def prime_tomorrow_cache():
    tomorrow = london_today() + timedelta(days=1)
    events, errors, source = get_events_for_date(tomorrow, FOOTBALL_SPORT_KEYS, allow_refresh=True)
    event_api_events, event_api_errors = get_events_for_date_event_api(tomorrow, FOOTBALL_SPORT_KEYS, force_refresh=False)
    return {"date": tomorrow.isoformat(), "fixtures": len(events), "event_fixtures": len(event_api_events), "source": source, "errors": (errors or []) + (event_api_errors or [])}


# ============================================================
# v5.3.2 Specials Combo Posting Override
# User requirement: Specials channel should mainly post ONE mixed combo
# as a Double, Treble or 4-fold. The combo can mix any supported Specials
# legs: shots, corners, cards, goalscorers, assists, BTTS/goals, etc.
# ============================================================

try:
    LATEST_CHANGES.insert(0, "v5.3.2 Specials Combo Posting: Specials now posts one strongest mixed Double/Treble/4-fold combo first, with singles only as fallback.")
except Exception:
    pass

# Defaults can still be overridden in Render environment variables.
SPECIALS_COMBO_MAX_LEGS = int(os.environ.get("SPECIALS_COMBO_MAX_LEGS", "4") or 4)
SPECIALS_COMBO_MIN_LEGS = int(os.environ.get("SPECIALS_COMBO_MIN_LEGS", "2") or 2)
SPECIALS_COMBO_POSTS = int(os.environ.get("SPECIALS_COMBO_POSTS", "1") or 1)
SPECIALS_COMBO_MIN_ODDS = float(os.environ.get("SPECIALS_COMBO_MIN_ODDS", "2.0") or 2.0)
SPECIALS_COMBO_MAX_ODDS = float(os.environ.get("SPECIALS_COMBO_MAX_ODDS", "18.0") or 18.0)
SPECIALS_COMBO_IDEAL_MIN_ODDS = float(os.environ.get("SPECIALS_COMBO_IDEAL_MIN_ODDS", "3.0") or 3.0)
SPECIALS_COMBO_IDEAL_MAX_ODDS = float(os.environ.get("SPECIALS_COMBO_IDEAL_MAX_ODDS", "12.0") or 12.0)
SPECIALS_USE_COMBOS_FIRST = True


def _bb532_combo_label(leg_count):
    if int(leg_count or 0) == 2:
        return "DOUBLE"
    if int(leg_count or 0) == 3:
        return "TREBLE"
    if int(leg_count or 0) >= 4:
        return "4-FOLD"
    return "COMBO"


def _bb532_fixture_key_from_candidate(c):
    return str(c.get("event_id") or c.get("fixture") or f"{c.get('home_team')}|{c.get('away_team')}|{c.get('kickoff_time')}")


def _bb532_combo_is_valid(legs):
    legs = list(legs or [])
    if len(legs) < SPECIALS_COMBO_MIN_LEGS or len(legs) > SPECIALS_COMBO_MAX_LEGS:
        return False

    seen_selections = set()
    family_by_fixture = {}
    same_fixture_count = {}

    for leg in legs:
        price = _special_decimal(leg)
        if price <= 1:
            return False

        fixture_key = _bb532_fixture_key_from_candidate(leg)
        family = _special_market_family(leg.get("market_key"))
        sel_key = (fixture_key, str(leg.get("market_key")), str(leg.get("selection")))
        if sel_key in seen_selections:
            return False
        seen_selections.add(sel_key)

        family_key = (fixture_key, family)
        family_by_fixture[family_key] = family_by_fixture.get(family_key, 0) + 1
        same_fixture_count[fixture_key] = same_fixture_count.get(fixture_key, 0) + 1

        # Avoid two shots/corners/cards type legs from the same fixture.
        if family_by_fixture[family_key] > 1:
            return False

    # Allow 2 legs from one fixture if they are different families, but avoid a full 4-leg all from one game.
    if len(legs) >= 3 and len(same_fixture_count) == 1:
        return False

    return True


def _bb532_special_combo_value_score(odds, leg_count):
    try:
        odds = float(odds)
        leg_count = int(leg_count)
    except Exception:
        return 0

    if SPECIALS_COMBO_IDEAL_MIN_ODDS <= odds <= SPECIALS_COMBO_IDEAL_MAX_ODDS:
        return 96
    if SPECIALS_COMBO_MIN_ODDS <= odds < SPECIALS_COMBO_IDEAL_MIN_ODDS:
        return 82
    if SPECIALS_COMBO_IDEAL_MAX_ODDS < odds <= SPECIALS_COMBO_MAX_ODDS:
        return 76 if leg_count <= 3 else 68
    if odds > SPECIALS_COMBO_MAX_ODDS:
        return 42
    return 45


def assess_special_combo(legs):
    legs = list(legs or [])
    if not _bb532_combo_is_valid(legs):
        return None

    odds = _special_combo_odds(legs)
    if odds <= 1:
        return None

    leg_count = len(legs)
    avg_score = sum(int(l.get("score", 0) or 0) for l in legs) / leg_count
    avg_bookmakers = sum(int(l.get("bookmaker_count", 0) or 0) for l in legs) / leg_count
    families = {_special_market_family(l.get("market_key")) for l in legs}
    fixtures = {_bb532_fixture_key_from_candidate(l) for l in legs}

    family_diversity = len(families) / max(1, leg_count)
    fixture_diversity = len(fixtures) / max(1, leg_count)
    diversity_score = round((family_diversity * 55) + (fixture_diversity * 45))
    diversity_score = max(60, min(100, diversity_score))

    value_score = _bb532_special_combo_value_score(odds, leg_count)
    coverage_score = 94 if avg_bookmakers >= 5 else (84 if avg_bookmakers >= 3 else 70)

    risk_penalty = 0
    if leg_count == 3:
        risk_penalty += 5
    elif leg_count >= 4:
        risk_penalty += 10
    if odds > SPECIALS_COMBO_IDEAL_MAX_ODDS:
        risk_penalty += 6
    if len(families) == 1:
        risk_penalty += 10
    if len(fixtures) == 1:
        risk_penalty += 8

    final_score = round(
        (avg_score * 0.48)
        + (value_score * 0.22)
        + (diversity_score * 0.18)
        + (coverage_score * 0.12)
        - risk_penalty
    )
    final_score = max(0, min(100, int(final_score)))

    first = legs[0]
    combo_label = _bb532_combo_label(leg_count)
    fixture_names = []
    for leg in legs:
        fx = str(leg.get("fixture") or "")
        if fx and fx not in fixture_names:
            fixture_names.append(fx)

    reasons = [
        f"Built as a mixed Specials {combo_label.lower()} rather than separate single tips",
        "Legs are selected from the strongest cached Specials markets",
        "Scored on leg quality, combined price, market mix and bookmaker coverage",
    ]
    if len(families) >= 2:
        reasons.append("Uses a mix of markets instead of repeating the same angle")
    if len(fixtures) >= 2:
        reasons.append("Spread across more than one fixture to reduce single-game dependency")

    return {
        "kind": "combo",
        "event": first.get("event"),
        "fixture": " / ".join(fixture_names[:4]) if fixture_names else first.get("fixture"),
        "home_team": first.get("home_team"),
        "away_team": first.get("away_team"),
        "kickoff_time": first.get("kickoff_time"),
        "sport_key": first.get("sport_key"),
        "market_key": "combo:" + "+".join(sorted(families)),
        "selection": " + ".join(_special_leg_text(l) for l in legs),
        "legs": legs,
        "best_price": odds,
        "score": final_score,
        "reasons": reasons[:5],
        "bookmaker_count": int(round(avg_bookmakers)),
        "type": f"💎 SPECIALS {combo_label}",
        "combo_label": combo_label,
        "combo_components": {
            "average_leg_score": int(round(avg_score)),
            "value_score": int(value_score),
            "diversity_score": int(diversity_score),
            "coverage_score": int(coverage_score),
            "risk_penalty": int(risk_penalty),
        },
    }


def build_special_combos_from_candidates(candidates, max_combos=40):
    strong_legs = []
    for c in candidates or []:
        # Keep usable legs below posting threshold so combos can still form, but reject weak noise.
        if int(c.get("score", 0) or 0) < max(70, SPECIALS_MIN_SCORE - 16):
            continue
        if _special_decimal(c) <= 1:
            continue
        strong_legs.append(c)

    # Pre-filter to protect runtime/API; this is all local cached analysis, no new API calls.
    strong_legs.sort(key=lambda x: (int(x.get("score", 0) or 0), int(x.get("bookmaker_count", 0) or 0), -abs(float(x.get("best_price", 0) or 0) - 2.0)), reverse=True)
    strong_legs = strong_legs[:18]

    combos = []
    min_size = max(2, SPECIALS_COMBO_MIN_LEGS)
    max_size = min(SPECIALS_COMBO_MAX_LEGS, len(strong_legs), 4)

    for size in range(min_size, max_size + 1):
        for parts in itertools.combinations(strong_legs, size):
            combo = assess_special_combo(parts)
            if not combo:
                continue
            odds = float(combo.get("best_price", 0) or 0)
            # Keep diagnostics realistic; no silly 50/1 monster combos.
            if odds > SPECIALS_COMBO_MAX_ODDS * 1.35:
                continue
            combos.append(combo)

    unique = {}
    for combo in combos:
        key = tuple(sorted((str(l.get("fixture")), str(l.get("market_key")), str(l.get("selection"))) for l in combo.get("legs", [])))
        if key not in unique or int(combo.get("score", 0)) > int(unique[key].get("score", 0)):
            unique[key] = combo

    combos = list(unique.values())
    # Prefer qualifying 3/4-leg combos when scores are close, but never at the expense of quality.
    combos.sort(key=lambda c: (int(c.get("score", 0) or 0), min(len(c.get("legs", [])), 4), -abs(float(c.get("best_price", 0) or 0) - 6.0)), reverse=True)
    return combos[:max_combos]


def build_special_card(candidate):
    score = int(candidate.get("score", 0) or 0)
    odds = float(candidate.get("best_price", 0) or 0)
    is_combo = candidate.get("kind") == "combo" or bool(candidate.get("legs"))
    header_type = candidate.get("type", "📈 MARKET SPECIAL")
    lines = [
        "⭐ <b>THE BLACK BOOK SPECIAL</b>",
        "━━━━━━━━━━━━━━",
        "",
        f"{header_type}",
        "",
    ]

    if is_combo:
        lines.append(f"<b>🎯 {candidate.get('combo_label', _bb532_combo_label(len(candidate.get('legs', []))))} Selection</b>")
        lines.append("")
        for i, leg in enumerate(candidate.get("legs", []), start=1):
            lines.append(f"<b>{i}. {fixture_display(leg.get('home_team'), leg.get('away_team'))}</b>")
            lines.append(f"🕒 {kickoff_text(leg.get('kickoff_time'))}")
            lines.append(f"🎯 {_special_leg_text(leg)}")
            lines.append(f"📊 {format_odds(_special_decimal(leg))} | <code>{leg.get('market_key')}</code>")
            lines.append("")
        lines.append(f"📊 Combined Odds: <b>{format_odds(odds)}</b>")
    else:
        lines.extend([
            f"<b>{fixture_display(candidate.get('home_team'), candidate.get('away_team'))}</b>",
            f"🏆 {compact_league_name(candidate.get('sport_key'))} | 🕒 {kickoff_text(candidate.get('kickoff_time'))}",
            "",
            f"🎯 <b>{candidate.get('selection')}</b>",
            f"📊 Odds: <b>{format_odds(odds)}</b>",
        ])

    lines.extend([
        f"💎 Rating: <b>{special_rating(score)}</b>",
        f"🧠 Special Score: <b>{score}/100</b>",
    ])

    if candidate.get("combo_components"):
        cc = candidate.get("combo_components", {})
        lines.extend([
            "",
            "<b>Decision Score</b>",
            f"• Leg quality: <b>{cc.get('average_leg_score', 0)}/100</b>",
            f"• Odds value: <b>{cc.get('value_score', 0)}/100</b>",
            f"• Market/fixture mix: <b>{cc.get('diversity_score', 0)}/100</b>",
            f"• Coverage: <b>{cc.get('coverage_score', 0)}/100</b>",
            f"• Risk penalty: <b>-{cc.get('risk_penalty', 0)}</b>",
        ])

    lines.append("")
    lines.append("<b>Why it made Specials</b>")
    for reason in candidate.get("reasons", [])[:5]:
        lines.append(f"• {reason}")

    lines.extend([
        "",
        "<i>Specials are combo-first. Singles only post if no strong double/treble/4-fold qualifies.</i>",
        "",
        "📚 The Black Book",
        "Find The Edge.",
    ])
    return "\n".join(lines)


def find_special_candidates_from_event_odds_with_combos(events, max_candidates=None):
    singles, diagnostics, errors = find_special_candidates_from_event_odds(events, max_candidates=60)
    combos = build_special_combos_from_candidates(singles, max_combos=40)
    max_candidates = max_candidates or 12
    # Diagnostics still expose singles, but posting is combo-first.
    combined = combos + singles
    combined.sort(key=lambda r: (1 if r.get("kind") == "combo" else 0, int(r.get("score", 0) or 0), float(r.get("best_price", 0) or 0)), reverse=True)
    return combined[:max_candidates], singles, combos, diagnostics, errors


def send_specials_from_scan(events=None, target_date=None, sport_keys=None, force_refresh=False):
    """v5.3.2: Specials channel posts one strongest mixed combo first."""
    if not SPECIALS_ENABLED:
        return {"posted": 0, "candidates": 0, "errors": []}
    if target_date is None:
        target_date = london_today()

    analysis = get_cached_specials_analysis(target_date, sport_keys or FOOTBALL_SPORT_KEYS, force_refresh=force_refresh)
    combos = analysis.get("combos", []) or []
    singles = analysis.get("singles", []) or []

    qualifying_combos = [c for c in combos if int(c.get("score", 0)) >= SPECIALS_COMBO_MIN_SCORE]
    qualifying_singles = [c for c in singles if int(c.get("score", 0)) >= SPECIALS_MIN_SCORE]

    # Main requirement: one mixed double/treble/4-fold. Singles are fallback only.
    posting_pool = qualifying_combos[:SPECIALS_COMBO_POSTS] if qualifying_combos else qualifying_singles[:max(1, SPECIALS_MAX_POSTS)]

    posted = 0
    send_errors = []
    for candidate in posting_pool:
        response = send_to_specials_topic(build_special_card(candidate))
        if getattr(response, "status_code", 500) == 200:
            posted += 1
        else:
            send_errors.append(getattr(response, "text", "special send failed"))

    return {
        "posted": posted,
        "candidates": len(posting_pool),
        "combo_candidates": len(qualifying_combos),
        "single_candidates": len(qualifying_singles),
        "errors": (analysis.get("event_errors", []) or []) + (analysis.get("errors", []) or []) + send_errors,
    }



# ============================================================
# v5.3.2b Command Safety Override
# Requirement:
# - /scanfootball and /scan are cache-only SVR scans.
# - /scanfootball must NOT run Specials or market discovery.
# - Only admins can force fresh API work.
# - /forcefootball = admin-only SVR refresh.
# - /forcespecials = admin-only Specials refresh/post.
# - /specials = cache-only member view/post summary, no API refresh.
# ============================================================

try:
    VERSION = "THE BLACK BOOK v5.3.2b"
    LATEST_CHANGES.insert(0, "v5.3.2b Command Safety: /scanfootball is now cache-only SVR, Specials are separated, and only admins can force API refreshes.")
except Exception:
    pass


def _bb532b_no_api_notice(target_date=None, league_key=None):
    return "\n".join([
        "🧊 <b>CACHE ONLY MODE</b>",
        "",
        f"Date: <b>{scan_date_label(target_date or london_today())}</b>",
        f"League: <b>{league_display_name(league_key or 'default')}</b>",
        "",
        "No fresh API scan was triggered.",
        "Fixtures/odds were not cached yet or the cache was empty.",
        "",
        "Admins can use <code>/forcefootball today</code> to rebuild SVR cache, or <code>/forcespecials today</code> for Specials.",
    ])


def scan_football_cache_only(target_date=None, sport_keys=None):
    """Cache-only SVR scan. Never calls The Odds API and never runs Specials."""
    target_date = target_date or london_today()
    sport_keys = sport_keys or FOOTBALL_SPORT_KEYS
    events, errors, source = get_events_for_date(target_date, sport_keys, allow_refresh=False)
    scored_events = []
    for event in events or []:
        scored = score_football_event(event)
        if not scored:
            continue
        setup = select_best_setup(scored)
        assessed_score = fixture_assessment_score(scored, setup)
        if assessed_score < get_score_threshold():
            continue
        message = build_football_setup_message(scored)
        if not message:
            continue
        scored["message"] = message
        scored["assessment_score"] = assessed_score
        scored["setup"] = setup
        scored_events.append(scored)
    scored_events.sort(key=lambda item: item.get("assessment_score", item.get("score", 0)), reverse=True)
    return scored_events[:MAX_FOOTBALL_POSTS], errors, len(events or []), source


def run_football_scan_cache_only(post_to_topic=True, target_date=None, sport_keys=None, league_key=None):
    """Member-safe /scanfootball. Reads cache only and does not touch Specials."""
    setups, errors, scanned_count, source = scan_football_cache_only(target_date, sport_keys)
    posts_sent = 0
    send_errors = []
    if post_to_topic:
        for setup in setups:
            response = send_to_football_topic(setup["message"])
            if getattr(response, "status_code", 500) == 200:
                posts_sent += 1
            else:
                send_errors.append(getattr(response, "text", "Telegram send failed"))
    summary = (
        "📖 <b>THE BLACK BOOK SCAN</b>\n\n"
        f"📅 Date: <b>{scan_date_label(target_date or london_today())}</b>\n"
        f"🏆 League: <b>{league_display_name(league_key)}</b>\n"
        f"Source: <b>{source}</b>\n"
        f"⚽ Fixtures: <b>{scanned_count}</b>\n"
        f"🔥 SVR Setups: <b>{len(setups)}</b>\n"
        f"📤 Posted: <b>{posts_sent}</b>\n"
        f"⚙️ Score: <b>{get_score_threshold()}</b>\n\n"
        "<i>Cache-only: /scanfootball does not refresh fixtures, discover markets, or run Specials.</i>\n"
    )
    if not setups:
        summary += "\nNo qualifying cached SVR setups found.\n"
    if errors:
        summary += "\n<b>Cache/API notes:</b>\n" + "\n".join([f"• {e}" for e in errors[:5]]) + "\n"
    if send_errors:
        summary += "\n<b>Telegram send errors:</b>\n" + "\n".join(send_errors[:3]) + "\n"
    return {"setups": setups, "errors": errors, "scanned_count": scanned_count, "posts_sent": posts_sent, "summary": summary, "source": source}


def run_football_scan_force_refresh(post_to_topic=True, target_date=None, sport_keys=None, league_key=None):
    """Admin-only SVR refresh. Does not run Specials."""
    target_date = target_date or london_today()
    sport_keys = sport_keys or FOOTBALL_SPORT_KEYS
    events, errors = refresh_football_cache(target_date, sport_keys)
    # Analyse the newly saved cache without triggering Specials.
    result = run_football_scan_cache_only(post_to_topic=post_to_topic, target_date=target_date, sport_keys=sport_keys, league_key=league_key)
    result["errors"] = (errors or []) + (result.get("errors") or [])
    result["summary"] += "\n✅ <b>Admin force refresh completed for SVR only.</b>\n⭐ Specials were not run by this command. Use <code>/forcespecials</code> separately.\n"
    return result


def build_cached_specials_message(args_text=""):
    """Member-safe Specials view. Reads existing Specials analysis only; no force refresh."""
    target_date, _, sport_keys, league_key = parse_scan_args(args_text or "today")
    key = _bb532_specials_cache_key(target_date, sport_keys)
    cache, bucket = _bb532_cache_bucket("specials_analysis")
    record = bucket.get(key)
    if not record:
        return "\n".join([
            "⭐ <b>THE BLACK BOOK SPECIALS</b>",
            "",
            f"Date: <b>{scan_date_label(target_date)}</b>",
            f"League: <b>{league_display_name(league_key)}</b>",
            "",
            "No cached Specials combo is ready yet.",
            "",
            "<i>No API refresh was triggered. Specials are built by the scheduler or admin-only /forcespecials.</i>",
        ])
    combos = record.get("combos", []) or []
    singles = record.get("singles", []) or []
    qualifying_combos = [c for c in combos if int(c.get("score", 0) or 0) >= SPECIALS_COMBO_MIN_SCORE]
    qualifying_singles = [c for c in singles if int(c.get("score", 0) or 0) >= SPECIALS_MIN_SCORE]
    best = (qualifying_combos[:1] or qualifying_singles[:1])
    lines = [
        "⭐ <b>THE BLACK BOOK SPECIALS</b>",
        "",
        f"Date: <b>{scan_date_label(target_date)}</b>",
        f"League: <b>{league_display_name(league_key)}</b>",
        f"Source: <b>cached analysis</b>",
        f"Cached at: <code>{record.get('saved_at', 'unknown')}</code>",
        "",
        f"Combo candidates: <b>{len(combos)}</b>",
        f"Qualifying combos: <b>{len(qualifying_combos)}</b>",
        f"Qualifying singles fallback: <b>{len(qualifying_singles)}</b>",
    ]
    if best:
        candidate = best[0]
        lines.extend([
            "",
            "<b>Best cached Special</b>",
            f"{candidate.get('type', 'Special')} | <b>{candidate.get('score', 0)}/100</b>",
            f"Odds: <b>{format_odds(candidate.get('best_price', 0))}</b>",
            f"Selection: <b>{candidate.get('selection', 'Cached Special')}</b>",
        ])
    else:
        lines.extend(["", "No qualifying cached Special currently passes threshold."])
    lines.extend(["", "<i>Cache-only: /specials does not call the API. Admins can use /forcespecials to refresh/post.</i>"])
    return "\n".join(lines)


# Keep a reference to the previous webhook, then intercept high-risk commands safely.
_BB532B_PREVIOUS_TELEGRAM_WEBHOOK = app.view_functions.get("telegram_webhook", telegram_webhook_v41)


def telegram_webhook_v532b():
    try:
        update = request.get_json(force=True) or {}
        message = update.get("message") or update.get("edited_message")
        if not message:
            return _BB532B_PREVIOUS_TELEGRAM_WEBHOOK()
        text = str(message.get("text", "") or "").strip()
        if not text.startswith("/"):
            return _BB532B_PREVIOUS_TELEGRAM_WEBHOOK()
        chat = message.get("chat", {}) or {}
        chat_id = chat.get("id")
        thread_id = message.get("message_thread_id")
        from_user = message.get("from", {}) or {}
        from_user_id = from_user.get("id")
        lower_text = text.lower()
        command = text.split()[0]
        args_text = text[len(command):].strip()
        tg_response = None

        # Admin-only force/expensive commands.
        force_prefixes = (
            "/forcefootball", "/refreshodds", "/reloadfixtures", "/forcespecials", "/postspecials",
            "/discovermarkets", "/marketsfootball", "/marketcheck", "/findspecials", "/specialscheck",
            "/apiusage", "/clearcache"
        )
        if lower_text.startswith(force_prefixes) and not is_admin_user(from_user_id):
            return jsonify({"ok": True, "ignored": "admin_only_force_command"}), 200

        if lower_text.startswith("/forcefootball") or lower_text.startswith("/refreshodds") or lower_text.startswith("/reloadfixtures"):
            target_date, _, sport_keys, league_key = parse_scan_args(args_text or "today")
            result = run_football_scan_force_refresh(post_to_topic=True, target_date=target_date, sport_keys=sport_keys, league_key=league_key)
            tg_response = send_admin_reply(result.get("summary", "SVR force refresh completed."))

        elif lower_text.startswith("/scanfootball") or lower_text.startswith("/scan") or lower_text.startswith("/scantomorrow"):
            scan_args = "tomorrow" if lower_text.startswith("/scantomorrow") else args_text
            target_date, _, sport_keys, league_key = parse_scan_args(scan_args)
            result = run_football_scan_cache_only(post_to_topic=True, target_date=target_date, sport_keys=sport_keys, league_key=league_key)
            if result.get("scanned_count", 0) <= 0 and result.get("source") == "cache_missing":
                tg_response = send_to_members_chat(_bb532b_no_api_notice(target_date, league_key))
            else:
                tg_response = send_to_members_chat(build_member_scan_summary(result, target_date, league_key))

        elif lower_text.startswith("/specials"):
            # Member-safe: view cached Specials only. No force refresh and no API calls.
            tg_response = send_telegram_message(chat_id, build_cached_specials_message(args_text or "today"), thread_id=thread_id)

        elif lower_text.startswith("/forcespecials") or lower_text.startswith("/postspecials"):
            tg_response = send_admin_reply(force_specials_post(args_text or "today"))

        elif lower_text.startswith("/findspecials") or lower_text.startswith("/specialscheck"):
            tg_response = send_admin_reply(build_findspecials_message(args_text or "today"))

        elif lower_text.startswith("/marketsfootball") or lower_text.startswith("/marketcheck") or lower_text.startswith("/discovermarkets"):
            tg_response = send_admin_reply(build_marketsfootball_message(args_text or "today"))

        elif lower_text.startswith("/apiusage"):
            tg_response = send_admin_reply(build_apiusage_message())

        elif lower_text.startswith("/clearcache"):
            save_cache_state({"football": {}, "v532": {}})
            tg_response = send_admin_reply("🧊 Cache cleared.")

        else:
            return _BB532B_PREVIOUS_TELEGRAM_WEBHOOK()

        return jsonify({"ok": getattr(tg_response, "status_code", 500) == 200, "telegram_status": getattr(tg_response, "status_code", 500)}), 200
    except Exception as e:
        try:
            send_to_testing("⚠️ <b>The Black Book</b>\n\nv5.3.2b command safety error: " + str(e)[:300])
        except Exception:
            pass
        return jsonify({"ok": False, "error": str(e)}), 500


app.view_functions["telegram_webhook"] = telegram_webhook_v532b

# ============================================================
# v5.3.2c POLL RESTORE PATCH
# ------------------------------------------------------------
# Restores Community Verdict polls after official SVR cards while
# keeping the v5.3.2b API-safety rules:
# - /scanfootball remains cache-only.
# - /scanfootball does not run Specials.
# - Force refresh remains admin-only.
# - Polls only post after official SVR cards that are actually posted.
# - Polls are not posted for /preview, /showallfootball, /specials, or cache views.
# ============================================================

try:
    VERSION = "THE BLACK BOOK v5.3.2c"
    LATEST_CHANGES.insert(0, "v5.3.2c Community Verdict polls restored for cache-only SVR posts without re-enabling Specials/API-heavy scan behaviour.")
except Exception:
    pass


def _bb532c_send_official_svr_card_with_poll(setup, target_date=None):
    """Post one official SVR card, log it, then post the fixture-specific poll."""
    result = {
        "posted": False,
        "logged": False,
        "poll_sent": False,
        "message_id": None,
        "errors": [],
    }

    response = send_to_football_topic(setup.get("message", ""))
    if getattr(response, "status_code", 500) != 200:
        result["errors"].append(getattr(response, "text", "SVR card send failed"))
        return result

    result["posted"] = True

    try:
        result["message_id"] = ((response.json().get("result") or {}).get("message_id"))
    except Exception:
        result["message_id"] = None

    # Keep ledger logging attached to official SVR posting, not scanning.
    try:
        rec = log_official_pick(
            setup.get("event", {}),
            setup.get("setup", {}),
            setup.get("assessment_score", setup.get("score", 0)),
            source="svr",
            posted_topic="football_svr",
            posted_message_id=result["message_id"],
        )
        result["logged"] = bool(rec)
    except Exception as exc:
        result["errors"].append("Ledger: " + clean_api_error(exc))

    # Polls must mirror the actual card routes and stay in Football SVR.
    try:
        poll_response = send_fixture_challenge_poll(
            setup,
            target_date or london_today(),
            route_name="football_svr",
            reply_to_message_id=result["message_id"],
        )
        if getattr(poll_response, "status_code", 500) == 200:
            result["poll_sent"] = True
        else:
            result["errors"].append(getattr(poll_response, "text", "Poll send failed"))
    except Exception as exc:
        result["errors"].append("Poll: " + clean_api_error(exc))

    return result


# Override v5.3.2b cache-only scan posting so polls are restored.
def run_football_scan_cache_only(post_to_topic=True, target_date=None, sport_keys=None, league_key=None):
    """Member-safe /scanfootball. Cache-only SVR, no Specials, with Community Verdict polls restored."""
    setups, errors, scanned_count, source = scan_football_cache_only(target_date, sport_keys)
    posts_sent = 0
    polls_sent = 0
    logged = 0
    send_errors = []

    if post_to_topic:
        for setup in setups:
            post_result = _bb532c_send_official_svr_card_with_poll(setup, target_date or london_today())
            if post_result.get("posted"):
                posts_sent += 1
            if post_result.get("poll_sent"):
                polls_sent += 1
            if post_result.get("logged"):
                logged += 1
            send_errors.extend(post_result.get("errors") or [])

    summary = (
        "📖 <b>THE BLACK BOOK SCAN</b>\n\n"
        f"📅 Date: <b>{scan_date_label(target_date or london_today())}</b>\n"
        f"🏆 League: <b>{league_display_name(league_key)}</b>\n"
        f"Source: <b>{source}</b>\n"
        f"⚽ Fixtures: <b>{scanned_count}</b>\n"
        f"🔥 SVR Setups: <b>{len(setups)}</b>\n"
        f"📤 Posted: <b>{posts_sent}</b>\n"
        f"📒 Logged: <b>{logged}</b>\n"
        f"🗳️ Polls: <b>{polls_sent}</b>\n"
        f"⚙️ Score: <b>{get_score_threshold()}</b>\n\n"
        "<i>Cache-only: /scanfootball does not refresh fixtures, discover markets, or run Specials.</i>\n"
    )
    if not setups:
        summary += "\nNo qualifying cached SVR setups found.\n"
    if errors:
        summary += "\n<b>Cache/API notes:</b>\n" + "\n".join([f"• {e}" for e in errors[:5]]) + "\n"
    if send_errors:
        summary += "\n<b>Telegram send errors:</b>\n" + "\n".join(send_errors[:5]) + "\n"

    return {
        "setups": setups,
        "errors": errors,
        "scanned_count": scanned_count,
        "posts_sent": posts_sent,
        "logged": logged,
        "polls_sent": polls_sent,
        "summary": summary,
        "source": source,
    }


# Override admin force refresh too: refresh SVR cache, then post SVR cards with polls, still no Specials.
def run_football_scan_force_refresh(post_to_topic=True, target_date=None, sport_keys=None, league_key=None):
    """Admin-only SVR refresh. Posts SVR + polls, but never runs Specials."""
    target_date = target_date or london_today()
    sport_keys = sport_keys or FOOTBALL_SPORT_KEYS
    events, errors = refresh_football_cache(target_date, sport_keys)
    result = run_football_scan_cache_only(
        post_to_topic=post_to_topic,
        target_date=target_date,
        sport_keys=sport_keys,
        league_key=league_key,
    )
    result["errors"] = (errors or []) + (result.get("errors") or [])
    result["summary"] += "\n✅ <b>Admin force refresh completed for SVR only.</b>\n🗳️ Community Verdict polls restored.\n⭐ Specials were not run by this command. Use <code>/forcespecials</code> separately.\n"
    return result


# ============================================================
# v5.3.2d Assistant Cache Grounding + Result Checking Clarity
# Requirement:
# - Conversational assistant checks live cached SVR first, then cached Specials,
#   then ledger/history.
# - No assistant reply should trigger an API scan.
# - Stop duplicate assistant replies.
# - Result checking remains admin/scheduler controlled and uses Odds API scores
#   endpoint for settlement only, not normal member chats.
# ============================================================

try:
    VERSION = "THE BLACK BOOK v5.3.2d"
    LATEST_CHANGES.insert(0, "v5.3.2d Assistant Grounding: member questions now read cached SVR/Specials before ledger, duplicate replies are cooled down, and result checking is clarified.")
except Exception:
    pass

ASSISTANT_REPLY_COOLDOWN_SECONDS = int(os.environ.get("ASSISTANT_REPLY_COOLDOWN_SECONDS", "12") or 12)
ASSISTANT_DUPLICATE_CACHE = {}


def _bb532d_candidate_combo_from_setup(setup):
    if not setup:
        return None
    # For member chat, favour Value first because it is usually the actual Bot Pick,
    # then Safe, then Risky. Full card still lives in Football SVR.
    return setup.get("value") or setup.get("safe") or setup.get("risky")


def _bb532d_combo_to_pick_like(scored, combo, label=None):
    event = (scored or {}).get("event", {})
    setup = (scored or {}).get("setup", {})
    category = label or "VALUE"
    if combo == setup.get("safe"):
        category = "SAFE"
    elif combo == setup.get("risky"):
        category = "RISKY"
    elif combo == setup.get("value"):
        category = "VALUE"
    fixture = f"{event.get('home_team', 'Home')} vs {event.get('away_team', 'Away')}"
    odds = float((combo or {}).get("odds", 0) or 0)
    return {
        "selection": compact_legs((combo or {}).get("leg_names", [])) if combo else "Selection",
        "fixture": fixture,
        "category": category,
        "odds_decimal": odds,
        "odds_fractional": format_odds(odds) if odds else "N/A",
        "fixture_score": int((scored or {}).get("assessment_score", (scored or {}).get("score", 0)) or 0),
        "confidence_score": int((combo or {}).get("score", setup.get("best_combo_score", 0)) or 0),
        "kickoff": kickoff_text(event.get("commence_time")),
        "home_team": event.get("home_team"),
        "away_team": event.get("away_team"),
        "notes": "Cached SVR setup from today's Black Book analysis.",
    }


def cached_svr_picks_for_date(target_date=None, sport_keys=None):
    """Read cached SVR setups only. Never calls The Odds API."""
    target_date = target_date or london_today()
    try:
        setups, errors, scanned_count, source = scan_football_cache_only(target_date, sport_keys or FOOTBALL_SPORT_KEYS)
    except Exception:
        return [], ["cached SVR read failed"], 0, "error"
    picks = []
    for scored in setups or []:
        setup = scored.get("setup", {})
        for label, combo in (("SAFE", setup.get("safe")), ("VALUE", setup.get("value")), ("RISKY", setup.get("risky"))):
            if combo:
                picks.append(_bb532d_combo_to_pick_like(scored, combo, label=label))
    # Deduplicate identical selections for the same fixture/category.
    unique = {}
    for p in picks:
        key = (p.get("fixture"), p.get("category"), p.get("selection"))
        if key not in unique or pick_strength(p) > pick_strength(unique[key]):
            unique[key] = p
    picks = list(unique.values())
    picks.sort(key=pick_strength, reverse=True)
    return picks, errors, scanned_count, source


def best_cached_or_ledger_pick(target_date=None, category=None):
    target_date = target_date or london_today()
    cached, _, _, _ = cached_svr_picks_for_date(target_date)
    if category:
        cached = [p for p in cached if str(p.get("category", "")).upper() == str(category).upper()]
    if cached:
        return max(cached, key=pick_strength)
    return best_ledger_pick(target_date, category=category)


def all_cached_or_ledger_picks(target_date=None):
    target_date = target_date or london_today()
    cached, _, _, _ = cached_svr_picks_for_date(target_date)
    if cached:
        return cached, "cache"
    return ledger_picks_for_date(target_date, include_all=False), "ledger"


def cached_specials_summary_for_assistant(target_date=None, sport_keys=None):
    target_date = target_date or london_today()
    sport_keys = sport_keys or FOOTBALL_SPORT_KEYS
    try:
        key = _bb532_specials_cache_key(target_date, sport_keys)
        cache, bucket = _bb532_cache_bucket("specials_analysis")
        record = bucket.get(key) or {}
    except Exception:
        return None
    combos = record.get("combos", []) or []
    singles = record.get("singles", []) or []
    qualifying_combos = [c for c in combos if int(c.get("score", 0) or 0) >= SPECIALS_COMBO_MIN_SCORE]
    qualifying_singles = [c for c in singles if int(c.get("score", 0) or 0) >= SPECIALS_MIN_SCORE]
    best = None
    kind = None
    if qualifying_combos:
        best = sorted(qualifying_combos, key=lambda c: (int(c.get("score", 0) or 0), len(c.get("legs", []) or [])), reverse=True)[0]
        kind = "Combo"
    elif qualifying_singles:
        best = sorted(qualifying_singles, key=lambda c: int(c.get("score", 0) or 0), reverse=True)[0]
        kind = "Single"
    if not best:
        return {"ready": False, "record": record, "combo_count": len(qualifying_combos), "single_count": len(qualifying_singles)}
    return {"ready": True, "kind": kind, "best": best, "record": record, "combo_count": len(qualifying_combos), "single_count": len(qualifying_singles)}


def format_special_for_assistant(candidate, label="Best Special"):
    if not candidate:
        return "No cached Special is ready yet."
    score = int(candidate.get("score", 0) or 0)
    odds = candidate.get("odds") or candidate.get("best_price")
    selection = candidate.get("selection") or "Special"
    fixture = candidate.get("fixture")
    if not fixture:
        fixture = f"{candidate.get('home_team', 'Home')} vs {candidate.get('away_team', 'Away')}"
    return "\n".join([
        f"⭐ <b>{label}</b>",
        f"<b>{selection}</b>",
        f"<i>{fixture}</i>",
        f"{format_odds(odds)} | {score}/100",
    ])


def build_assistant_today_summary(from_user, target_date=None):
    target_date = target_date or london_today()
    picks, source = all_cached_or_ledger_picks(target_date)
    specials = cached_specials_summary_for_assistant(target_date)
    best = max(picks, key=pick_strength, default=None)
    lines = [assistant_prefix(from_user), f"📅 <b>{scan_date_label(target_date)}</b>", ""]

    if picks:
        lines.extend([
            f"✅ We've got <b>{len(picks)}</b> Black Book SVR route{'s' if len(picks) != 1 else ''} available.",
            f"Source: <b>{'live cache' if source == 'cache' else 'ledger'}</b>",
            "",
        ])
        lines.extend([format_pick_premium(best, "Best Bet"), ""])
        # Show quick category count so members know what exists without opening every topic.
        counts = {}
        for p in picks:
            cat = str(p.get("category", "OTHER")).upper()
            counts[cat] = counts.get(cat, 0) + 1
        bits = []
        for cat, emoji in (("SAFE", "🟢"), ("VALUE", "🟡"), ("RISKY", "🔴"), ("ACCA", "🎟️")):
            if counts.get(cat):
                bits.append(f"{emoji} {cat.title()}: {counts[cat]}")
        if bits:
            lines.extend([" | ".join(bits), ""])
        if specials and specials.get("ready"):
            lines.extend([format_special_for_assistant(specials.get("best"), "Top Special"), ""])
        lines.extend([
            "📍 Full SVR cards are in ⚽ <b>Football SVR</b>.",
            "Ask me <i>why</i>, <i>best bet</i>, <i>safest</i>, or <i>split £20</i> and I'll break it down.",
            "",
            "<i>Find The Edge.</i>",
        ])
        return "\n".join(lines)

    if specials and specials.get("ready"):
        lines.extend([
            "No SVR pick is cached yet, but there is a Specials card ready.",
            "",
            format_special_for_assistant(specials.get("best"), "Best Special"),
            "",
            "📍 Full card is in ⭐ <b>Specials</b>.",
            "",
            "<i>Find The Edge.</i>",
        ])
        return "\n".join(lines)

    lines.extend([
        "🧊 <b>Quiet day so far.</b>",
        "",
        "I can't see any cached SVR picks or cached Specials for this date yet.",
        "No fresh API scan was triggered from this chat reply.",
        "",
        "📍 Check ⚽ <b>Football SVR</b> after the scheduled scan, or an admin can use <code>/forcefootball today</code>.",
        "",
        "<i>Find The Edge.</i>",
    ])
    return "\n".join(lines)


def build_assistant_best_bet(from_user, target_date=None, category=None):
    target_date = target_date or london_today()
    p = best_cached_or_ledger_pick(target_date, category=category)
    lines = [assistant_prefix(from_user), f"📅 <b>{scan_date_label(target_date)}</b>", ""]
    if not p:
        label = f"{category} " if category else ""
        lines.extend([
            f"No {label}pick is available in cache or ledger for that date yet.",
            "I won't force an answer without Black Book data behind it.",
            "",
            "📍 Check ⚽ <b>Football SVR</b> once the scan has posted.",
        ])
        return "\n".join(lines)
    title = "Best Bet"
    if category == "SAFE":
        title = "Safest Pick"
    elif category == "VALUE":
        title = "Best Value Pick"
    elif category == "RISKY":
        title = "Risky Pick"
    lines.extend([
        format_pick_premium(p, title),
        "",
        "<b>BBIE Verdict</b>",
        f"Confidence: <b>{p.get('fixture_score', 0)}/100</b>",
        f"Category: <b>{p.get('category')}</b>",
        "Status: <b>Available from Black Book cache/ledger ✅</b>",
    ])
    return "\n".join(lines)


def build_assistant_pick_explain(from_user, topic_name, target_date=None):
    target_date = target_date or london_today()
    category = "ACCA" if topic_name == "football_accas" else None
    p = best_cached_or_ledger_pick(target_date, category=category) or best_cached_or_ledger_pick(target_date)
    lines = [assistant_prefix(from_user), "🧠 <b>Quick Explanation</b>", ""]
    if not p:
        lines.extend([
            "I can't explain a specific pick yet because there isn't a cached or logged pick for that date.",
            "Once a selection is posted, I can explain the score, category, odds and confidence.",
        ])
        return "\n".join(lines)
    lines.extend([
        f"<b>{p.get('fixture')}</b>",
        f"🎯 {p.get('selection')}",
        f"Category: <b>{p.get('category')}</b>",
        f"Odds: <b>{p.get('odds_fractional')}</b>",
        f"Confidence: <b>{p.get('fixture_score', 0)}/100</b>",
        "",
        "I like it because it passed the Black Book threshold and ranked as one of the strongest available routes from the cached analysis.",
        "It still carries normal football risk, so I wouldn't over-stake it.",
        "",
        "<b>BBIE Verdict</b>",
        f"Status: <b>{'Published / cached ✅' if p else 'Not available ❌'}</b>",
    ])
    return "\n".join(lines)


def build_assistant_specials(from_user, target_date=None):
    target_date = target_date or london_today()
    summary = cached_specials_summary_for_assistant(target_date)
    lines = [assistant_prefix(from_user), "⭐ <b>Specials</b>", ""]
    if summary and summary.get("ready"):
        lines.extend([
            format_special_for_assistant(summary.get("best"), "Best Specials Combo" if summary.get("kind") == "Combo" else "Best Special"),
            "",
            f"Combos ready: <b>{summary.get('combo_count', 0)}</b>",
            f"Singles fallback: <b>{summary.get('single_count', 0)}</b>",
            "",
            "📍 Full card is in ⭐ <b>Specials</b>.",
        ])
    else:
        lines.extend([
            "No cached Specials combo is ready yet.",
            "Specials are built by the scheduler or admin-only <code>/forcespecials</code> — member chat won't trigger a fresh API scan.",
        ])
    return "\n".join(lines)


def build_result_checking_message():
    result = auto_result_check_and_settle()
    lines = [
        "🧠 <b>THE BLACK BOOK RESULT CHECK</b>",
        "",
        f"Open picks checked: <b>{result.get('checked', 0)}</b>",
        f"Auto-settled: <b>{result.get('settled', 0)}</b>",
        "",
    ]
    if result.get("messages"):
        lines.append("<b>Settlement Log</b>")
        for msg in result.get("messages", [])[:10]:
            lines.append(f"• {msg}")
    else:
        lines.append("No completed score-derived SVR picks were ready to settle yet.")
    if result.get("errors"):
        lines.append("")
        lines.append("<b>API Notes</b>")
        for err in result.get("errors", [])[:5]:
            lines.append(f"• {err}")
    lines.extend([
        "",
        "<b>How settlement works</b>",
        "• Uses The Odds API scores endpoint.",
        "• Matches by event ID first, then home/away/kickoff fallback.",
        "• Auto-settles Team Win, Over/Under 2.5, BTTS and simple combos from those legs.",
        "• Player shots, corners and cards need market-specific settlement later unless a reliable results source is added.",
    ])
    return "\n".join(lines)


def _bb532d_duplicate_key(chat_id, user_id, text):
    return f"{chat_id}|{user_id}|{normalise_ai_text(text)[:120]}"


def handle_ai_assistant_message(chat_id, message, from_user):
    text = str(message.get("text", "") or "").strip()
    if (from_user or {}).get("is_bot"):
        return None
    if not assistant_should_respond(text, message):
        return None
    user_id = (from_user or {}).get("id")
    key = _bb532d_duplicate_key(chat_id, user_id, text)
    now_ts = time.time()
    last_ts = float(ASSISTANT_DUPLICATE_CACHE.get(key, 0) or 0)
    if now_ts - last_ts < ASSISTANT_REPLY_COOLDOWN_SECONDS:
        return None
    ASSISTANT_DUPLICATE_CACHE[key] = now_ts
    # light cleanup so memory doesn't grow forever
    for k, ts in list(ASSISTANT_DUPLICATE_CACHE.items())[:50]:
        if now_ts - float(ts or 0) > 300:
            ASSISTANT_DUPLICATE_CACHE.pop(k, None)
    reply = build_assistant_reply(text, message, from_user)
    thread_id = message.get("message_thread_id")
    return send_telegram_message(chat_id, reply, thread_id=thread_id)


# ============================================================
# v5.3.2e FINAL ACTIVATION + BET BUILDER LANGUAGE PATCH
# ------------------------------------------------------------
# Important: previous generated file started Flask before later patches were
# loaded. This final block sits before app.run so v5.3.2c/v5.3.2d patches
# are active in production.
# ============================================================

try:
    VERSION = "THE BLACK BOOK v5.3.2e"
    LATEST_CHANGES.insert(0, "v5.3.2e Final activation fix: later cache, poll, assistant and result-check patches now load before Flask starts. Bet Builder natural wording parser hardened.")
except Exception:
    pass


def parse_stake_command(args_text):
    """Robust flexible stake parser.

    Works for command and natural wording:
    /stake 30 football today
    /stake football today 30
    stake 30 football today
    split £20 today
    I have 25 for football tomorrow
    got 50 to spend tomorrow acca
    put 10 on today
    """
    import re
    raw = str(args_text or "").strip()
    if not raw:
        return None, "football", london_today(), True, False

    text = raw.lower().replace("£", " £ ")

    amount = None
    amount_patterns = [
        r"£\s*(\d+(?:\.\d+)?)",
        r"\b(\d+(?:\.\d+)?)\s*(?:pound|pounds|quid)\b",
        r"\b(?:stake|spend|split|use|budget|bankroll|put|got|have|invest|allocate|plan)\s*(?:of\s*)?(?:around\s*)?(\d+(?:\.\d+)?)\b",
        r"\b(\d+(?:\.\d+)?)\b",
    ]
    for pat in amount_patterns:
        m = re.search(pat, text, flags=re.I)
        if m:
            try:
                amount = float(m.group(1))
                break
            except Exception:
                pass

    sport = "football"
    include_svr = False
    include_acca = False

    sport_tokens = {"football", "footy", "soccer", "ball"}
    svr_tokens = {"svr", "single", "singles", "pick", "picks", "selection", "selections", "safe", "value"}
    acca_tokens = {"acca", "accas", "accumulator", "accumulators", "dailyacca", "dailyaccas"}
    both_tokens = {"both", "all", "everything", "svracca", "svrandacca", "plus"}

    tokens = [t.strip(" ,./!?;:") for t in text.split() if t.strip(" ,./!?;:")]
    date_tokens = []
    for token in tokens:
        clean = token.replace("_", "").replace("-", "")
        if clean in sport_tokens:
            sport = "football"
        elif clean in svr_tokens:
            include_svr = True
        elif clean in acca_tokens:
            include_acca = True
        elif clean in both_tokens:
            include_svr = True
            include_acca = True
        elif clean in {"today", "todays", "tonight", "tomorrow", "tmr", "tmrw"} or re.match(r"^\d{1,2}[\.\-/]\d{1,2}([\.\-/]\d{2,4})?$", clean):
            date_tokens.append(clean)

    if "tonight" in text and not date_tokens:
        date_tokens.append("today")

    if not include_svr and not include_acca:
        # Default remains SVR only, so members don't get forced into accas.
        include_svr = True

    date_text = " ".join(date_tokens).strip() or ("tomorrow" if any(x in text for x in ["tomorrow", "tmr", "tmrw"]) else "today")
    target_date, _ = parse_scan_date(date_text)
    return amount, sport, target_date, include_svr, include_acca


def assistant_extract_money(text):
    """Extract a stake amount from natural chat wording."""
    import re
    t = str(text or "")
    patterns = [
        r"£\s*(\d+(?:\.\d+)?)",
        r"\b(\d+(?:\.\d+)?)\s*(?:pound|pounds|quid)\b",
        r"\b(?:stake|spend|split|use|budget|bankroll|put|got|have|invest|allocate|plan)\s*(?:of\s*)?(?:around\s*)?(\d+(?:\.\d+)?)\b",
    ]
    for pat in patterns:
        m = re.search(pat, t, flags=re.I)
        if m:
            try:
                return float(m.group(1))
            except Exception:
                pass
    return None


# Make sure the active route is the command-safe v5.3.2b wrapper, which then
# uses the latest globally-overridden assistant/stake/cache functions above.
try:
    app.view_functions["telegram_webhook"] = telegram_webhook_v532b
except Exception:
    pass


# ============================================================
# v5.3.2f ACCA RECOGNITION + ACCA POLLS PATCH
# ------------------------------------------------------------
# Fixes:
# - Daily acca posts are stored in cache so the assistant recognises them.
# - "what's the acca for tomorrow" reads the cached acca card first.
# - Football Accas get their own Community Verdict poll.
# - /dailyacca command is intercepted before older handlers so this patch is active.
# - Still cache-first: no member chat answer triggers fresh Specials scans.
# ============================================================

try:
    VERSION = "THE BLACK BOOK v5.3.2f"
    LATEST_CHANGES.insert(0, "v5.3.2f Acca recognition and Acca polls: daily acca posts are cached, assistant replies can find them, and Football Accas receive a poll.")
except Exception:
    pass


def _bb532f_date_key(target_date=None):
    try:
        return (target_date or london_today()).isoformat()
    except Exception:
        return str(target_date or london_today())


def _bb532f_cache_state():
    cache = load_cache_state()
    if not isinstance(cache, dict):
        cache = {}
    return cache


def remember_daily_acca_card(target_date=None, message_text="", league_key=None, message_id=None, posted=True):
    """Store the exact Daily Acca card so assistant/member checks don't say none logged."""
    cache = _bb532f_cache_state()
    bb = cache.setdefault("v532f", {})
    accas = bb.setdefault("daily_accas", {})
    key = _bb532f_date_key(target_date)
    accas[key] = {
        "saved_at": now_utc().isoformat(),
        "target_date": key,
        "league_key": league_key or "default",
        "message": str(message_text or ""),
        "message_id": message_id,
        "posted": bool(posted),
        "topic": "football_accas",
    }
    save_cache_state(cache)
    return accas[key]


def get_cached_daily_acca_card(target_date=None):
    cache = _bb532f_cache_state()
    key = _bb532f_date_key(target_date)
    return (((cache.get("v532f") or {}).get("daily_accas") or {}).get(key))


def daily_acca_card_has_sections(message_text):
    text = str(message_text or "").lower()
    sections = []
    if "safe acca" in text:
        sections.append("SAFE ACCA")
    if "value acca" in text:
        sections.append("VALUE ACCA")
    if "risky acca" in text:
        sections.append("RISKY ACCA")
    return sections


def send_acca_challenge_poll(target_date=None, reply_to_message_id=None, message_text=""):
    """Send an Acca-specific poll in Football Accas and remember it for challenge votes."""
    sections = daily_acca_card_has_sections(message_text)
    if not sections:
        sections = ["SAFE ACCA", "VALUE ACCA", "RISKY ACCA"]

    options = []
    option_categories = []
    for section in sections:
        if section == "SAFE ACCA":
            options.append("🟢 Safe Acca")
            option_categories.append("SAFE_ACCA")
        elif section == "VALUE ACCA":
            options.append("🟡 Value Acca")
            option_categories.append("VALUE_ACCA")
        elif section == "RISKY ACCA":
            options.append("🔴 Risky Acca")
            option_categories.append("RISKY_ACCA")
    options.append("👀 Watching only")
    option_categories.append("WATCHING")

    question = f"🎟️ Acca Verdict — {scan_date_label(target_date or london_today())}: what are you backing?"
    response = send_telegram_poll(
        FOOTBALL_CHAT_ID,
        question,
        options,
        thread_id=FOOTBALL_ACCAS_TOPIC_ID,
        is_anonymous=False,
        reply_to_message_id=reply_to_message_id,
    )
    try:
        if getattr(response, "status_code", 500) == 200:
            poll_id = ((response.json().get("result") or {}).get("poll") or {}).get("id")
            remember_challenge_poll(
                poll_id,
                target_date or london_today(),
                source="football_accas",
                fixture_key=f"acca|{_bb532f_date_key(target_date)}",
                fixture=f"Daily Accas {scan_date_label(target_date or london_today())}",
                options=options,
                option_categories=option_categories,
                bot_pick_category=option_categories[0] if option_categories else None,
            )
    except Exception:
        pass
    return response


def send_daily_acca_to_topic_with_cache_and_poll(target_date=None, sport_keys=None, league_key=None):
    """Build, post, cache and poll the daily acca card."""
    target_date = target_date or london_today()
    message = build_daily_acca_message(target_date=target_date, sport_keys=sport_keys, league_key=league_key)
    response = send_to_football_accas_topic(message)
    message_id = None
    try:
        message_id = ((response.json().get("result") or {}).get("message_id"))
    except Exception:
        message_id = None
    if getattr(response, "status_code", 500) == 200:
        remember_daily_acca_card(target_date, message, league_key=league_key, message_id=message_id, posted=True)
        try:
            send_acca_challenge_poll(target_date, reply_to_message_id=message_id, message_text=message)
        except Exception as exc:
            try:
                send_to_testing("⚠️ <b>Acca poll failed</b>\n\n" + clean_api_error(exc))
            except Exception:
                pass
    return response, message


def build_member_acca_summary(target_date=None):
    """Override: cache-aware member summary after Daily Accas are posted."""
    cached = get_cached_daily_acca_card(target_date)
    date_label = scan_date_label(target_date or london_today())
    if cached and cached.get("posted"):
        return "\n".join([
            "📚 <b>THE BLACK BOOK</b>",
            "━━━━━━━━━━━━━━",
            "",
            "🎟️ <b>Daily Accas Updated</b>",
            "━━━━━━━━━━━━━━",
            "",
            f"📅 Date: <b>{date_label}</b>",
            "",
            "Accas have been posted in ⚽ <b>Football Accas</b>.",
            "I’ve also added the Acca Verdict poll underneath the card.",
            "",
            "<i>Ask me: what’s the acca today? / what’s the acca tomorrow?</i>",
            "",
            "<i>Find The Edge.</i>",
        ])
    return "\n".join([
        "📚 <b>THE BLACK BOOK</b>",
        "━━━━━━━━━━━━━━",
        "",
        "🎟️ <b>Acca Check</b>",
        "━━━━━━━━━━━━━━",
        "",
        f"📅 Date: <b>{date_label}</b>",
        "",
        "No official acca is cached for that date yet.",
        "Check ⚽ <b>Football Accas</b> once the daily accas are posted.",
        "",
        "<i>Find The Edge.</i>",
    ])


def build_assistant_acca(from_user, target_date=None):
    """Override: assistant checks cached Daily Acca card before ledger."""
    target_date = target_date or london_today()
    cached = get_cached_daily_acca_card(target_date)
    lines = [assistant_prefix(from_user), "🎟️ <b>Acca Check</b>", "━━━━━━━━━━━━━━", ""]
    if cached and cached.get("message"):
        lines.extend([
            f"Yes — the Daily Accas are posted for <b>{scan_date_label(target_date)}</b>.",
            "",
            "📍 Full card is in ⚽ <b>Football Accas</b>.",
            "🗳️ The Acca Verdict poll should be underneath the card.",
            "",
            "<b>BBIE Verdict</b>",
            "Status: <b>Posted ✅</b>",
        ])
        return "\n".join(lines)

    picks = [p for p in ledger_picks_for_date(target_date, include_all=False) if str(p.get("category", "")).upper() == "ACCA"]
    if picks:
        lines.append(f"There are <b>{len(picks)}</b> acca selections logged.")
        for p in picks[-3:]:
            lines.append("")
            lines.append(format_pick_short(p))
        lines.extend(["", "Accas are higher risk, so keep stakes smaller than singles."])
    else:
        lines.extend([
            "No official acca is cached or logged for that date yet.",
            "Check ⚽ <b>Football Accas</b> once the daily accas are posted.",
        ])
    return "\n".join(lines)


_BB532F_PREVIOUS_TELEGRAM_WEBHOOK = app.view_functions.get("telegram_webhook", telegram_webhook_v532b)


def telegram_webhook_v532f():
    """Final command override for Daily Acca recognition/polls, then defer to v5.3.2b/e handlers."""
    try:
        update = request.get_json(force=True) or {}
        poll_result = handle_challenge_poll_answer(update)
        if poll_result is not None:
            return jsonify(poll_result), 200
        message = update.get("message") or update.get("edited_message")
        if not message:
            return _BB532F_PREVIOUS_TELEGRAM_WEBHOOK()
        text = str(message.get("text", "") or "").strip()
        if not text.startswith("/"):
            return _BB532F_PREVIOUS_TELEGRAM_WEBHOOK()
        lower_text = text.lower()
        command = text.split()[0]
        args_text = text[len(command):].strip()

        if lower_text.startswith("/dailyaccatomorrow") or lower_text.startswith("/accatomorrow"):
            target_date, _, sport_keys, league_key = parse_scan_args("tomorrow")
            tg_response, _ = send_daily_acca_to_topic_with_cache_and_poll(target_date=target_date, sport_keys=sport_keys, league_key=league_key)
            member_response = send_to_members_chat(build_member_acca_summary(target_date))
            return jsonify({"ok": getattr(tg_response, "status_code", 500) == 200, "member_status": getattr(member_response, "status_code", 500)}), 200

        if lower_text.startswith("/dailyacca") or lower_text.startswith("/acca"):
            target_date, _, sport_keys, league_key = parse_scan_args(args_text or "today")
            tg_response, _ = send_daily_acca_to_topic_with_cache_and_poll(target_date=target_date, sport_keys=sport_keys, league_key=league_key)
            member_response = send_to_members_chat(build_member_acca_summary(target_date))
            return jsonify({"ok": getattr(tg_response, "status_code", 500) == 200, "member_status": getattr(member_response, "status_code", 500)}), 200

        return _BB532F_PREVIOUS_TELEGRAM_WEBHOOK()
    except Exception as e:
        try:
            send_to_testing("⚠️ <b>The Black Book</b>\n\nv5.3.2f acca handler error: " + str(e)[:300])
        except Exception:
            pass
        return jsonify({"ok": False, "error": str(e)}), 500


try:
    app.view_functions["telegram_webhook"] = telegram_webhook_v532f
except Exception:
    pass


# ============================================================
# v5.3.2g Consistency Fix
# Requirement:
# - Member chat assistant summaries, Match Day Update, SVR polls and Acca
#   replies must describe the same official Bot Pick/category/odds.
# - Best Bet must not be selected by raw odds if the Match Day Update has
#   already chosen a different Bot Pick.
# - Cached SVR route summaries should mark the official Bot Pick so all
#   conversational answers line up with the posted card.
# ============================================================

try:
    VERSION = "THE BLACK BOOK v5.3.2g"
    LATEST_CHANGES.insert(0, "v5.3.2g Consistency: assistant Best Bet, match-day updates, SVR polls and acca recognition now use the same Bot Pick/category logic.")
except Exception:
    pass


def _bb532g_combo_signature(combo):
    if not combo:
        return None
    names = tuple(str(x) for x in (combo.get("leg_names") or []))
    odds = round(float(combo.get("odds", 0) or 0), 4)
    return (names, odds)


def _bb532g_bot_pick_for_scored(scored):
    setup = (scored or {}).get("setup") or {}
    try:
        return choose_bot_pick(setup)
    except Exception:
        return None


def _bb532g_combo_to_pick_like(scored, combo, label=None, is_bot_pick=False):
    event = (scored or {}).get("event", {})
    setup = (scored or {}).get("setup", {})
    category = str(label or "VALUE").upper()
    fixture = f"{event.get('home_team', 'Home')} vs {event.get('away_team', 'Away')}"
    odds = float((combo or {}).get("odds", 0) or 0)
    return {
        "selection": compact_legs((combo or {}).get("leg_names", [])) if combo else "Selection",
        "fixture": fixture,
        "category": category,
        "odds_decimal": odds,
        "odds_fractional": format_odds(odds) if odds else "N/A",
        "fixture_score": int((scored or {}).get("assessment_score", (scored or {}).get("score", 0)) or 0),
        "confidence_score": int((combo or {}).get("score", setup.get("best_combo_score", 0)) or 0),
        "kickoff": kickoff_text(event.get("commence_time")),
        "home_team": event.get("home_team"),
        "away_team": event.get("away_team"),
        "is_bot_pick": bool(is_bot_pick),
        "notes": "Cached SVR setup from today's Black Book analysis.",
    }


def pick_strength(p):
    """Unified assistant ranking.

    Bot Pick always wins first so assistant summaries match Match Day Update.
    Category priority then keeps SAFE/VALUE ahead of RISKY when the same fixture
    has multiple routes with similar scores.
    """
    cat = str((p or {}).get("category", "")).upper()
    cat_weight = {"SAFE": 40, "VALUE": 34, "RISKY": 18, "ACCA": 12}.get(cat, 10)
    bot_bonus = 10000 if (p or {}).get("is_bot_pick") else 0
    return bot_bonus + cat_weight + int((p or {}).get("fixture_score", 0) or 0) + int((p or {}).get("confidence_score", 0) or 0)


def cached_svr_picks_for_date(target_date=None, sport_keys=None):
    """Read cached SVR setups only. Never calls The Odds API.

    This version tags the official Bot Pick used by Match Day Update so member
    chat and polls match the main posted analysis.
    """
    target_date = target_date or london_today()
    try:
        setups, errors, scanned_count, source = scan_football_cache_only(target_date, sport_keys or FOOTBALL_SPORT_KEYS)
    except Exception:
        return [], ["cached SVR read failed"], 0, "error"

    picks = []
    for scored in setups or []:
        setup = scored.get("setup", {}) or {}
        bot = _bb532g_bot_pick_for_scored(scored)
        bot_sig = _bb532g_combo_signature((bot or {}).get("combo"))
        bot_key = str((bot or {}).get("key", "")).upper()
        for label, combo in (("SAFE", setup.get("safe")), ("VALUE", setup.get("value")), ("RISKY", setup.get("risky"))):
            if not combo:
                continue
            is_bot = bool(bot_sig and _bb532g_combo_signature(combo) == bot_sig)
            final_label = bot_key if is_bot and bot_key in {"SAFE", "VALUE", "RISKY"} else label
            picks.append(_bb532g_combo_to_pick_like(scored, combo, label=final_label, is_bot_pick=is_bot))

    # Deduplicate identical fixture/selection pairs. If the same selection appears
    # as both VALUE and RISKY, keep the official Bot Pick version first.
    unique = {}
    for p in picks:
        key = (p.get("fixture"), p.get("selection"))
        if key not in unique or pick_strength(p) > pick_strength(unique[key]):
            unique[key] = p
    picks = list(unique.values())
    picks.sort(key=pick_strength, reverse=True)
    return picks, errors, scanned_count, source


def best_cached_or_ledger_pick(target_date=None, category=None):
    target_date = target_date or london_today()
    cached, _, _, _ = cached_svr_picks_for_date(target_date)
    if category:
        cached = [p for p in cached if str(p.get("category", "")).upper() == str(category).upper()]
    if cached:
        return max(cached, key=pick_strength)
    return best_ledger_pick(target_date, category=category)


def all_cached_or_ledger_picks(target_date=None):
    target_date = target_date or london_today()
    cached, _, _, _ = cached_svr_picks_for_date(target_date)
    if cached:
        return cached, "cache"
    return ledger_picks_for_date(target_date, include_all=False), "ledger"


def format_pick_premium(p, label="Best Bet"):
    if not p:
        return "No official pick logged."
    emoji = "⭐"
    category = str(p.get("category", "")).upper()
    if category == "SAFE":
        emoji = "🟢"
    elif category == "VALUE":
        emoji = "🟡"
    elif category == "RISKY":
        emoji = "🔴"
    elif category == "ACCA":
        emoji = "🎟️"
    bot_note = " ⭐" if p.get("is_bot_pick") else ""
    return "\n".join([
        f"{emoji} <b>{label}</b>{bot_note}",
        f"<b>{p.get('selection')}</b>",
        f"<i>{p.get('fixture')}</i>",
        f"{category} | {p.get('odds_fractional')} | {p.get('fixture_score', 0)}/100",
    ])


def build_assistant_today_summary(from_user, target_date=None):
    target_date = target_date or london_today()
    picks, source = all_cached_or_ledger_picks(target_date)
    specials = cached_specials_summary_for_assistant(target_date)
    best = max(picks, key=pick_strength, default=None)
    lines = [assistant_prefix(from_user), f"📅 <b>{scan_date_label(target_date)}</b>", ""]

    if picks:
        lines.extend([
            f"✅ We've got <b>{len(picks)}</b> Black Book SVR route{'s' if len(picks) != 1 else ''} available.",
            f"Source: <b>{'live cache' if source == 'cache' else 'ledger'}</b>",
            "",
        ])
        lines.extend([format_pick_premium(best, "Best Bet"), ""])
        counts = {}
        for p in picks:
            cat = str(p.get("category", "OTHER")).upper()
            counts[cat] = counts.get(cat, 0) + 1
        bits = []
        for cat, emoji in (("SAFE", "🟢"), ("VALUE", "🟡"), ("RISKY", "🔴"), ("ACCA", "🎟️")):
            if counts.get(cat):
                bits.append(f"{emoji} {cat.title()}: {counts[cat]}")
        if bits:
            lines.extend([" | ".join(bits), ""])
        if specials and specials.get("ready"):
            lines.extend([format_special_for_assistant(specials.get("best"), "Top Special"), ""])
        lines.extend([
            "📍 Full SVR cards are in ⚽ <b>Football SVR</b>.",
            "Ask me <i>why</i>, <i>best bet</i>, <i>safest</i>, or <i>split £20</i> and I'll break it down.",
            "",
            "<i>Find The Edge.</i>",
        ])
        return "\n".join(lines)

    if specials and specials.get("ready"):
        lines.extend([
            "No SVR pick is cached yet, but there is a Specials card ready.",
            "",
            format_special_for_assistant(specials.get("best"), "Best Special"),
            "",
            "📍 Full card is in ⭐ <b>Specials</b>.",
            "",
            "<i>Find The Edge.</i>",
        ])
        return "\n".join(lines)

    lines.extend([
        "🧊 <b>Quiet day so far.</b>",
        "",
        "I can't see any cached SVR picks or cached Specials for this date yet.",
        "No fresh API scan was triggered from this chat reply.",
        "",
        "📍 Check ⚽ <b>Football SVR</b> after the scheduled scan, or an admin can use <code>/forcefootball today</code>.",
        "",
        "<i>Find The Edge.</i>",
    ])
    return "\n".join(lines)



# ==================================================
# v5.4.0 BLACK BOOK CONVERSATION ENGINE + MEMORY
# ==================================================
# Goals:
# - Make assistant replies sound like an analyst, not a database.
# - Remember the last pick/fixture/intent per user so follow-ups like
#   "why?", "would you stake more?" and "what about tomorrow?" work.
# - Keep replies grounded in cached SVR, cached Accas, cached Specials and ledger.
# - Do not trigger fresh API scans from conversation replies.

try:
    CONVERSATION_MEMORY_FILE = os.environ.get(
        "CONVERSATION_MEMORY_FILE",
        str(DATA_DIR / "conversation_memory.json")
    )
except Exception:
    CONVERSATION_MEMORY_FILE = os.environ.get(
        "CONVERSATION_MEMORY_FILE",
        "/tmp/the_black_book/conversation_memory.json"
    )


def _bb_read_json(path, default):
    try:
        p = Path(path)
        if not p.exists():
            return default
        with p.open("r", encoding="utf-8") as f:
            data = json.load(f)
        return data if isinstance(data, type(default)) else default
    except Exception:
        return default


def _bb_write_json(path, data):
    try:
        p = Path(path)
        p.parent.mkdir(parents=True, exist_ok=True)
        tmp = p.with_suffix(p.suffix + ".tmp")
        with tmp.open("w", encoding="utf-8") as f:
            json.dump(data, f, indent=2, ensure_ascii=False)
        tmp.replace(p)
        return True
    except Exception:
        return False


def memory_key(chat_id, user_id):
    return f"{chat_id}|{user_id}"


def load_conversation_memory():
    return _bb_read_json(CONVERSATION_MEMORY_FILE, {})


def save_conversation_memory(data):
    return _bb_write_json(CONVERSATION_MEMORY_FILE, data if isinstance(data, dict) else {})


def get_user_memory(chat_id, user_id):
    if not chat_id or not user_id:
        return {}
    mem = load_conversation_memory().get(memory_key(chat_id, user_id), {})
    if not isinstance(mem, dict):
        return {}
    try:
        updated = datetime.fromisoformat(str(mem.get("updated_at", "")).replace("Z", "+00:00"))
        if updated.tzinfo is None:
            updated = updated.replace(tzinfo=timezone.utc)
        # Keep short practical memory only. Old context expires.
        if (now_utc() - updated.astimezone(timezone.utc)).total_seconds() > 6 * 3600:
            return {}
    except Exception:
        pass
    return mem


def update_user_memory(chat_id, user_id, **kwargs):
    if not chat_id or not user_id:
        return False
    data = load_conversation_memory()
    key = memory_key(chat_id, user_id)
    current = data.get(key, {}) if isinstance(data.get(key, {}), dict) else {}
    current.update({k: v for k, v in kwargs.items() if v is not None})
    current["updated_at"] = now_utc().isoformat()
    data[key] = current
    return save_conversation_memory(data)


# Override the old in-memory context helpers so existing calls also persist.
def assistant_set_context(chat_id, user_id, data):
    if not chat_id or not user_id:
        return
    payload = {"last_intent": None, **(data or {})}
    try:
        ASSISTANT_CONTEXT[assistant_context_key(chat_id, user_id)] = {"updated_at": time.time(), **payload}
    except Exception:
        pass
    update_user_memory(chat_id, user_id, **payload)


def assistant_get_context(chat_id, user_id):
    # Prefer persistent v5.4 memory, fallback to old runtime dict.
    mem = get_user_memory(chat_id, user_id)
    if mem:
        return mem
    try:
        ctx = ASSISTANT_CONTEXT.get(assistant_context_key(chat_id, user_id), {})
        if ctx and time.time() - float(ctx.get("updated_at", 0) or 0) <= 3600:
            return ctx
    except Exception:
        pass
    return {}


def bb_escape(text):
    try:
        import html
        return html.escape(str(text or ""), quote=False)
    except Exception:
        return str(text or "")


def pick_title(p):
    if not p:
        return "the latest Black Book pick"
    selection = str(p.get("selection") or p.get("name") or "Selection").strip()
    fixture = str(p.get("fixture") or "").strip()
    if fixture:
        return f"{selection} ({fixture})"
    return selection


def pick_category(p):
    return str((p or {}).get("category") or "SVR").upper()


def pick_score(p):
    try:
        return int(float((p or {}).get("fixture_score") or (p or {}).get("score") or 0))
    except Exception:
        return 0


def pick_odds_text(p):
    return str((p or {}).get("odds_fractional") or (p or {}).get("odds") or "N/A")


def analyst_score_band(score):
    try:
        score = int(score)
    except Exception:
        score = 0
    if score >= 90:
        return "strong_confidence", "Very strong", "🟢"
    if score >= 80:
        return "positive_cautious", "Positive", "🟢"
    if score >= 70:
        return "playable", "Playable", "🟡"
    if score >= 60:
        return "watchlist", "Watchlist", "🟠"
    return "quiet", "Not strong enough", "🔴"


def choose_template(intent, band="default", seed=""):
    templates = {
        "today_opinion": {
            "strong_confidence": [
                "I like today’s card. There isn’t loads of forced volume, but the main route has come through the model strongly.",
                "Today looks decent. The card is selective, but the standout pick has enough quality to be taken seriously.",
            ],
            "positive_cautious": [
                "I like today’s card, but I wouldn’t go heavy. The main angle is playable, not a banker.",
                "It’s a decent card. There’s an angle I like, but I’d still keep staking sensible.",
                "The card is positive overall. I’d focus on the strongest route rather than trying to force too much around it.",
            ],
            "playable": [
                "It’s playable, but not a day I’d be throwing big stakes at.",
                "There’s something there, but it’s more measured than aggressive today.",
            ],
            "quiet": [
                "It’s a quiet card. I’d rather protect the bank than force weak action.",
                "Nothing is screaming out yet. Better to wait for a clean setup than chase bets for the sake of it.",
            ],
        },
        "best_bet": {
            "default": [
                "My main pick is the strongest route the model has returned today.",
                "If I had to focus on one, this is the one I’d look at first.",
                "This is the route I’d treat as the main angle from today’s card.",
            ]
        },
        "acca": {
            "default": [
                "The acca is playable, but I’d keep it small. Accas are side plays, not the main stake.",
                "I don’t mind the acca, but it needs multiple legs to land, so I’d treat it as higher variance.",
                "The acca is fine as a small add-on. I wouldn’t make it the main bet of the day.",
            ]
        },
        "specials": {
            "default": [
                "Specials are always a higher-variance area, so I’d keep the stake controlled.",
                "The Specials combo is more of an edge play than a safe route. Small stake only for me.",
                "I like the Specials angle if you’re comfortable with variance, but it’s not where I’d put the biggest stake.",
            ]
        },
        "why": {
            "default": [
                "The reason this made the card is that the model liked the overall profile rather than just the name of the team.",
                "It passed because the price, confidence and market profile lined up well enough.",
                "The model didn’t pick this randomly — it cleared the threshold because the route had enough value and confidence.",
            ]
        },
        "stake": {
            "default": [
                "I wouldn’t increase the stake just because it looks good. Keep it proportional to the risk.",
                "I’d keep the staking controlled. The edge is there, but football still has variance.",
                "For me, this is a sensible-stake play rather than something to overexpose the bank on.",
            ]
        }
    }
    group = templates.get(intent, {}).get(band) or templates.get(intent, {}).get("default") or [""]
    idx = abs(hash(str(seed))) % len(group)
    return group[idx]


def memory_payload_from_pick(p, intent=None, target_date=None):
    if not p:
        return {"last_intent": intent, "target_date": (target_date or london_today()).isoformat()}
    return {
        "last_intent": intent,
        "target_date": (target_date or london_today()).isoformat(),
        "last_selection": str(p.get("selection") or ""),
        "last_fixture": str(p.get("fixture") or ""),
        "last_category": pick_category(p),
        "last_score": pick_score(p),
        "last_odds": pick_odds_text(p),
    }


def format_bbie_verdict(score, category="SVR", status="Published"):
    band, label, emoji = analyst_score_band(score)
    return "\n".join([
        "",
        "🧠 <b>BBIE Verdict</b>",
        f"{emoji} <b>{label}</b>",
        f"Confidence: <b>{int(score)}/100</b>",
        f"Category: <b>{bb_escape(category.title())}</b>",
        f"Status: <b>{bb_escape(status)}</b>",
    ])


def official_best_pick_for_assistant(target_date=None, category=None):
    target_date = target_date or london_today()
    picks, source = all_cached_or_ledger_picks(target_date)
    if category:
        filtered = [p for p in picks if pick_category(p) == str(category).upper()]
    else:
        filtered = list(picks)
    if not filtered:
        return None, source
    return max(filtered, key=pick_strength), source


def build_assistant_today_summary(from_user, target_date=None):
    target_date = target_date or london_today()
    picks, source = all_cached_or_ledger_picks(target_date)
    specials = cached_specials_summary_for_assistant(target_date)
    best = max(picks, key=pick_strength, default=None)
    user = assistant_user_label(from_user)

    if not best and not (specials and specials.get("ready")):
        return "\n".join([
            f"{user}",
            "",
            "📚 <b>THE BLACK BOOK VIEW</b>",
            "",
            choose_template("today_opinion", "quiet", seed=str(user)+str(target_date)),
            "",
            "I can’t see any cached SVR picks, cached Accas or cached Specials for this date yet.",
            "No fresh API scan was triggered from this reply.",
            "",
            "📍 Check the Football SVR topic after the scheduled scan, or an admin can force a refresh.",
            "",
            "<i>Find The Edge.</i>",
        ])

    if best:
        score = pick_score(best)
        band, label, emoji = analyst_score_band(score)
        category = pick_category(best)
        intro = choose_template("today_opinion", band, seed=str(user)+pick_title(best))
        risk_note = "It’s still not a banker — football has variance, so I’d keep staking sensible."
        if category == "SAFE":
            risk_note = "This is the lower-risk route on the card, but I still wouldn’t over-stake it."
        elif category == "VALUE":
            risk_note = "The value is there, but it needs the route to play out properly, so sensible stakes only."
        elif category == "RISKY":
            risk_note = "This is higher-risk by design. I’d keep it small even if the score looks good."
        lines = [
            f"{user}",
            "",
            "📚 <b>THE BLACK BOOK VIEW</b>",
            f"📅 <b>{scan_date_label(target_date)}</b>",
            "",
            intro,
            "",
            f"The main angle is <b>{bb_escape(str(best.get('selection') or 'Selection'))}</b>.",
            f"Fixture: <i>{bb_escape(str(best.get('fixture') or ''))}</i>",
            f"Odds: <b>{bb_escape(pick_odds_text(best))}</b>",
            "",
            risk_note,
            "",
            f"<b>My view:</b> {label.lower()} profile — playable, but keep the stake matched to the risk.",
            format_bbie_verdict(score, category, "Published ✅"),
            "",
        ]
        if specials and specials.get("ready"):
            lines.extend(["⭐ There is also a Specials angle cached if you want a higher-variance add-on.", ""])
        lines.extend(["You can ask: <i>why this bet?</i>, <i>what’s safest?</i>, or <i>split £20</i>.", "", "<i>Find The Edge.</i>"])
        return "\n".join(lines)

    # Specials-only fallback.
    return "\n".join([
        f"{user}",
        "",
        "📚 <b>THE BLACK BOOK VIEW</b>",
        "",
        "No SVR pick is cached yet, but there is a Specials card ready.",
        "",
        format_special_for_assistant(specials.get("best"), "Best Special"),
        "",
        choose_template("specials", "default", seed=str(user)),
        "",
        "<i>Find The Edge.</i>",
    ])


def build_assistant_best_bet(from_user, target_date=None, category=None):
    target_date = target_date or london_today()
    p, source = official_best_pick_for_assistant(target_date, category)
    user = assistant_user_label(from_user)
    if not p:
        label = f"{str(category).title()} " if category else ""
        return "\n".join([
            f"{user}",
            "",
            "🎯 <b>Best Bet Check</b>",
            "",
            f"I can’t see a cached {label}pick for that date yet.",
            "I wouldn’t guess or force one — wait for the official card or ask an admin to refresh.",
        ])
    score = pick_score(p)
    cat = pick_category(p)
    opener = choose_template("best_bet", "default", seed=str(user)+pick_title(p))
    title = "Best Bet Today"
    if category == "SAFE":
        title = "Safest Angle"
    elif category == "VALUE":
        title = "Best Value Angle"
    elif category == "RISKY":
        title = "Risky Angle"
    return "\n".join([
        f"{user}",
        "",
        f"🎯 <b>{title}</b>",
        "",
        opener,
        "",
        f"<b>{bb_escape(str(p.get('selection') or 'Selection'))}</b>",
        f"<i>{bb_escape(str(p.get('fixture') or ''))}</i>",
        f"Odds: <b>{bb_escape(pick_odds_text(p))}</b>",
        "",
        "It’s based on the official cached Black Book card, not a fresh scan from chat.",
        format_bbie_verdict(score, cat, "Published ✅"),
        "",
        "<i>Find The Edge.</i>",
    ])


def build_assistant_pick_explain(from_user, topic_name, target_date=None, context=None):
    target_date = target_date or london_today()
    user = assistant_user_label(from_user)
    p = None
    if context and context.get("last_selection"):
        p = {
            "selection": context.get("last_selection"),
            "fixture": context.get("last_fixture"),
            "category": context.get("last_category"),
            "fixture_score": context.get("last_score"),
            "odds_fractional": context.get("last_odds"),
        }
    if not p:
        category = "ACCA" if topic_name == "football_accas" else None
        p, _source = official_best_pick_for_assistant(target_date, category)
    if not p:
        return "\n".join([
            f"{user}",
            "",
            "🧠 <b>Quick Explanation</b>",
            "",
            "I can’t explain a specific pick yet because I don’t have a cached or remembered selection for this conversation.",
            "Once a card is posted, ask me again and I’ll break down the score, risk and reasoning.",
        ])
    score = pick_score(p)
    cat = pick_category(p)
    opener = choose_template("why", "default", seed=str(user)+pick_title(p))
    reason_lines = []
    if cat == "VALUE":
        reason_lines = ["• Better price than the safer route.", "• Still stayed above the model threshold.", "• Risk/reward looked fair enough to publish."]
    elif cat == "SAFE":
        reason_lines = ["• Lower-risk route compared with the other options.", "• Stronger confidence profile.", "• Fewer conditions need to land."]
    elif cat == "RISKY":
        reason_lines = ["• Bigger return profile.", "• Higher variance, so stake should be smaller.", "• Published only because the score justified the risk."]
    elif cat == "ACCA":
        reason_lines = ["• Built from the strongest available legs.", "• Multiple outcomes need to land.", "• Best treated as a small-stake side play."]
    else:
        reason_lines = ["• Price and confidence aligned.", "• Market profile was strong enough.", "• It cleared the Black Book publication threshold."]
    return "\n".join([
        f"{user}",
        "",
        "🧠 <b>Why I Like It</b>",
        "",
        opener,
        "",
        f"<b>{bb_escape(str(p.get('selection') or 'Selection'))}</b>",
        f"<i>{bb_escape(str(p.get('fixture') or ''))}</i>",
        f"Odds: <b>{bb_escape(pick_odds_text(p))}</b>",
        "",
        "\n".join(reason_lines),
        "",
        "<b>My view:</b> it’s worth considering, but don’t treat any football bet as guaranteed.",
        format_bbie_verdict(score, cat, "Published ✅"),
    ])


def build_memory_stake_view(from_user, context):
    user = assistant_user_label(from_user)
    score = int(context.get("last_score") or 0)
    cat = str(context.get("last_category") or "SVR")
    opener = choose_template("stake", "default", seed=str(user)+str(context.get("last_selection")))
    if cat == "SAFE":
        suggestion = "I’d be comfortable making this one of the larger parts of a small staking split."
    elif cat == "VALUE":
        suggestion = "I’d keep it as a main Value play, but not bigger than your Safe exposure."
    elif cat == "RISKY" or cat == "ACCA":
        suggestion = "I’d keep this smaller than singles because the variance is higher."
    else:
        suggestion = "I’d keep it sensible and avoid chasing bigger returns."
    return "\n".join([
        f"{user}",
        "",
        "💰 <b>Stake View</b>",
        "",
        opener,
        "",
        f"We’re talking about <b>{bb_escape(context.get('last_selection'))}</b>.",
        f"Category: <b>{bb_escape(cat.title())}</b> | Confidence: <b>{score}/100</b>",
        "",
        f"<b>My view:</b> {suggestion}",
        "",
        "For a proper split, send something like <code>split £20 today</code>.",
    ])


def build_assistant_acca(from_user, target_date=None):
    target_date = target_date or london_today()
    user = assistant_user_label(from_user)
    acca = get_cached_acca_card(target_date) if "get_cached_acca_card" in globals() else None
    if acca and acca.get("message"):
        return "\n".join([
            f"{user}",
            "",
            "🎟️ <b>Acca View</b>",
            "",
            choose_template("acca", "default", seed=str(user)+str(target_date)),
            "",
            "There is an official cached acca card for this date.",
            "📍 Full version is in ⚽ <b>Football Accas</b>.",
            "",
            "<b>My view:</b> playable as a small add-on, not the main stake.",
            "",
            "<i>Find The Edge.</i>",
        ])
    picks, _source = all_cached_or_ledger_picks(target_date)
    acca_picks = [p for p in picks if pick_category(p) == "ACCA"]
    if acca_picks:
        p = max(acca_picks, key=pick_strength)
        return "\n".join([
            f"{user}",
            "",
            "🎟️ <b>Acca View</b>",
            "",
            choose_template("acca", "default", seed=str(user)+pick_title(p)),
            "",
            f"Main acca angle: <b>{bb_escape(str(p.get('selection') or 'Acca'))}</b>",
            f"Odds: <b>{bb_escape(pick_odds_text(p))}</b>",
            format_bbie_verdict(pick_score(p), "ACCA", "Published ✅"),
        ])
    return "\n".join([
        f"{user}",
        "",
        "🎟️ <b>Acca View</b>",
        "",
        "I can’t see a cached acca for that date yet.",
        "I wouldn’t force one until the official Daily Acca card is posted.",
    ])


def build_assistant_specials(from_user, target_date=None):
    target_date = target_date or london_today()
    user = assistant_user_label(from_user)
    summary = cached_specials_summary_for_assistant(target_date)
    if not summary or not summary.get("ready"):
        return "\n".join([
            f"{user}",
            "",
            "⭐ <b>Specials View</b>",
            "",
            "I can’t see a cached Specials combo yet.",
            "Specials should come from the scheduled engine or admin-only refresh — I won’t scan from chat.",
        ])
    best = summary.get("best") or {}
    return "\n".join([
        f"{user}",
        "",
        "⭐ <b>Specials View</b>",
        "",
        choose_template("specials", "default", seed=str(user)+str(target_date)),
        "",
        format_special_for_assistant(best, "Best Specials Combo" if summary.get("kind") == "Combo" else "Best Special"),
        "",
        "<b>My view:</b> worth a small stake only if you’re comfortable with higher variance.",
        "",
        "<i>Find The Edge.</i>",
    ])


def is_followup_question(text):
    t = normalise_ai_text(text)
    short = t.strip()
    followups = {"why", "why this", "explain", "explain it", "how", "how come", "thoughts", "what about that", "what about it", "stake more", "would you stake more", "should i stake more", "increase stake", "worth more"}
    if short in followups:
        return True
    if len(short.split()) <= 5 and any(x in short for x in ["why", "explain", "stake more", "increase", "worth it"]):
        return True
    return False


# Add more wording to the existing detector without disturbing commands.
try:
    ASSISTANT_INTENTS.setdefault("today_summary", []).extend([
        ("what do you think", 18), ("thoughts", 16), ("view", 12), ("opinion", 12),
        ("how do the bets look", 18), ("how does the card look", 18), ("today s card", 14),
        ("todays card", 14), ("what are we thinking", 16), ("fancy today", 16),
        ("do you like today", 16), ("worth a play", 12), ("playable", 10)
    ])
    ASSISTANT_INTENTS.setdefault("why_explain", []).extend([
        ("why do you like", 18), ("talk me through", 18), ("break it down", 16),
        ("is it good", 10), ("is this good", 12), ("what makes it good", 16)
    ])
except Exception:
    pass


def build_assistant_reply(text, message, from_user):
    thread_id = message.get("message_thread_id")
    topic_name = assistant_topic_name(thread_id)
    target_date = assistant_detect_date(text)
    intent, confidence, scores = assistant_detect_intent(text, topic_name)
    chat_id = (message.get("chat") or {}).get("id")
    user_id = (from_user or {}).get("id")
    ctx = assistant_get_context(chat_id, user_id)
    tnorm = normalise_ai_text(text)

    # Follow-up memory routing.
    if is_followup_question(text) and ctx:
        if any(x in tnorm for x in ["stake", "increase", "more"]):
            reply = build_memory_stake_view(from_user, ctx)
            assistant_set_context(chat_id, user_id, {"last_intent": "stake_followup", **ctx})
            return reply
        reply = build_assistant_pick_explain(from_user, topic_name, target_date, context=ctx)
        assistant_set_context(chat_id, user_id, {"last_intent": "why_explain", **ctx})
        return reply

    debug = f"\n\n<i>AI Debug: {intent} ({confidence}) | topic={topic_name}</i>" if AI_DEBUG_MODE and is_admin_user(user_id) else ""

    selected_pick = None
    if intent == "challenge_choice":
        reply = build_challenge_choice_message(from_user, challenge_choice_requested(text), target_date)
    elif intent == "my_record":
        reply = build_myrecord_message(from_user)
    elif intent == "leaderboard":
        reply = build_leaderboard_message()
    elif intent == "challenge_menu":
        reply = build_challenge_menu_message(target_date)
    elif intent == "safe_vs_risky":
        reply = build_assistant_safe_vs_risky(from_user, target_date)
        selected_pick, _ = official_best_pick_for_assistant(target_date)
    elif intent == "responsible_gambling":
        reply = build_assistant_responsible(from_user)
    elif intent == "bet_builder":
        reply = build_assistant_stake_from_text(from_user, text)
        selected_pick, _ = official_best_pick_for_assistant(target_date)
    elif intent == "best_bet":
        reply = build_assistant_best_bet(from_user, target_date)
        selected_pick, _ = official_best_pick_for_assistant(target_date)
    elif intent == "value_pick":
        reply = build_assistant_best_bet(from_user, target_date, "VALUE")
        selected_pick, _ = official_best_pick_for_assistant(target_date, "VALUE")
    elif intent == "risky_pick":
        reply = build_assistant_best_bet(from_user, target_date, "RISKY")
        selected_pick, _ = official_best_pick_for_assistant(target_date, "RISKY")
    elif intent == "performance":
        reply = build_assistant_performance(from_user, "record")
    elif intent == "open_bets":
        reply = build_assistant_performance(from_user, "open")
    elif intent == "specials" or topic_name == "specials":
        reply = build_assistant_specials(from_user, target_date)
    elif intent == "acca" or topic_name == "football_accas":
        reply = build_assistant_acca(from_user, target_date)
    elif intent == "why_explain" or topic_name == "football_svr":
        reply = build_assistant_pick_explain(from_user, topic_name, target_date, context=ctx)
        selected_pick, _ = official_best_pick_for_assistant(target_date)
    else:
        reply = build_assistant_today_summary(from_user, target_date)
        selected_pick, _ = official_best_pick_for_assistant(target_date)

    mem_payload = memory_payload_from_pick(selected_pick, intent=intent, target_date=target_date)
    mem_payload.update({"topic": topic_name})
    assistant_set_context(chat_id, user_id, mem_payload)
    return reply + debug




# ==================================================
# v5.5.0 BLACK BOOK CONVERSATION PLANNER
# ==================================================
# Adds a lightweight planning layer above v5.4 memory:
# - Understand follow-ups like "what else" without repeating the last pick.
# - Keep default replies short/opinion-led.
# - Only give full reasoning when the user asks why/explain.
# - Store discussed selections so the next reply moves the conversation forward.
# - Keep results checking aligned with The Odds API v4 scores endpoint rules.

try:
    _v54_build_assistant_reply = build_assistant_reply
except Exception:
    _v54_build_assistant_reply = None


def bbce_words(text):
    return normalise_ai_text(text).split()


def bbce_contains_any(text, phrases):
    t = normalise_ai_text(text)
    return any(p in t for p in phrases)


def bbce_is_reason_request(text):
    t = normalise_ai_text(text).strip()
    return (
        t in {"why", "why?", "explain", "explain it", "how come", "reason", "reasons"}
        or bbce_contains_any(t, ["why do", "why this", "explain", "break down", "talk me through", "reasoning", "what makes"])
    )


def bbce_is_other_request(text):
    t = normalise_ai_text(text)
    return bbce_contains_any(t, [
        "what other", "any other", "anything else", "any others", "other bets", "else is there",
        "what else", "show others", "more bets", "another bet", "alternatives", "different bet"
    ])


def bbce_is_safe_request(text):
    return bbce_contains_any(text, ["safe", "safest", "lower risk", "less risky", "banker", "cautious", "protect", "safer"])


def bbce_is_avoid_request(text):
    return bbce_contains_any(text, ["avoid", "stay away", "wouldnt touch", "wouldn't touch", "skip", "weakest", "worst", "not back"])


def bbce_is_compare_request(text):
    return bbce_contains_any(text, ["compare", "vs", "versus", "which one", "which would", "better", "value or safe", "safe or value"])


def bbce_is_today_opinion(text):
    return bbce_contains_any(text, ["what do you think", "thoughts", "view", "opinion", "fancy", "like today", "card look", "worth backing", "worth a play"])


def bbce_pick_key(p):
    return (str((p or {}).get("selection") or "").strip().lower() + "|" + str((p or {}).get("fixture") or "").strip().lower())


def bbce_sorted_picks(target_date):
    picks, source = all_cached_or_ledger_picks(target_date)
    picks = [p for p in picks or [] if p]
    picks.sort(key=pick_strength, reverse=True)
    return picks, source


def bbce_discussed_keys(ctx):
    keys = set()
    if not isinstance(ctx, dict):
        return keys
    if ctx.get("last_selection"):
        keys.add((str(ctx.get("last_selection") or "").strip().lower() + "|" + str(ctx.get("last_fixture") or "").strip().lower()))
    for item in ctx.get("discussed_picks", []) or []:
        if isinstance(item, str) and item:
            keys.add(item.lower())
    return keys


def bbce_update_discussed(chat_id, user_id, ctx, pick=None, intent=None, stage=None, target_date=None):
    discussed = []
    try:
        discussed = list(ctx.get("discussed_picks", []) or []) if isinstance(ctx, dict) else []
    except Exception:
        discussed = []
    if pick:
        key = bbce_pick_key(pick)
        if key and key not in discussed:
            discussed.append(key)
    discussed = discussed[-8:]
    payload = memory_payload_from_pick(pick, intent=intent, target_date=target_date) if pick else {"last_intent": intent, "target_date": str(target_date or "")}
    payload.update({"conversation_stage": stage or intent, "discussed_picks": discussed})
    assistant_set_context(chat_id, user_id, payload)


def bbce_pick_one_by_category(picks, category):
    category = str(category or "").upper()
    found = [p for p in picks if pick_category(p) == category]
    return max(found, key=pick_strength, default=None)


def bbce_format_short_pick(p, label=None):
    if not p:
        return ""
    cat = pick_category(p)
    emoji = {"SAFE":"🟢", "VALUE":"🟡", "RISKY":"🔴", "ACCA":"🎟️"}.get(cat, "📌")
    title = label or cat.title()
    return "\n".join([
        f"{emoji} <b>{bb_escape(title)}</b>",
        f"<b>{bb_escape(str(p.get('selection') or 'Selection'))}</b>",
        f"<i>{bb_escape(str(p.get('fixture') or ''))}</i>",
        f"{bb_escape(cat.title())} | {bb_escape(pick_odds_text(p))} | {pick_score(p)}/100",
    ])


def build_bbce_today_opinion(from_user, target_date=None, ctx=None):
    target_date = target_date or london_today()
    user = assistant_user_label(from_user)
    picks, source = bbce_sorted_picks(target_date)
    specials = cached_specials_summary_for_assistant(target_date)
    acca = get_cached_acca_card(target_date) if "get_cached_acca_card" in globals() else None
    best = picks[0] if picks else None
    if not best:
        return "\n".join([
            f"{user}", "", "📚 <b>THE BLACK BOOK VIEW</b>", "",
            "It looks quiet at the moment. I wouldn’t force anything just for action.", "",
            "I can’t see a cached SVR pick for this date yet, and I won’t trigger a fresh scan from chat.", "",
            "<b>My view:</b> wait for the official card or keep the bank protected.", "", "<i>Find The Edge.</i>"
        ]), None
    score = pick_score(best)
    band, label, emoji = analyst_score_band(score)
    cat = pick_category(best)
    if score >= 90:
        opener = "I like today’s card. It looks selective, but the main route is strong enough to take seriously."
    elif score >= 80:
        opener = "I like today’s card, but I wouldn’t go heavy. There’s a clear main angle, not a banker."
    elif score >= 70:
        opener = "It’s playable today, but I’d keep it measured rather than aggressive."
    else:
        opener = "I’m not overly excited by the card. I’d avoid forcing too much around it."
    extras = []
    safe = bbce_pick_one_by_category(picks, "SAFE")
    value = bbce_pick_one_by_category(picks, "VALUE")
    if safe and bbce_pick_key(safe) != bbce_pick_key(best):
        extras.append("🟢 There is a safer route available if you want lower risk.")
    if value and bbce_pick_key(value) != bbce_pick_key(best):
        extras.append("🟡 There is also a Value angle if you want better odds.")
    if acca and acca.get("message"):
        extras.append("🎟️ There’s an acca card cached too, but I’d keep that as a small add-on.")
    if specials and specials.get("ready"):
        extras.append("⭐ Specials are available as the higher-variance option.")
    return "\n".join([
        f"{user}", "", "📚 <b>THE BLACK BOOK VIEW</b>", f"📅 <b>{scan_date_label(target_date)}</b>", "",
        opener, "",
        f"The main angle is <b>{bb_escape(str(best.get('selection') or 'Selection'))}</b>.",
        f"<i>{bb_escape(str(best.get('fixture') or ''))}</i>",
        f"{cat.title()} | {bb_escape(pick_odds_text(best))} | {score}/100", "",
        "<b>My view:</b> playable, but stake according to the risk rather than the name of the team.",
        *(extras[:2] + [""] if extras else [""]),
        "Ask <i>why</i> if you want the deeper reasoning, or <i>what else?</i> if you want alternatives.",
        "", "<i>Find The Edge.</i>"
    ]), best


def build_bbce_other_bets(from_user, target_date=None, ctx=None):
    target_date = target_date or london_today()
    user = assistant_user_label(from_user)
    picks, source = bbce_sorted_picks(target_date)
    discussed = bbce_discussed_keys(ctx or {})
    remaining = [p for p in picks if bbce_pick_key(p) not in discussed]
    # If everything is already discussed, show the best non-main option rather than repeating the same best bet.
    if not remaining and picks:
        last_key = next(iter(discussed), "") if discussed else ""
        remaining = [p for p in picks if bbce_pick_key(p) != last_key] or picks[:1]
    specials = cached_specials_summary_for_assistant(target_date)
    acca = get_cached_acca_card(target_date) if "get_cached_acca_card" in globals() else None
    if not remaining and not (acca and acca.get("message")) and not (specials and specials.get("ready")):
        return "\n".join([
            f"{user}", "", "📚 <b>Other Bets</b>", "",
            "There isn’t much else I’d add right now.", "",
            "The model hasn’t produced enough extra quality to justify spreading the stake thin.", "",
            "<b>My view:</b> stick with the main route or wait for a cleaner card."
        ]), None
    lines = [f"{user}", "", "📚 <b>Other Bets</b>", "", "Yes — outside of the one we’ve already discussed, these are the other angles I’d look at:", ""]
    for idx, p in enumerate(remaining[:3], start=1):
        lines.append(bbce_format_short_pick(p, f"Option {idx}"))
        lines.append("")
    if acca and acca.get("message"):
        lines.append("🎟️ There’s also an official acca cached, but I’d keep that smaller than singles.")
    if specials and specials.get("ready"):
        lines.append("⭐ Specials are available too — higher variance, small stake only.")
    lines.extend(["", "<b>My view:</b> don’t spread too wide. Pick the angle that matches your risk level."])
    return "\n".join(lines), (remaining[0] if remaining else None)


def build_bbce_safe_view(from_user, target_date=None, ctx=None):
    target_date = target_date or london_today()
    user = assistant_user_label(from_user)
    picks, _ = bbce_sorted_picks(target_date)
    safe = bbce_pick_one_by_category(picks, "SAFE") or (picks[0] if picks else None)
    if not safe:
        return "\n".join([f"{user}", "", "🟢 <b>Safest Angle</b>", "", "I can’t see a cached safe route yet. I wouldn’t invent one from chat."]), None
    return "\n".join([
        f"{user}", "", "🟢 <b>Safest Angle</b>", "",
        "If you want the lower-risk route, this is where I’d look first:", "",
        bbce_format_short_pick(safe, "Safest Pick"), "",
        "<b>My view:</b> better for cautious staking. It may not return as much, but it asks less of the game.",
        "Ask <i>why</i> if you want the reasoning."
    ]), safe


def build_bbce_avoid_view(from_user, target_date=None, ctx=None):
    target_date = target_date or london_today()
    user = assistant_user_label(from_user)
    picks, _ = bbce_sorted_picks(target_date)
    risky = bbce_pick_one_by_category(picks, "RISKY")
    weakest = min(picks, key=pick_strength, default=None)
    target = risky or weakest
    if not target:
        return "\n".join([f"{user}", "", "⚠️ <b>Risk View</b>", "", "There isn’t enough cached data for me to say what I’d avoid yet."]), None
    return "\n".join([
        f"{user}", "", "⚠️ <b>Risk View</b>", "",
        "The one I’d be most careful with is:", "",
        bbce_format_short_pick(target, "Careful With This"), "",
        "<b>My view:</b> I’m not saying it can’t land — just that it shouldn’t be the main stake. Keep it small or leave it if you want a cleaner day."
    ]), target


def build_bbce_compare_view(from_user, target_date=None, ctx=None):
    target_date = target_date or london_today()
    user = assistant_user_label(from_user)
    picks, _ = bbce_sorted_picks(target_date)
    safe = bbce_pick_one_by_category(picks, "SAFE")
    value = bbce_pick_one_by_category(picks, "VALUE")
    best = picks[0] if picks else None
    if not safe and not value:
        return build_bbce_today_opinion(from_user, target_date, ctx)
    lines = [f"{user}", "", "⚖️ <b>Comparison View</b>", ""]
    if safe:
        lines.append(bbce_format_short_pick(safe, "Lower Risk")); lines.append("")
    if value:
        lines.append(bbce_format_short_pick(value, "Better Price")); lines.append("")
    lines.extend([
        "<b>My view:</b> if you’re protecting the bank, lean safer. If you’re happy taking more risk for a better return, the Value route is the better upside play.",
        "", "Ask <i>split £20</i> if you want a sensible staking split."
    ])
    return "\n".join(lines), (value or safe or best)


def bbce_plan_intent(text, base_intent, topic_name, ctx):
    t = normalise_ai_text(text)
    if bbce_is_reason_request(t):
        return "reason"
    if bbce_is_other_request(t):
        return "other_bets"
    if bbce_is_avoid_request(t):
        return "avoid"
    if bbce_is_compare_request(t):
        return "compare"
    if bbce_is_safe_request(t):
        return "safe"
    if base_intent in {"acca", "specials", "best_bet", "value_pick", "risky_pick", "bet_builder", "performance", "open_bets", "challenge_choice", "challenge_menu", "my_record", "leaderboard", "responsible_gambling"}:
        return base_intent
    if bbce_is_today_opinion(t) or base_intent in {"today_summary", "unknown"}:
        return "today_opinion"
    return base_intent or "today_opinion"


def build_assistant_reply(text, message, from_user):
    thread_id = message.get("message_thread_id")
    topic_name = assistant_topic_name(thread_id)
    target_date = assistant_detect_date(text)
    base_intent, confidence, scores = assistant_detect_intent(text, topic_name)
    chat_id = (message.get("chat") or {}).get("id")
    user_id = (from_user or {}).get("id")
    ctx = assistant_get_context(chat_id, user_id)
    planned = bbce_plan_intent(text, base_intent, topic_name, ctx)
    debug = f"\n\n<i>AI Debug: {planned}/{base_intent} ({confidence}) | topic={topic_name}</i>" if AI_DEBUG_MODE and is_admin_user(user_id) else ""
    selected_pick = None

    if planned == "reason":
        reply = build_assistant_pick_explain(from_user, topic_name, target_date, context=ctx)
        # Keep same selected pick from memory if available.
        if ctx and ctx.get("last_selection"):
            selected_pick = {"selection": ctx.get("last_selection"), "fixture": ctx.get("last_fixture"), "category": ctx.get("last_category"), "fixture_score": ctx.get("last_score"), "odds_fractional": ctx.get("last_odds")}
    elif planned == "other_bets":
        reply, selected_pick = build_bbce_other_bets(from_user, target_date, ctx)
    elif planned == "safe":
        reply, selected_pick = build_bbce_safe_view(from_user, target_date, ctx)
    elif planned == "avoid":
        reply, selected_pick = build_bbce_avoid_view(from_user, target_date, ctx)
    elif planned == "compare":
        reply, selected_pick = build_bbce_compare_view(from_user, target_date, ctx)
    elif planned == "today_opinion":
        reply, selected_pick = build_bbce_today_opinion(from_user, target_date, ctx)
    else:
        # Use the stable v5.4 handlers for commands/special areas, then still store stage.
        if _v54_build_assistant_reply:
            reply = _v54_build_assistant_reply(text, message, from_user)
        else:
            reply = build_assistant_today_summary(from_user, target_date)
        if planned in {"best_bet", "value_pick", "risky_pick"}:
            cat = "VALUE" if planned == "value_pick" else "RISKY" if planned == "risky_pick" else None
            selected_pick, _ = official_best_pick_for_assistant(target_date, cat)
        else:
            selected_pick, _ = official_best_pick_for_assistant(target_date)

    bbce_update_discussed(chat_id, user_id, ctx or {}, selected_pick, intent=planned, stage=planned, target_date=target_date)
    return reply + debug


# v5.5 result-checking guardrails aligned to Odds API v4 docs:
# - /scores with daysFrom returns completed games up to 3 days back.
# - daysFrom costs more than live-only scores, so this remains admin/scheduler only.
# - Score-derived settlement covers team result, totals and BTTS-style legs.
try:
    RESULT_CHECK_GUIDELINES = {
        "endpoint": "/v4/sports/{sport}/scores/",
        "daysFrom_min": 1,
        "daysFrom_max": 3,
        "admin_only": True,
        "auto_supported": ["team_win", "over_under_2_5", "btts", "simple_combos"],
        "manual_or_future_source": ["corners", "cards", "player_shots", "player_assists", "player_goalscorer"],
    }
except Exception:
    pass

try:
    _v55_original_fetch_scores_for_sport = fetch_scores_for_sport
    def fetch_scores_for_sport(sport_key, days_from=None):
        try:
            df = int(days_from if days_from is not None else SCORES_DAYS_FROM)
        except Exception:
            df = int(SCORES_DAYS_FROM or 3)
        df = max(1, min(3, df))
        return odds_api_get(f"/sports/{sport_key}/scores", params={"daysFrom": df, "dateFormat": "iso"}) or []
except Exception:
    pass

try:
    LATEST_CHANGES.insert(0, "v5.4.0 Conversation Memory: assistant now stores short per-user context for follow-ups like why/stake more, and uses analyst-style varied replies grounded in cached picks.")
except Exception:
    pass



# ============================================================
# v6.0.0 PRODUCTION BASELINE PATCH
# ------------------------------------------------------------
# Baseline rules:
# - Members never pull fixtures, discover markets, refresh odds, or run Specials.
# - /scanfootball remains cache-only SVR posting with polls.
# - Admin force commands remain the only manual refresh path.
# - Scheduler handles the day: morning fixtures/markets, midday SVR/Accas,
#   one daily Specials combo before the first eligible future kick-off,
#   evening tomorrow preview, and standard football result checking.
# - Results settlement is limited to standard score-derived football markets.
# ============================================================

try:
    VERSION = "THE BLACK BOOK v6.0.0"
    LATEST_CHANGES.insert(0, "v6.0.0 Baseline: automated cache-first football workflow, once-daily Specials, conversation planner, SVR/Acca polls, admin-only force refresh, and standard football results checking.")
except Exception:
    pass

SPECIALS_DAILY_BEFORE_KICKOFF_MINUTES = int(os.environ.get("SPECIALS_DAILY_BEFORE_KICKOFF_MINUTES", "120") or 120)
SPECIALS_DAILY_CUTOFF_MINUTES = int(os.environ.get("SPECIALS_DAILY_CUTOFF_MINUTES", "10") or 10)
RESULT_CHECK_HOUR = int(os.environ.get("RESULT_CHECK_HOUR", "22") or 22)
RESULT_CHECK_MINUTE = int(os.environ.get("RESULT_CHECK_MINUTE", "30") or 30)

_SCORE_SETTLEMENT_BLOCKED_KEYWORDS = (
    "corner", "corners", "card", "cards", "shot", "shots", "assist", "assists",
    "goalscorer", "anytime", "player", "foul", "tackle", "saves", "booking",
)


def is_standard_score_settleable_pick(pick):
    """Only standard football bets are settled from the Odds API /scores endpoint."""
    source = str(pick.get("source") or "").lower()
    posted_topic = str(pick.get("posted_topic") or "").lower()
    selection = str(pick.get("selection") or "").lower()
    category = str(pick.get("category") or "").lower()

    if "special" in source or "special" in posted_topic or "special" in category:
        return False
    if any(word in selection for word in _SCORE_SETTLEMENT_BLOCKED_KEYWORDS):
        return False

    supported_markers = (
        " win", " to win", "draw", "over 2.5", "under 2.5", "btts",
        "double chance", "draw no bet", "dnb",
    )
    return any(marker in selection for marker in supported_markers)


def _team_in_selection(team_name, selection):
    return bool(str(team_name or "").strip()) and str(team_name or "").lower() in str(selection or "").lower()


def settle_status_from_score_pick(pick, score_event):
    """v6.0: settle standard football markets only; leave Specials/manual-stat markets untouched."""
    if not is_standard_score_settleable_pick(pick):
        return None, "not score-settleable standard football"

    score_map = final_score_from_event(score_event)
    if score_map is None:
        return None, "not complete"

    home_key = normalise_team_name(pick.get("home_team"))
    away_key = normalise_team_name(pick.get("away_team"))
    if home_key not in score_map or away_key not in score_map:
        return None, "teams not matched"

    home_goals = int(score_map[home_key])
    away_goals = int(score_map[away_key])
    total_goals = home_goals + away_goals
    home_won = home_goals > away_goals
    away_won = away_goals > home_goals
    draw = home_goals == away_goals

    selection = str(pick.get("selection") or "").lower()
    home_name = str(pick.get("home_team") or "")
    away_name = str(pick.get("away_team") or "")
    leg_results = []

    # Team win / to win.
    if (" win" in selection or " to win" in selection or selection.endswith("win")) and "double chance" not in selection:
        if _team_in_selection(home_name, selection):
            leg_results.append(home_won)
        elif _team_in_selection(away_name, selection):
            leg_results.append(away_won)

    # Draw.
    if "draw" in selection and "double chance" not in selection and "draw no bet" not in selection:
        leg_results.append(draw)

    # Totals.
    if "over 2.5" in selection:
        leg_results.append(total_goals > 2.5)
    if "under 2.5" in selection:
        leg_results.append(total_goals < 2.5)

    # BTTS.
    if "btts" in selection:
        if "no" in selection:
            leg_results.append(not (home_goals > 0 and away_goals > 0))
        else:
            leg_results.append(home_goals > 0 and away_goals > 0)

    # Double chance. Handles wording such as "Team or Draw", "Team/Draw", or "Double Chance Team".
    if "double chance" in selection or " or draw" in selection or "/draw" in selection:
        if _team_in_selection(home_name, selection):
            leg_results.append(home_won or draw)
        elif _team_in_selection(away_name, selection):
            leg_results.append(away_won or draw)

    # Draw no bet / DNB. Draws are void.
    if "draw no bet" in selection or "dnb" in selection:
        if draw:
            return "void", f"{pick.get('home_team')} {home_goals}-{away_goals} {pick.get('away_team')}"
        if _team_in_selection(home_name, selection):
            leg_results.append(home_won)
        elif _team_in_selection(away_name, selection):
            leg_results.append(away_won)

    if not leg_results:
        return None, "market not score-settleable yet"

    return ("won" if all(leg_results) else "lost"), f"{pick.get('home_team')} {home_goals}-{away_goals} {pick.get('away_team')}"


def auto_result_check_and_settle():
    """v6.0: standard football settlement only. Specials stay pending/manual."""
    state = load_ledger_state()
    pending = [p for p in state.get("picks", []) if p.get("status") == "pending"]
    picks = [p for p in pending if is_standard_score_settleable_pick(p)]
    skipped = len(pending) - len(picks)
    if not pending:
        return {"checked": 0, "settled": 0, "skipped": 0, "messages": ["No pending picks."], "errors": []}
    if not picks:
        return {"checked": 0, "settled": 0, "skipped": skipped, "messages": ["No pending standard football picks to settle."], "errors": []}

    score_events, errors = score_event_lookup(days_from=SCORES_DAYS_FROM)
    checked = settled = 0
    messages = []
    for p in picks:
        checked += 1
        ev = find_score_event_for_pick(p, score_events)
        if not ev:
            continue
        status, result_text = settle_status_from_score_pick(p, ev)
        if status in {"won", "lost", "void"}:
            ok, msg = settle_pick_by_id(p.get("pick_id"), status, result_text)
            if ok:
                settled += 1
                messages.append(msg)
    return {"checked": checked, "settled": settled, "skipped": skipped, "messages": messages, "errors": errors}


def build_result_checking_message():
    result = auto_result_check_and_settle()
    lines = [
        "🧠 <b>THE BLACK BOOK RESULT CHECK</b>",
        "",
        f"Standard football picks checked: <b>{result.get('checked', 0)}</b>",
        f"Auto-settled: <b>{result.get('settled', 0)}</b>",
        f"Skipped non-score/Specials: <b>{result.get('skipped', 0)}</b>",
        "",
    ]
    if result.get("messages"):
        lines.append("<b>Settlement Log</b>")
        for msg in result.get("messages", [])[:10]:
            lines.append(f"• {msg}")
    else:
        lines.append("No completed standard football picks were ready to settle yet.")
    if result.get("errors"):
        lines.append("")
        lines.append("<b>API Notes</b>")
        for err in result.get("errors", [])[:5]:
            lines.append(f"• {err}")
    lines.extend(["", "<i>Auto-settlement is limited to Team Win, Draw, Over/Under 2.5, BTTS, Double Chance, Draw No Bet and combos made only from those legs. Specials remain manual/future-data-source settlement.</i>"])
    return "\n".join(lines)


def _v60_parse_kickoff(event):
    try:
        return parse_event_datetime(event.get("commence_time"))
    except Exception:
        return None


def _v60_cached_today_events_for_specials():
    target_date = london_today()
    sport_keys = FOOTBALL_SPORT_KEYS
    try:
        events, errors, source = get_events_for_date(target_date, sport_keys, allow_refresh=False)
        return target_date, sport_keys, events or [], errors or [], source
    except Exception as exc:
        return target_date, sport_keys, [], [clean_api_error(exc)], "cache_error"


def _v60_first_future_event_for_specials(events):
    now = now_utc()
    future = []
    for ev in events or []:
        dt = _v60_parse_kickoff(ev)
        if not dt:
            continue
        # Ignore fixtures that are already too close/started; select the next eligible future fixture.
        if dt > now + timedelta(minutes=SPECIALS_DAILY_CUTOFF_MINUTES):
            future.append((dt, ev))
    future.sort(key=lambda item: item[0])
    return future[0] if future else (None, None)


def run_daily_specials_from_cache_once():
    """One official Specials combo per day, from cache only, before the first eligible future kick-off."""
    target_date, sport_keys, events, errors, source = _v60_cached_today_events_for_specials()
    if not events:
        return {"ok": False, "posted": 0, "reason": "no_cached_events", "errors": errors, "source": source}

    kickoff_dt, first_event = _v60_first_future_event_for_specials(events)
    if not kickoff_dt:
        return {"ok": True, "posted": 0, "skipped": True, "reason": "no_future_eligible_fixture", "source": source}

    minutes_to_kickoff = (kickoff_dt - now_utc()).total_seconds() / 60
    if minutes_to_kickoff > SPECIALS_DAILY_BEFORE_KICKOFF_MINUTES:
        return {"ok": True, "posted": 0, "skipped": True, "reason": "too_early", "minutes_to_kickoff": round(minutes_to_kickoff, 1), "source": source}

    # Use cached events only. Do not call cached_or_refresh_football_odds here.
    result = send_specials_from_scan(events)
    result = result if isinstance(result, dict) else {"posted": 0, "raw": str(result)}
    result.update({
        "ok": True,
        "source": source,
        "date": str(target_date),
        "first_fixture": f"{first_event.get('home_team')} vs {first_event.get('away_team')}",
        "kickoff": kickoff_dt.isoformat(),
        "minutes_to_kickoff": round(minutes_to_kickoff, 1),
        "daily_once": True,
    })
    return result


def run_scheduled_result_check():
    """Scheduler wrapper for standard football result settlement."""
    msg = build_result_checking_message()
    try:
        response = send_to_football_results_topic(msg)
        return {"ok": getattr(response, "status_code", 500) == 200, "posted": True, "status": getattr(response, "status_code", 500)}
    except Exception as exc:
        return {"ok": False, "posted": False, "error": clean_api_error(exc)}


_v60_previous_run_scheduler_tick = run_scheduler_tick

def run_scheduler_tick():
    """v6.0 scheduler: existing tasks + once-daily Specials + results check."""
    base = _v60_previous_run_scheduler_tick()
    if not AUTO_SCHEDULER_ENABLED:
        return base

    uk_now, now_minutes = uk_now_and_minutes()
    date_key = uk_now.strftime("%Y-%m-%d")
    ran = []
    try:
        if isinstance(base, dict):
            ran.extend(base.get("ran") or [])
    except Exception:
        pass

    # One Specials post per day, cache-only, once within the configured window before the next eligible fixture.
    ran.append(run_task_and_mark_once(f"daily_specials|{date_key}", "daily_specials", run_daily_specials_from_cache_once))

    # Standard football result check once per day after configured UK time.
    result_start = schedule_minutes(RESULT_CHECK_HOUR, RESULT_CHECK_MINUTE)
    if now_minutes >= result_start:
        ran.append(run_task_and_mark_once(f"result_check|{date_key}", "result_check", run_scheduled_result_check))

    if isinstance(base, dict):
        base["ran"] = ran
        base["version"] = VERSION
        return base
    return {"ok": True, "at_uk": uk_now.isoformat(), "ran": ran, "version": VERSION}


def build_scheduler_status_message():
    state = load_scheduler_state()
    sent = state.get("sent", {}) if isinstance(state.get("sent", {}), dict) else {}
    log = state.get("task_log", []) if isinstance(state.get("task_log", []), list) else []
    uk_now, _ = uk_now_and_minutes()
    ledger_count = len(load_ledger_state().get("picks", []))
    today = uk_now.strftime("%Y-%m-%d")
    lines = [
        "🕒 <b>THE BLACK BOOK SCHEDULER</b>", "",
        f"Version: <b>{VERSION}</b>",
        f"UK time: <b>{uk_now.strftime('%d %b %Y %H:%M')}</b>",
        f"Enabled: <b>{AUTO_SCHEDULER_ENABLED}</b>",
        f"Ledger count: <b>{ledger_count}</b>",
        "",
        "<b>v6.0 Daily Flow</b>",
        f"• Morning: fixtures/markets cache — <b>{MORNING_UPDATE_HOUR:02d}:{MORNING_UPDATE_MINUTE:02d}</b>",
        f"• Matchday SVR/Accas — <b>{MATCHDAY_UPDATE_HOUR:02d}:{MATCHDAY_UPDATE_MINUTE:02d}</b>",
        f"• Specials: once daily, <b>{SPECIALS_DAILY_BEFORE_KICKOFF_MINUTES} mins before first eligible future kick-off</b>",
        f"• Tomorrow cache/preview — <b>{TOMORROW_PREVIEW_HOUR:02d}:{TOMORROW_PREVIEW_MINUTE:02d}</b>",
        f"• Results check — <b>{RESULT_CHECK_HOUR:02d}:{RESULT_CHECK_MINUTE:02d}</b>",
        "",
        "<b>Today’s sent keys</b>",
    ]
    todays = [k for k in sent.keys() if today in k]
    if todays:
        for key in sorted(todays)[-15:]:
            lines.append(f"• <code>{key}</code>")
    else:
        lines.append("No scheduled tasks marked sent today yet.")
    lines.append("")
    lines.append("<b>Recent scheduler log</b>")
    if log:
        for item in log[-8:]:
            lines.append(f"• {item.get('at', '')[:16]} — {item.get('task')} — {item.get('status')}")
    else:
        lines.append("No scheduler log yet.")
    return "\n".join(lines)

try:
    LATEST_CHANGES.insert(0, "v6.0.0 Results: standard football bets only are auto-settled from The Odds API scores endpoint; Specials remain manual/future-stat settlement.")
    LATEST_CHANGES.insert(0, "v6.0.0 Specials: scheduler posts one official Specials combo per day from cache only before the first eligible future kick-off.")
except Exception:
    pass


# =========================
# THE BLACK BOOK v6.0.1
# Poll close-at-kickoff + verdict capture
# =========================

POLL_CLOSE_CHECK_MINUTES = int(os.environ.get("POLL_CLOSE_CHECK_MINUTES", "5") or 5)
POLL_CLOSE_GRACE_SECONDS = int(os.environ.get("POLL_CLOSE_GRACE_SECONDS", "0") or 0)


def _bb601_parse_iso_datetime(value):
    raw = str(value or "").strip()
    if not raw:
        return None
    try:
        dt = datetime.fromisoformat(raw.replace("Z", "+00:00"))
        if dt.tzinfo is None:
            dt = dt.replace(tzinfo=timezone.utc)
        return dt.astimezone(timezone.utc)
    except Exception:
        return None


def _bb601_kickoff_from_scored(scored):
    try:
        event = ((scored or {}).get("event") or {})
        return parse_event_datetime(event.get("commence_time"))
    except Exception:
        return None


def _bb601_earliest_kickoff_for_date(target_date=None, sport_keys=None):
    """Return earliest cached fixture kickoff for the date. Cache-only; never calls Odds API."""
    target_date = target_date or london_today()
    try:
        events, errors, source = get_events_for_date(target_date, sport_keys or FOOTBALL_SPORT_KEYS, allow_refresh=False)
    except TypeError:
        events, errors = read_football_cache(target_date, sport_keys or FOOTBALL_SPORT_KEYS)
        source = "football_cache"
    except Exception:
        events, source = [], "cache_error"

    kickoffs = []
    for ev in events or []:
        dt = parse_event_datetime(ev.get("commence_time"))
        if dt:
            kickoffs.append(dt)
    return min(kickoffs) if kickoffs else None


def _bb601_extract_poll_result(response):
    try:
        result = (response.json().get("result") or {})
        poll = result.get("poll") or {}
        return {
            "message_id": result.get("message_id"),
            "poll_id": poll.get("id"),
            "poll": poll,
        }
    except Exception:
        return {"message_id": None, "poll_id": None, "poll": {}}


def _bb601_poll_votes_from_poll(poll):
    rows = []
    total = 0
    try:
        for opt in (poll or {}).get("options", []) or []:
            count = int(opt.get("voter_count") or 0)
            total += count
            rows.append({
                "text": str(opt.get("text") or ""),
                "voter_count": count,
            })
    except Exception:
        pass
    for row in rows:
        row["percentage"] = round((row.get("voter_count", 0) / total) * 100, 1) if total else 0.0
    return {"total_votes": total, "options": rows}


# Override v5.x poll memory so every official poll can be closed later.
def remember_challenge_poll(
    poll_id,
    target_date=None,
    source="svr_scan",
    fixture_key=None,
    fixture=None,
    options=None,
    option_categories=None,
    bot_pick_category=None,
    chat_id=None,
    message_id=None,
    thread_id=None,
    kickoff=None,
    close_at=None,
    bet_type=None,
):
    if not poll_id:
        return
    target_date = target_date or london_today()
    state = load_challenge_state()
    polls = state.setdefault("polls", {})
    close_dt = close_at or kickoff
    if isinstance(close_dt, datetime):
        close_iso = close_dt.astimezone(timezone.utc).isoformat()
    else:
        close_iso = str(close_dt or "")

    polls[str(poll_id)] = {
        "date": target_date.isoformat(),
        "source": source,
        "fixture_key": str(fixture_key or "daily"),
        "fixture": fixture or "",
        "options": options or CHALLENGE_POLL_OPTIONS,
        "option_categories": option_categories or ["SAFE", "VALUE", "RISKY", "NO BET"],
        "bot_pick_category": str(bot_pick_category or "").upper(),
        "created_at": now_utc().isoformat(),
        "chat_id": str(chat_id or FOOTBALL_CHAT_ID),
        "message_id": message_id,
        "thread_id": thread_id,
        "kickoff": close_iso,
        "close_at": close_iso,
        "poll_closed": False,
        "closed_at": "",
        "bet_type": bet_type or source,
        "final_votes": {},
    }
    save_challenge_state(state)


def stop_telegram_poll(chat_id, message_id):
    payload = {"chat_id": chat_id, "message_id": int(message_id)}
    return requests.post(api_url("stopPoll"), json=payload, timeout=20)


def close_due_community_polls():
    """Close official community polls at kick-off and store final vote percentages."""
    state = load_challenge_state()
    polls = state.setdefault("polls", {})
    now = now_utc() - timedelta(seconds=POLL_CLOSE_GRACE_SECONDS)
    checked = closed = skipped = 0
    errors = []

    for poll_id, meta in list(polls.items()):
        if meta.get("poll_closed"):
            continue
        close_at = _bb601_parse_iso_datetime(meta.get("close_at") or meta.get("kickoff"))
        if not close_at:
            skipped += 1
            continue
        if now < close_at:
            continue
        checked += 1
        chat_id = meta.get("chat_id") or FOOTBALL_CHAT_ID
        message_id = meta.get("message_id")
        if not message_id:
            skipped += 1
            meta["poll_closed"] = True
            meta["closed_at"] = now_utc().isoformat()
            meta["close_error"] = "missing poll message_id"
            continue
        try:
            response = stop_telegram_poll(chat_id, message_id)
            if getattr(response, "status_code", 500) == 200:
                poll = response.json().get("result") or {}
                meta["poll_closed"] = True
                meta["closed_at"] = now_utc().isoformat()
                meta["final_votes"] = _bb601_poll_votes_from_poll(poll)
                closed += 1
            else:
                errors.append(clean_api_error(getattr(response, "text", "stopPoll failed")))
        except Exception as exc:
            errors.append(clean_api_error(exc))

    save_challenge_state(state)
    return {"ok": True, "checked": checked, "closed": closed, "skipped": skipped, "errors": errors[:5]}


def build_poll_status_message():
    state = load_challenge_state()
    polls = state.get("polls", {}) if isinstance(state.get("polls", {}), dict) else {}
    open_polls = [p for p in polls.values() if not p.get("poll_closed")]
    closed_today = [p for p in polls.values() if p.get("poll_closed") and str(p.get("date")) == london_today().isoformat()]
    lines = [
        "🗳️ <b>THE BLACK BOOK POLLS</b>",
        "",
        f"Open polls: <b>{len(open_polls)}</b>",
        f"Closed today: <b>{len(closed_today)}</b>",
        "",
    ]
    if open_polls:
        lines.append("<b>Open</b>")
        for meta in open_polls[-8:]:
            close_at = _bb601_parse_iso_datetime(meta.get("close_at"))
            close_txt = close_at.astimezone(ZoneInfo("Europe/London")).strftime("%H:%M") if close_at else "unknown"
            lines.append(f"• {meta.get('fixture') or meta.get('source')} — closes {close_txt} UK")
    else:
        lines.append("No open polls.")
    return "\n".join(lines)


# Override SVR poll publisher so it stores message_id and closes at the fixture kick-off.
def send_fixture_challenge_poll(scored, target_date=None, route_name="football_svr", reply_to_message_id=None):
    target_date = target_date or london_today()
    fixture = fixture_name_for_scored_setup(scored)
    kickoff_dt = _bb601_kickoff_from_scored(scored)
    kickoff = kickoff_text(((scored or {}).get("event") or {}).get("commence_time"))
    bot_pick_category = bot_pick_category_from_scored(scored)

    category_rows = [
        ("SAFE", "🟢", selection_for_category_from_scored(scored, "safe")),
        ("VALUE", "🟡", selection_for_category_from_scored(scored, "value")),
        ("RISKY", "🔴", selection_for_category_from_scored(scored, "risky")),
    ]
    options = []
    option_categories = []
    for category, emoji, selection in category_rows:
        if not selection:
            continue
        star = " ⭐" if category == bot_pick_category else ""
        options.append(f"{emoji} {category}{star} — {selection}")
        option_categories.append(category)
    options.append("⚪ NO BET")
    option_categories.append("NO BET")

    question = f"📊 Community Verdict — {fixture}\n🕒 {kickoff}\nWhich official route are YOU backing?"
    thread_id = route_topic(route_name)
    response = send_telegram_poll(
        FOOTBALL_CHAT_ID,
        question,
        options,
        thread_id=thread_id,
        is_anonymous=False,
        reply_to_message_id=reply_to_message_id,
    )
    try:
        if getattr(response, "status_code", 500) == 200:
            info = _bb601_extract_poll_result(response)
            remember_challenge_poll(
                info.get("poll_id"),
                target_date,
                source=route_name,
                fixture_key=fixture_key_for_scored_setup(scored),
                fixture=fixture,
                options=options,
                option_categories=option_categories,
                bot_pick_category=bot_pick_category,
                chat_id=FOOTBALL_CHAT_ID,
                message_id=info.get("message_id"),
                thread_id=thread_id,
                kickoff=kickoff_dt,
                close_at=kickoff_dt,
                bet_type="SVR",
            )
    except Exception:
        pass
    return response


# Override Acca poll publisher so it closes at the earliest kick-off for the acca day.
def send_acca_challenge_poll(target_date=None, reply_to_message_id=None, message_text=""):
    sections = daily_acca_card_has_sections(message_text)
    if not sections:
        sections = ["SAFE ACCA", "VALUE ACCA", "RISKY ACCA"]

    options = []
    option_categories = []
    for section in sections:
        if section == "SAFE ACCA":
            options.append("🟢 Safe Acca")
            option_categories.append("SAFE_ACCA")
        elif section == "VALUE ACCA":
            options.append("🟡 Value Acca")
            option_categories.append("VALUE_ACCA")
        elif section == "RISKY ACCA":
            options.append("🔴 Risky Acca")
            option_categories.append("RISKY_ACCA")
    options.append("👀 Watching only")
    option_categories.append("WATCHING")

    target_date = target_date or london_today()
    close_dt = _bb601_earliest_kickoff_for_date(target_date, FOOTBALL_SPORT_KEYS)
    question = f"🎟️ Acca Verdict — {scan_date_label(target_date)}: what are you backing?"
    response = send_telegram_poll(
        FOOTBALL_CHAT_ID,
        question,
        options,
        thread_id=FOOTBALL_ACCAS_TOPIC_ID,
        is_anonymous=False,
        reply_to_message_id=reply_to_message_id,
    )
    try:
        if getattr(response, "status_code", 500) == 200:
            info = _bb601_extract_poll_result(response)
            remember_challenge_poll(
                info.get("poll_id"),
                target_date,
                source="football_accas",
                fixture_key=f"acca|{_bb532f_date_key(target_date)}",
                fixture=f"Daily Accas {scan_date_label(target_date)}",
                options=options,
                option_categories=option_categories,
                bot_pick_category=option_categories[0] if option_categories else None,
                chat_id=FOOTBALL_CHAT_ID,
                message_id=info.get("message_id"),
                thread_id=FOOTBALL_ACCAS_TOPIC_ID,
                kickoff=close_dt,
                close_at=close_dt,
                bet_type="ACCA",
            )
    except Exception:
        pass
    return response


# Results cards can now include community verdict evidence if available.
def community_verdict_for_fixture(fixture_key=None, source_prefix=None):
    state = load_challenge_state()
    polls = state.get("polls", {}) if isinstance(state.get("polls", {}), dict) else {}
    candidates = []
    for meta in polls.values():
        if fixture_key and str(meta.get("fixture_key")) != str(fixture_key):
            continue
        if source_prefix and not str(meta.get("source", "")).startswith(str(source_prefix)):
            continue
        votes = meta.get("final_votes") or {}
        if votes.get("total_votes"):
            candidates.append(meta)
    if not candidates:
        return ""
    meta = sorted(candidates, key=lambda x: str(x.get("closed_at") or x.get("created_at") or ""), reverse=True)[0]
    votes = meta.get("final_votes") or {}
    options = votes.get("options") or []
    if not options:
        return ""
    top = max(options, key=lambda r: r.get("voter_count", 0))
    return f"🗳️ Community Verdict: <b>{top.get('text')}</b> — <b>{top.get('percentage', 0)}%</b> ({votes.get('total_votes', 0)} votes)"


_v601_previous_run_scheduler_tick = run_scheduler_tick

def run_scheduler_tick():
    """v6.0.1 scheduler: existing v6.0 tasks + poll closure at kick-off."""
    base = _v601_previous_run_scheduler_tick()
    if not AUTO_SCHEDULER_ENABLED:
        return base
    try:
        poll_result = close_due_community_polls()
    except Exception as exc:
        poll_result = {"ok": False, "error": clean_api_error(exc), "task": "poll_close"}
    try:
        if isinstance(base, dict):
            ran = base.setdefault("ran", [])
            ran.append({"task": "poll_close", **poll_result})
            base["version"] = VERSION
            return base
    except Exception:
        pass
    return {"ok": True, "ran": [{"task": "poll_close", **poll_result}], "version": VERSION}


try:
    LATEST_CHANGES.insert(0, "v6.0.1 Poll Lock: SVR and Acca polls now store Telegram message IDs, close automatically at kick-off, and preserve final community vote percentages for later result cards.")
except Exception:
    pass



if __name__ == "__main__":
    start_internal_scheduler()
    port = int(os.environ.get("PORT", "10000"))
    app.run(host="0.0.0.0", port=port, debug=False)
