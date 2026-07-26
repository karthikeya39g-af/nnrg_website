"""
app/rag/chunker.py

Paragraph-aware chunker with overlap.
"""

from __future__ import annotations

import re
from dataclasses import dataclass
from typing import Dict, List

@dataclass
class TextChunk:
    id: str
    document_id: str
    url: str
    title: str
    content: str
    metadata: dict
    chunk_index: int


class TextChunker:
    def __init__(
        self,
        chunk_size: int = 1200,
        overlap: int = 200,
        min_chunk_size: int = 300,
    ):
        self.chunk_size = chunk_size
        self.overlap = overlap
        self.min_chunk_size = min_chunk_size

    def _normalize(self, text: str) -> str:
        text = re.sub(r"\r\n?", "\n", text)
        text = re.sub(r"\n{3,}", "\n\n", text)
        return text.strip()

    def chunk_document(self, document: dict) -> list[TextChunk]:

        text = self._normalize(document["content"])

        # Split by blank lines first
        paragraphs = [p.strip() for p in text.split("\n\n") if p.strip()]

        chunks = []

        current = ""
        chunk_index = 1

        for paragraph in paragraphs:

            if len(current) + len(paragraph) <= self.chunk_size:
                current += paragraph + "\n\n"
                continue

            if len(current) >= self.min_chunk_size:

                chunks.append(
                    TextChunk(
                        id=f"{document['id']}_{chunk_index}",
                        document_id=document["id"],
                        url=document["url"],
                        title=document["title"],
                        content=current.strip(),
                        metadata=document["metadata"],
                        chunk_index=chunk_index,
                    )
                )

                chunk_index += 1

                overlap_text = current[-self.overlap :]
                current = overlap_text + "\n\n" + paragraph + "\n\n"

            else:
                current += paragraph + "\n\n"

        if current.strip():

            chunks.append(
                TextChunk(
                    id=f"{document['id']}_{chunk_index}",
                    document_id=document["id"],
                    url=document["url"],
                    title=document["title"],
                    content=current.strip(),
                    metadata=document["metadata"],
                    chunk_index=chunk_index,
                )
            )

        return chunks