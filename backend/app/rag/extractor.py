from datetime import datetime
from urllib.parse import urljoin
from typing import List, Dict, Any

from bs4 import BeautifulSoup
import markdownify

def clean_html(html_content: str) -> BeautifulSoup:
    """
    Cleans HTML by removing navigation, headers, footers, scripts, etc.
    """
    soup = BeautifulSoup(html_content, "lxml")

    # Tags to remove
    unwanted_tags = [
        "nav", "header", "footer", "aside", "script", "style", "noscript", "iframe", "meta"
    ]
    unwanted_classes_ids = [
        "menu", "sidebar", "navbar", "footer", "header", "social", "advertisement", "ads", "breadcrumb", "carousel", "slider"
    ]

    for tag in soup.find_all(unwanted_tags):
        tag.decompose()

    for class_id in unwanted_classes_ids:
        # Remove by class
        for tag in soup.find_all(class_=lambda x: x and class_id in str(x).lower()):
            tag.decompose()
        # Remove by id
        for tag in soup.find_all(id=lambda x: x and class_id in str(x).lower()):
            tag.decompose()

    # Remove empty tags that aren't structural (br, hr, img are okay)
    for tag in soup.find_all():
        if len(tag.get_text(strip=True)) == 0 and tag.name not in ["br", "hr", "img"]:
            tag.decompose()

    return soup

def extract_metadata(soup: BeautifulSoup, url: str) -> Dict[str, Any]:
    """
    Extracts metadata from the parsed HTML and URL.
    """
    title_tag = soup.find("title")
    title = title_tag.get_text(strip=True) if title_tag else "Untitled Document"

    # Infer page type from URL or Title
    url_lower = url.lower()
    title_lower = title.lower()
    
    if "faculty" in url_lower or "faculty" in title_lower:
        page_type = "faculty"
    elif "course" in url_lower or "syllabus" in url_lower:
        page_type = "courses"
    elif "admission" in url_lower:
        page_type = "admissions"
    elif "placement" in url_lower:
        page_type = "placements"
    elif "lab" in url_lower or "facilit" in url_lower:
        page_type = "facilities"
    elif "hostel" in url_lower:
        page_type = "hostel"
    elif "fee" in url_lower:
        page_type = "fee_structure"
    elif "event" in url_lower or "activit" in url_lower:
        page_type = "events"
    else:
        page_type = "website"

    return {
        "title": title,
        "source_url": url,
        "crawl_date": datetime.utcnow().isoformat() + "Z",
        "page_type": page_type
    }

def html_to_markdown(soup: BeautifulSoup) -> str:
    """
    Converts cleaned BeautifulSoup object to Markdown.
    """
    # We use markdownify to convert html to markdown.
    html_str = str(soup)
    md_text = markdownify.markdownify(html_str, heading_style="ATX", escape_asterisks=False, escape_underscores=False)
    
    # Clean up excessive newlines
    lines = [line.strip() for line in md_text.splitlines() if line.strip()]
    return "\n\n".join(lines)

def extract_pdf_links(soup: BeautifulSoup, base_url: str) -> List[str]:
    """
    Extracts all absolute links to PDF files from the soup.
    """
    pdf_links = set()
    for a_tag in soup.find_all("a", href=True):
        href = a_tag["href"]
        if href.lower().endswith(".pdf"):
            full_url = urljoin(base_url, href)
            pdf_links.add(full_url)
    return list(pdf_links)
