import pytest


@pytest.fixture(autouse=True)
def own_lockout_file(monkeypatch, tmp_path):
    # Each test gets its own failed-login file so lockouts never leak between tests.
    monkeypatch.setenv("PARAGI_LOCKOUT_FILE", str(tmp_path / "lockout.json"))
