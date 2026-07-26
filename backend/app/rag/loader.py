"""
app/rag/loader.py

Load structured knowledge documents for the RAG pipeline.
"""

from pathlib import Path
import json
from typing import Iterator


from app.core.config import settings

class KnowledgeLoader:
    """
    Loads JSON knowledge documents.
    """

    REQUIRED_FIELDS = {
        "id",
        "url",
        "title",
        "content",
        "metadata",
    }

    def __init__(self, data_dir: Path | None = None):
        self.data_dir = data_dir or settings.DATA_DIRECTORY

    def load(self) -> Iterator[dict]:
        """
        Yield one validated document at a time.
        """

        if not self.data_dir.exists():
            raise FileNotFoundError(
                f"{self.data_dir} does not exist."
            )

        files = sorted(self.data_dir.glob("page_*.json"))

        print(f"Found {len(files)} knowledge files.")

        for file in files:

            try:

                with open(file, "r", encoding="utf-8") as f:
                    document = json.load(f)

                missing = self.REQUIRED_FIELDS - document.keys()

                if missing:
                    print(
                        f"Skipping {file.name}: Missing {missing}"
                    )
                    continue

                yield document

            except Exception as e:

                print(
                    f"Failed to load {file.name}: {e}"
                )

    def count(self) -> int:
        """
        Count available JSON files.
        """
        return len(
            list(self.data_dir.glob("page_*.json"))
        )