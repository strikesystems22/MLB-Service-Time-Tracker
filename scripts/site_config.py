"""Who runs this copy of the site: its address, contact email and tag ids.

Every value that identifies the site's owner lives here and nowhere else, so
a copy of the project can be pointed at a new owner by editing this one file
and rebuilding with ``update_service_time.py --recompute-derived``.

An empty string turns the feature off: no contact link, no Google Analytics,
no AdSense (and no ads.txt), no Cloudflare beacon. The hand-edited pages in
docs/ (index.html, about.html, privacy.html, contract.html, neutrality.html,
taxes.html) cannot read Python, so turning a tag on means adding it there by
hand too; tests/test_site_identity.py checks they agree with this file.
"""

from __future__ import annotations

import os

# Where the site is served from: scheme and host, no trailing slash. Every
# canonical URL, og:url, sitemap entry and JSON-LD url is built from it.
# The SITE_URL environment variable overrides it (for a preview build).
SITE_URL = os.environ.get("SITE_URL", "https://service-time-tracker-fence-hq.vercel.app").rstrip("/")

# Shown in the header sheet, footer and About/Privacy pages, and sent in the
# User-Agent of every Stats API call. Empty hides it everywhere.
CONTACT_EMAIL = ""

# Google Analytics 4 measurement id, e.g. "G-XXXXXXXXXX". Empty: no GA.
GA_MEASUREMENT_ID = ""

# AdSense publisher id, e.g. "ca-pub-0000000000000000". Empty: no ads,
# no ads meta tag, no ads.txt.
ADSENSE_CLIENT_ID = ""

# Cloudflare Web Analytics beacon token. Empty: no beacon.
CLOUDFLARE_BEACON_TOKEN = ""


def site_host() -> str:
    """The bare host name, for the User-Agent and printed worksheets."""
    return SITE_URL.split("://", 1)[-1].split("/", 1)[0]


def user_agent() -> str:
    """An honest User-Agent for Stats API calls: the site, and a contact if set."""
    host = site_host()
    return f"{host} ({CONTACT_EMAIL})" if CONTACT_EMAIL else host


def ads_txt() -> str:
    """The one ads.txt line AdSense needs, or "" when ads are off."""
    if not ADSENSE_CLIENT_ID:
        return ""
    pub = ADSENSE_CLIENT_ID.removeprefix("ca-")
    return f"google.com, {pub}, DIRECT, f08c47fec0942fa0\n"
