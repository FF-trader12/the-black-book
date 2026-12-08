"""The shared blackjack table: seats, betting window, turns in seat order, the dealer, payouts, and timeouts."""
import pytest

from paragi_hq import blackjack as bj
from paragi_hq import people


class Clock:
    def __init__(self):
        self.t = 1000.0


@pytest.fixture
def store(tmp_path, monkeypatch):
    clock = Clock()
    monkeypatch.setattr(people.time, "time", lambda: clock.t)
    s = people.Store(path=str(tmp_path / "p.json"))
    s.clock = clock
    return s


def rig(store, shoe):
    """Stack the shoe so the next cards drawn are `shoe` in order."""
    def fn(data, now):
        t = bj._table(data)
        t["shoe"] = ["2C"] * 70 + list(reversed(shoe))
    store.update(fn)


def test_totals():
    assert bj.total(["AS", "KD"]) == 21
    assert bj.total(["AS", "AD", "9C"]) == 21
    assert bj.total(["TS", "9D", "5C"]) == 24


def test_two_players_take_turns_and_settle(store):
    a = bj.act(store, "sam", "Sam", {"a": "sit"})
    b = bj.act(store, "ria", "Ria", {"a": "sit"})
    assert a["seat"] is not None and b["seat"] is not None and a["seat"] != b["seat"]
    first, second = sorted([("sam", a["seat"]), ("ria", b["seat"])], key=lambda x: x[1])
    # deal order: p1, p2, dealer, p1, p2, dealer hole. p1 gets T+7 (17), p2 gets 9+5 (14), dealer T+6 (16) then draws 5 = 21? no: 2C pad
    rig(store, ["TS", "9H", "TD", "7C", "5S", "6D", "8H", "4C"])
    bj.act(store, first[0], "x", {"a": "bet", "amount": 500, "have": 10000})
    st = bj.act(store, second[0], "y", {"a": "bet", "amount": 1000, "have": 10000})
    assert st["phase"] == "play" and st["turn"] == first[1]
    assert st["dealer"][1] is None  # hole card hidden
    err = bj.act(store, second[0], "y", {"a": "hit"})
    assert err.get("error")  # not their turn
    st = bj.act(store, first[0], "x", {"a": "stand"})
    assert st["turn"] == second[1]
    st = bj.act(store, second[0], "y", {"a": "hit"})  # 14 + 8 = 22, bust
    assert st["phase"] == "show"
    seats = {s["name"]: s for s in st["seats"] if s}
    # dealer had T+6 = 16, draws 4 -> 20: p1 (17) loses
    assert st["dealer_total"] == 20
    by_seat = st["seats"]
    assert by_seat[first[1]]["result"] == "lose" and by_seat[first[1]]["net"] == -500
    assert by_seat[second[1]]["result"] == "lose" and by_seat[second[1]]["net"] == -1000
    assert len(seats) == 2


def test_blackjack_pays_3_to_2_and_results_clear(store):
    bj.act(store, "sam", "Sam", {"a": "sit"})
    rig(store, ["AS", "9D", "KH", "8C"])
    st = bj.act(store, "sam", "Sam", {"a": "bet", "amount": 200, "have": 1000})
    assert st["phase"] == "show"
    me = st["seats"][st["seat"]]
    assert me["result"] == "bj" and me["net"] == 300
    store.clock.t += 30
    st = bj.act(store, "sam", "Sam", {})
    assert st["phase"] == "bet" and st["seats"][st["seat"]]["last"] == 200


def test_betting_window_and_turn_timeout(store):
    bj.act(store, "sam", "Sam", {"a": "sit"})
    bj.act(store, "ria", "Ria", {"a": "sit"})
    rig(store, ["TS", "9H", "TD", "7C", "5S", "6D", "2D", "2H"])
    st = bj.act(store, "sam", "Sam", {"a": "bet", "amount": 100, "have": 1000})
    assert st["phase"] == "bet" and st["left"] == bj.BET_WAIT
    store.clock.t += bj.BET_WAIT + 1
    st = bj.act(store, "sam", "Sam", {})
    assert st["phase"] == "play"
    assert [s["name"] for s in st["seats"] if s and s["cards"]] == ["Sam"]  # Ria sat out, no bet
    store.clock.t += bj.TURN_TIME + 1
    st = bj.act(store, "ria", "Ria", {})  # Ria keeps polling; Sam went quiet but stays seated
    assert st["phase"] == "show"


def test_bet_capped_by_chips_and_double(store):
    bj.act(store, "sam", "Sam", {"a": "sit"})
    rig(store, ["5S", "TD", "6C", "7D", "TC", "2H"])
    st = bj.act(store, "sam", "Sam", {"a": "bet", "amount": 9999999, "have": 300})
    me = st["seats"][st["seat"]]
    assert me["bet"] == 300 and st["phase"] == "play"
    st = bj.act(store, "sam", "Sam", {"a": "double", "have": 300})
    assert st.get("error")  # not enough chips to double
    st = bj.act(store, "sam", "Sam", {"a": "double", "have": 600})
    me = st["seats"][st["seat"]]
    assert me["bet"] == 600 and me["doubled"] and len(me["cards"]) == 3 and st["phase"] == "show"


def test_full_table_and_leaving(store):
    for k in range(bj.SEATS):
        assert bj.act(store, f"p{k}", f"P{k}", {"a": "sit"})["seat"] is not None
    assert bj.act(store, "late", "Late", {"a": "sit"}).get("error")
    bj.act(store, "p0", "P0", {"a": "leave"})
    assert bj.act(store, "late", "Late", {"a": "sit"})["seat"] is not None
