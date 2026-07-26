"""
app/extractor/cleaner.py

Clean extracted website text before chunking.
"""

from __future__ import annotations

import re
from typing import Iterable


BOILERPLATE_PATTERNS = [
    r"copyright\s+\d{4}.*",
    r"all rights reserved.*",
    r"privacy policy",
    r"terms and conditions",
    r"follow us on.*",
    r"powered by.*",
]


def normalize_whitespace(text: str) -> str:
    """Collapse excessive whitespace."""

    text = text.replace("\r", "\n")

    lines = [line.strip() for line in text.split("\n")]

    cleaned = []

    for line in lines:
        if line:
            cleaned.append(line)

    return "\n".join(cleaned)


def remove_duplicate_lines(text: str) -> str:
    """Remove repeated lines while preserving order."""

    seen = set()
    result = []

    for line in text.split("\n"):

        key = line.strip().lower()

        if not key:
            continue

        if key in seen:
            continue

        seen.add(key)
        result.append(line.strip())

    return "\n".join(result)


def remove_boilerplate(text: str) -> str:
    """Remove common footer/navigation text."""

    lines = []

    for line in text.split("\n"):

        skip = False

        for pattern in BOILERPLATE_PATTERNS:
            if re.search(pattern, line, flags=re.IGNORECASE):
                skip = True
                break

        if not skip:
            lines.append(line)

    return "\n".join(lines)


def remove_short_lines(text: str, min_length: int = 2) -> str:
    """Remove extremely short lines."""

    return "\n".join(
        line
        for line in text.split("\n")
        if len(line.strip()) >= min_length
    )


def remove_repeated_words(text: str) -> str:
    """
    Collapse consecutive repeated words.

    Example:
        AI AI AI -> AI
    """

    return re.sub(
        r"\b(\w+)(\s+\1\b)+",
        r"\1",
        text,
        flags=re.IGNORECASE,
    )


def clean_text(text: str) -> str:
    """
    Complete cleaning pipeline.
    """

    text = normalize_whitespace(text)

    text = remove_duplicate_lines(text)

    text = remove_boilerplate(text)

    text = remove_short_lines(text)

    text = remove_repeated_words(text)

    text = re.sub(r"[ \t]+", " ", text)

    text = re.sub(r"\n{3,}", "\n\n", text)

    return text.strip()