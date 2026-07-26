"""
app/extractor/content.py

Extract meaningful structured content from HTML pages.
"""

from bs4 import BeautifulSoup
from urllib.parse import urljoin
import re


REMOVE_TAGS = [
    "script",
    "style",
    "noscript",
    "form",
    "svg",
    "canvas",
]


MAIN_SELECTORS = [
    "main",
    "article",
    '[role="main"]',
    ".content",
    "#content",
    ".main-content",
    "#main-content",
]


def _clean_text(text: str) -> str:
    lines = []

    for line in text.splitlines():
        line = re.sub(r"\s+", " ", line).strip()
        if line:
            lines.append(line)

    return "\n\n".join(lines)


def _extract_headings(soup):
    headings = []

    for level in ["h1", "h2", "h3", "h4", "h5", "h6"]:
        for tag in soup.find_all(level):
            text = _clean_text(tag.get_text(" ", strip=True))
            if text:
                headings.append(
                    {
                        "level": level.upper(),
                        "text": text,
                    }
                )

    return headings


def _find_main_content(soup):
    for selector in MAIN_SELECTORS:
        node = soup.select_one(selector)
        if node:
            return node

    return soup.body if soup.body else soup


def _extract_links(node, base_url):
    links = []

    for a in node.find_all("a", href=True):
        links.append(
            {
                "text": _clean_text(a.get_text(" ", strip=True)),
                "url": urljoin(base_url, a["href"]),
            }
        )

    return links


def extract_content(html: str, url: str):

    soup = BeautifulSoup(html, "lxml")

    for tag in REMOVE_TAGS:
        for node in soup.find_all(tag):
            node.decompose()

    title = ""

    if soup.title:
        title = _clean_text(soup.title.get_text())

    headings = _extract_headings(soup)

    main = _find_main_content(soup)

    content = _clean_text(
        main.get_text("\n", strip=True)
    )

    links = _extract_links(main, url)

    return {
        "url": url,
        "title": title,
        "headings": headings,
        "content": content,
        "links": links,
    }