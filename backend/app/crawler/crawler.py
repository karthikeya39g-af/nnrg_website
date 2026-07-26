"""
app/crawler/crawler.py

Phase 2
Crawler + Extractor + Cleaner + Metadata + JSON Storage
"""

from collections import deque
import random
import time

from app.crawler.fetcher import fetch_page
from app.crawler.link_extractor import extract_links
from app.crawler.filters import should_crawl

from app.extractor.content import extract_content
from app.extractor.cleaner import clean_text
from app.extractor.metadata import generate_metadata

from app.storage.json_writer import JSONWriter


START_URL = "https://nnrg.edu.in"


def crawl(start_url=START_URL):

    queue = deque([start_url])
    visited = set()

    writer = JSONWriter()
    pages_saved = 0

    while queue:

        url = queue.popleft()

        if url in visited:
            continue

        visited.add(url)

        print("=" * 70)
        print(f"Crawling : {url}")
        print("=" * 70)

        try:
            # Fetch page
            html = fetch_page(url)

            # ------------------------------
            # Extract structured content
            # ------------------------------
            page = extract_content(html, url)

            # Clean extracted text
            page["content"] = clean_text(page["content"])

            # Generate metadata
            page["metadata"] = generate_metadata(page)

            # Save JSON
            writer.save(page)

            pages_saved += 1
            print(f"Saved JSON : {pages_saved}")

            # ------------------------------
            # Discover new links
            # ------------------------------
            links = extract_links(html, url)

            print(f"Found {len(links)} links")

            added = 0

            for link in links:

                if link in visited:
                    continue

                if not should_crawl(link):
                    continue

                queue.append(link)
                added += 1

            print(f"Added {added} pages")

            # Be polite to the server
            time.sleep(random.uniform(0.5, 1.5))

        except Exception as e:
            print(f"ERROR : {url}")
            print(e)

    print("\n")
    print("=" * 70)
    print("CRAWLING COMPLETED")
    print("=" * 70)
    print(f"Visited Pages : {len(visited)}")
    print(f"Saved JSON    : {pages_saved}")


if __name__ == "__main__":
    crawl()