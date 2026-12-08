import pytest


@pytest.fixture(autouse=True)
def own_lockout_file(monkeypatch, tmp_path):
    # Each test gets its own failed-login file so lockouts never leak between tests.
    monkeypatch.setenv("PARAGI_LOCKOUT_FILE", str(tmp_path / "lockout.json"))


@pytest.fixture(autouse=True)
def no_builtin_connectors(monkeypatch):
    # The built-in business connectors (FIBY proof chain, Betting paper log, money ledger) would reach the internet.
    # They are tested with fake responses in test_connectors.py; everywhere else they stay off.
    monkeypatch.setenv("FIBY_PROOF_OFF", "1")
    monkeypatch.setenv("BETTING_LOG_OFF", "1")
    monkeypatch.delenv("PARAGI_LEDGER_URL", raising=False)
    from paragi import connectors
    connectors.clear_cache()
