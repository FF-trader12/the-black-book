"""Placeholder for Paragi HQ's AI brain (owner, 2 Dec 2026: "just not the ai bit yet").

When it is switched on it will: answer like a chief of staff (point first, then numbers, then a next step), stream words,
run read-only lookups in parallel, remember earlier questions in the session, and cap at about 40 questions an hour.
It will read ANTHROPIC_API_KEY from the host settings only. It must never change bots, money or settings.
Until then every question gets a clear "not connected" answer and the page falls back to local search.
"""
RATE_LIMIT_PER_HOUR = 40
ENABLED = False


def status():
    return {"connected": ENABLED, "rate_limit_per_hour": RATE_LIMIT_PER_HOUR}


def answer(question):
    return {
        "connected": False,
        "question": question,
        "answer": "The AI brain isn't connected yet. I searched the map instead.",
    }
