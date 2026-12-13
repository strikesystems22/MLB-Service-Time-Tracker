"""The previous owner's identity stays out of this copy of the site.

This repository is a fork. The original site's domain, contact email,
Google Analytics id, AdSense publisher id and Cloudflare beacon token must
not reappear anywhere that is served or that builds a page -- a stray copy
would send this site's traffic or ad revenue to someone else's account.
Everything that identifies the owner now lives in scripts/site_config.py.

Run: python3 tests/test_site_identity.py
"""

from __future__ import annotations

import pathlib
import sys

ROOT = pathlib.Path(__file__).resolve().parents[1]
sys.path.insert(0, str(ROOT / "scripts"))

import site_config  # noqa: E402
import site_tags  # noqa: E402

PASS = 0
FAIL = 0

# The original owner's identifiers. Written split so this file does not
# match its own search.
OLD = (
    "bigleague" + "servicetime.com",
    "G-G04P" + "969TLX",
    "8748967" + "682918425",
    "b1a0b70a9b8944a9" + "892a99bc56e22e15",
    "rainbowmang0" + ".github.io",
)

# History and hand-entered reference notes may name the original site.
SKIP_DIRS = {".git", "reference", "handoff", "node_modules"}
TEXT_SUFFIXES = {".html", ".js", ".css", ".py", ".json", ".xml", ".txt", ".yml", ".md", ".cjs"}


def check(label, ok):
    global PASS, FAIL
    if ok:
        PASS += 1
    else:
        FAIL += 1
        print(f"FAIL: {label}")


def test_no_file_carries_the_old_owners_identifiers():
    hits = []
    for path in ROOT.rglob("*"):
        rel = path.relative_to(ROOT)
        if rel.parts and rel.parts[0] in SKIP_DIRS:
            continue
        if not path.is_file() or path.suffix not in TEXT_SUFFIXES:
            continue
        text = path.read_text(encoding="utf-8", errors="ignore")
        for needle in OLD:
            if needle in text:
                hits.append(f"{rel}: {needle}")
    for hit in hits[:20]:
        print("  ", hit)
    check(f"no file names the old owner's ids or domain ({len(hits)} hits)", not hits)
    check("no docs/CNAME pointing at the old domain", not (ROOT / "docs" / "CNAME").exists())


def test_empty_ids_emit_nothing_and_set_ids_emit_each_tag_once():
    saved = (site_config.GA_MEASUREMENT_ID, site_config.ADSENSE_CLIENT_ID)
    try:
        site_config.GA_MEASUREMENT_ID = site_config.ADSENSE_CLIENT_ID = ""
        check("no ids: no tags at all", site_tags.head_tags() == "")
        check("no ids: no ad slot", site_tags.ad_slot("player") == "")
        check("no ids: no ads.txt", site_config.ads_txt() == "")
        site_config.GA_MEASUREMENT_ID = "G-TEST000000"
        out = site_tags.head_tags()
        check("GA only: GA config once", out.count("gtag('config', 'G-TEST000000')") == 1)
        check("GA only: no AdSense", "adsbygoogle" not in out and "google-adsense-account" not in out)
        site_config.ADSENSE_CLIENT_ID = "ca-pub-0000000000000001"
        out = site_tags.head_tags()
        check("both: AdSense script once", out.count("adsbygoogle.js?client=ca-pub-0000000000000001") == 1)
        check("both: AdSense meta once", out.count('content="ca-pub-0000000000000001"') == 1)
        check("error page: GA but no ads", "adsbygoogle" not in site_tags.head_tags(adsense=False))
        check("ads.txt names the publisher",
              site_config.ads_txt() == "google.com, pub-0000000000000001, DIRECT, f08c47fec0942fa0\n")
    finally:
        site_config.GA_MEASUREMENT_ID, site_config.ADSENSE_CLIENT_ID = saved


def test_user_agent_names_the_site_and_the_contact_only_when_set():
    saved = site_config.CONTACT_EMAIL
    try:
        site_config.CONTACT_EMAIL = ""
        check("no email: bare host", site_config.user_agent() == site_config.site_host())
        site_config.CONTACT_EMAIL = "someone@example.com"
        check("email: host (email)",
              site_config.user_agent() == f"{site_config.site_host()} (someone@example.com)")
    finally:
        site_config.CONTACT_EMAIL = saved
    check("SITE_URL has a scheme and no trailing slash",
          site_config.SITE_URL.startswith("https://") and not site_config.SITE_URL.endswith("/"))


if __name__ == "__main__":
    test_no_file_carries_the_old_owners_identifiers()
    test_empty_ids_emit_nothing_and_set_ids_emit_each_tag_once()
    test_user_agent_names_the_site_and_the_contact_only_when_set()
    print(f"{PASS} passed, {FAIL} failed")
    sys.exit(1 if FAIL else 0)
