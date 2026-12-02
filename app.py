"""Entry point for Render: `gunicorn app:app`."""

import os

from paragi import create_app

app = create_app()

# Paragi HQ: the 3D command map at /hq (admin only, read-only).
from paragi_hq import init_app as init_hq  # noqa: E402

init_hq(app)

if __name__ == "__main__":
    app.run(host="0.0.0.0", port=int(os.getenv("PORT", "10000")), debug=False)
