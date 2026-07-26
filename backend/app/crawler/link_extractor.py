from bs4 import BeautifulSoup
from urllib.parse import urljoin, urlparse


def extract_links(html: str, base_url: str):
    """
    Extract all internal links from a webpage.
    """

    soup = BeautifulSoup(html, "html.parser")

    links = set()

    base_domain = urlparse(base_url).netloc

    # File types to ignore
    ignore_extensions = (
        ".pdf",
        ".jpg",
        ".jpeg",
        ".png",
        ".gif",
        ".svg",
        ".webp",
        ".zip",
        ".rar",
        ".doc",
        ".docx",
        ".xls",
        ".xlsx",
        ".ppt",
        ".pptx",
        ".mp4",
        ".mp3",
        ".avi",
        ".mov",
        ".exe",
    )

    for tag in soup.find_all("a", href=True):

        href = tag["href"].strip()

        # Convert relative URL to absolute URL
        full_url = urljoin(base_url, href)

        # Normalize Windows-style slashes
        full_url = full_url.replace("\\", "/")

        parsed = urlparse(full_url)

        # Ignore external websites
        if parsed.netloc != base_domain:
            continue

        # Ignore anchors (#section)
        if parsed.fragment:
            continue

        # Remove query parameters and fragments
        clean_url = parsed._replace(query="", fragment="").geturl()

        # Ignore files
        if clean_url.lower().endswith(ignore_extensions):
            continue

        # Remove trailing slash
        clean_url = clean_url.rstrip("/")

        links.add(clean_url)

    return sorted(links)