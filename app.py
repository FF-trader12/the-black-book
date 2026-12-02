"""Entry point for Render: `gunicorn app:app`."""

import os

from paragi import create_app

app = create_app()

if __name__ == "__main__":
    app.run(host="0.0.0.0", port=int(os.getenv("PORT", "10000")), debug=False)
