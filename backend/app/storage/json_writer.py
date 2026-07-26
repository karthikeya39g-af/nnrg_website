"""
app/storage/json_writer.py

Save extracted webpages as structured JSON.
"""

from __future__ import annotations

import json
from pathlib import Path
from datetime import datetime
import hashlib


class JSONWriter:
    """
    Save extracted pages into JSON files.

    Directory structure:

    app/data/knowledge/
        page_0001.json
        page_0002.json
        ...
    """

    def __init__(self, output_dir: str = "app/data/knowledge"):

        self.output_dir = Path(output_dir)
        self.output_dir.mkdir(parents=True, exist_ok=True)

        self.counter = self._next_index()

    def _next_index(self) -> int:
        """
        Continue numbering if files already exist.
        """

        files = list(self.output_dir.glob("page_*.json"))

        if not files:
            return 1

        indexes = []

        for file in files:

            try:
                indexes.append(
                    int(file.stem.split("_")[1])
                )
            except Exception:
                pass

        return max(indexes, default=0) + 1

    def _checksum(self, text: str) -> str:
        """
        SHA256 checksum for duplicate detection.
        """

        return hashlib.sha256(
            text.encode("utf-8")
        ).hexdigest()

    def save(self, page: dict) -> Path:
        """
        Save one page.
        """

        data = {

            "id": self.counter,

            "url": page["url"],

            "title": page["title"],

            "headings": page["headings"],

            "content": page["content"],

            "links": page["links"],

            "metadata": page["metadata"],

            "checksum": self._checksum(
                page["content"]
            ),

            "saved_at": datetime.utcnow().isoformat()

        }

        filename = f"page_{self.counter:04}.json"

        filepath = self.output_dir / filename

        with open(
            filepath,
            "w",
            encoding="utf-8"
        ) as f:

            json.dump(
                data,
                f,
                indent=4,
                ensure_ascii=False
            )

        self.counter += 1

        return filepath