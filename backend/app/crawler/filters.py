"""
filters.py

URL filtering utilities for the website crawler.
"""

import json
from pathlib import Path
from urllib.parse import urlparse


# =====================================================
# Load Configuration
# =====================================================

CONFIG_PATH = (
    Path(__file__).resolve().parent.parent
    / "config"
    / "crawler_config.json"
)

with open(CONFIG_PATH, "r", encoding="utf-8") as f:
    CONFIG = json.load(f)


ALLOWED_DOMAINS = {
    domain.lower()
    for domain in CONFIG.get("allowed_domains", [])
}

INCLUDE_KEYWORDS = {
    keyword.lower()
    for keyword in CONFIG.get("include_keywords", [])
}

EXCLUDE_KEYWORDS = {
    keyword.lower()
    for keyword in CONFIG.get("exclude_keywords", [])
}

IGNORE_EXTENSIONS = tuple(
    ext.lower()
    for ext in CONFIG.get("ignore_extensions", [])
)


# =====================================================
# Helper Functions
# =====================================================

def normalize_url(url: str) -> str:
    """
    Normalize URL by removing query parameters,
    fragments and trailing slashes.
    """

    parsed = urlparse(url)

    clean = (
        f"{parsed.scheme}://{parsed.netloc}{parsed.path}"
    )

    return clean.rstrip("/")


def is_allowed_domain(url: str) -> bool:
    """
    Check if URL belongs to allowed domain.
    """

    domain = urlparse(url).netloc.lower()

    if domain.startswith("www."):
        domain = domain[4:]

    return domain in ALLOWED_DOMAINS


def has_ignored_extension(url: str) -> bool:
    """
    Ignore PDFs, Images, ZIPs etc.
    """

    path = urlparse(url).path.lower()

    return path.endswith(IGNORE_EXTENSIONS)


def contains_excluded_keyword(url: str) -> bool:
    """
    Reject URLs containing excluded keywords.
    """

    url = url.lower()

    return any(word in url for word in EXCLUDE_KEYWORDS)


def contains_included_keyword(url: str) -> bool:
    """
    Accept URLs containing useful keywords.
    """

    url = url.lower()

    return any(word in url for word in INCLUDE_KEYWORDS)


# =====================================================
# Main Filter
# =====================================================

def should_crawl(url: str) -> bool:
    """
    Returns True if crawler should visit this URL.
    """

    if not url:
        return False

    url = normalize_url(url)

    # Ignore external websites
    if not is_allowed_domain(url):
        return False

    # Ignore PDFs, Images, Videos etc.
    if has_ignored_extension(url):
        return False

    # Ignore unwanted pages
    if contains_excluded_keyword(url):
        return False

    # If include list is empty,
    # crawl everything remaining.
    if not INCLUDE_KEYWORDS:
        return True

    # Crawl if useful page
    if contains_included_keyword(url):
        return True

    return False