"""
app/extractor/metadata.py

Generate metadata for extracted webpages.
"""

from __future__ import annotations

import math
from collections import Counter
from urllib.parse import urlparse
from datetime import datetime


# Keywords used for page classification
CATEGORY_RULES = {
    "Admissions": [
        "admission",
        "fee",
        "eligibility",
        "apply",
    ],
    "Placements": [
        "placement",
        "recruiter",
        "company",
        "career",
        "internship",
    ],
    "Departments": [
        "department",
        "faculty",
        "hod",
        "laboratory",
        "curriculum",
        "vision",
        "mission",
    ],
    "Facilities": [
        "hostel",
        "library",
        "transport",
        "canteen",
        "sports",
    ],
    "Research": [
        "research",
        "publication",
        "patent",
    ],
    "Events": [
        "event",
        "seminar",
        "workshop",
        "conference",
        "hackathon",
    ],
}


DEPARTMENT_RULES = {
    "Computer Science": [
        "computer science",
        "cse",
    ],
    "Data Science": [
        "data science",
    ],
    "Artificial Intelligence": [
        "artificial intelligence",
        "machine learning",
        "aiml",
    ],
    "Civil Engineering": [
        "civil engineering",
    ],
    "Mechanical Engineering": [
        "mechanical engineering",
    ],
    "EEE": [
        "electrical",
    ],
    "ECE": [
        "electronics",
    ],
}


def word_count(text: str) -> int:
    return len(text.split())


def reading_time(words: int) -> int:
    """
    Reading speed ≈ 200 WPM
    """
    return max(1, math.ceil(words / 200))


def detect_category(text: str) -> str:
    text = text.lower()

    scores = Counter()

    for category, keywords in CATEGORY_RULES.items():

        for keyword in keywords:

            if keyword in text:
                scores[category] += 1

    if scores:
        return scores.most_common(1)[0][0]

    return "General"


def detect_department(text: str) -> str | None:
    text = text.lower()

    scores = Counter()

    for department, keywords in DEPARTMENT_RULES.items():

        for keyword in keywords:

            if keyword in text:
                scores[department] += 1

    if scores:
        return scores.most_common(1)[0][0]

    return None


def extract_domain(url: str) -> str:
    return urlparse(url).netloc


def generate_metadata(page: dict) -> dict:
    """
    Generate metadata for one extracted page.
    """

    content = page["content"]

    words = word_count(content)

    metadata = {

        "url": page["url"],

        "domain": extract_domain(page["url"]),

        "title": page["title"],

        "word_count": words,

        "character_count": len(content),

        "reading_time_minutes": reading_time(words),

        "heading_count": len(page["headings"]),

        "link_count": len(page["links"]),

        "department": detect_department(
            page["title"] + "\n" + content
        ),

        "category": detect_category(
            page["title"] + "\n" + content
        ),

        "language": "en",

        "crawled_at": datetime.utcnow().isoformat(),

    }

    return metadata