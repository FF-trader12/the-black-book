"""The Paragi Ltd businesses shown on the dashboard.

Each business reads its numbers from its own read-only JSON feed. The feed URL
(and an optional read-only token) are set as environment variables in Render:

    FIBY_FEED_URL, FIBY_FEED_TOKEN
    BETTING_FEED_URL, BETTING_FEED_TOKEN
    WEBLY_FEED_URL, WEBLY_FEED_TOKEN
    FIVERR_FEED_URL, FIVERR_FEED_TOKEN

Quick links can be overridden with <PREFIX>_LINKS, e.g.
    WEBLY_LINKS="Site|https://example.com,Leads|https://example.com/leads"
"""

from dataclasses import dataclass, field


@dataclass(frozen=True)
class Business:
    id: str
    name: str
    tagline: str
    env: str
    # Short monogram shown on the card (the theme is black and silver, so
    # businesses are told apart by name and monogram, not by colour).
    glyph: str
    default_links: tuple = field(default_factory=tuple)


BUSINESSES = (
    Business(
        id="fiby",
        name="FIBY",
        tagline="Trading research and bots",
        env="FIBY",
        glyph="FB",
        default_links=(("fibytrades.com", "https://fibytrades.com"),),
    ),
    Business(
        id="betting",
        name="Betting",
        tagline="Sports models and tracking",
        env="BETTING",
        glyph="BT",
    ),
    Business(
        id="webly",
        name="Webly",
        tagline="Websites for local businesses",
        env="WEBLY",
        glyph="WB",
    ),
    Business(
        id="fiverr",
        name="Fiverr",
        tagline="Freelance gigs and orders",
        env="FIVERR",
        glyph="FV",
        default_links=(("Fiverr seller dashboard", "https://www.fiverr.com/seller_dashboard"),),
    ),
)

BY_ID = {b.id: b for b in BUSINESSES}
