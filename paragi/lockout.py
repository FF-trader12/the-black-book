"""Failed-login lockout shared by every worker process on the machine.

Render runs gunicorn with several workers. A dict in memory would give each worker its own count, so an attacker
would get MAX_FAILS tries per worker. Instead the counts live in one small JSON file guarded by an exclusive file lock.
If the file can't be used (read-only disk, odd platform) it falls back to memory rather than failing logins.
"""
import json
import os
import tempfile
import threading
import time

try:
    import fcntl
except ImportError:  # Windows: memory only
    fcntl = None


class Lockout:
    def __init__(self, max_fails=5, window=15 * 60, path=None):
        self.max_fails, self.window = max_fails, window
        self.path = path or os.getenv("PARAGI_LOCKOUT_FILE") or os.path.join(tempfile.gettempdir(), "paragi-lockout.json")
        self._mem, self._lock = {}, threading.Lock()

    def _update(self, fn):
        """Load the counts, let fn change them, save, all under one lock. Returns fn's result."""
        now = time.time()
        with self._lock:
            if fcntl is not None:
                try:
                    with open(self.path, "a+", encoding="utf-8") as f:
                        fcntl.flock(f, fcntl.LOCK_EX)
                        try:
                            f.seek(0)
                            raw = f.read()
                            try:
                                data = json.loads(raw) if raw.strip() else {}
                            except ValueError:
                                data = {}
                            data = self._prune(data, now)
                            out = fn(data, now)
                            f.seek(0)
                            f.truncate()
                            json.dump(data, f)
                            f.flush()
                        finally:
                            fcntl.flock(f, fcntl.LOCK_UN)
                    return out
                except OSError:
                    pass
            self._mem = self._prune(self._mem, now)
            return fn(self._mem, now)

    def _prune(self, data, now):
        if not isinstance(data, dict):
            return {}
        out = {}
        for ip, times in data.items():
            if isinstance(times, list):
                keep = [t for t in times if isinstance(t, (int, float)) and now - t < self.window]
                if keep:
                    out[ip] = keep[-50:]
        return out

    def locked(self, ip):
        return self._update(lambda d, now: len(d.get(ip, [])) >= self.max_fails)

    def fail(self, ip):
        def add(d, now):
            d.setdefault(ip, []).append(now)
        self._update(add)

    def clear(self):
        self._update(lambda d, now: d.clear())
