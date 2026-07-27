"""
app/rag/chunker.py

Heading-aware text chunker for RAG.
Falls back to paragraph chunking when headings are unavailable.
"""

from __future__ import annotations

import re
from dataclasses import dataclass
from typing import List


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

    def chunk_document(self, document: dict) -> List[TextChunk]:
        text = self._normalize(document["content"])
        headings = document.get("headings", [])

        chunks: List[TextChunk] = []

        # ==========================================================
        # Heading-aware chunking
        # ==========================================================
        if headings:
            positions = []

            for heading in headings:
                title = heading.get("text", "").strip()

                if not title:
                    continue

                idx = text.find(title)

                if idx != -1:
                    positions.append((idx, title))

            positions.sort(key=lambda x: x[0])

            if positions:
                for i, (start, title) in enumerate(positions):

                    end = (
                        positions[i + 1][0]
                        if i + 1 < len(positions)
                        else len(text)
                    )

                    section = text[start:end].strip()

                    if len(section) < self.min_chunk_size:
                        continue

                    chunk_index = 1

                    step = self.chunk_size - self.overlap

                    for offset in range(0, len(section), step):

                        part = section[offset : offset + self.chunk_size].strip()

                        if not part:
                            continue

                        chunks.append(
                            TextChunk(
                                id=f"{document['id']}_{title}_{chunk_index}",
                                document_id=document["id"],
                                url=document["url"],
                                title=f"{document['title']} - {title}",
                                content=part,
                                metadata=document.get("metadata", {}),
                                chunk_index=chunk_index,
                            )
                        )

                        chunk_index += 1

                if chunks:
                    return chunks

        # ==========================================================
        # Paragraph-based fallback
        # ==========================================================
        paragraphs = [
            p.strip()
            for p in text.split("\n\n")
            if p.strip()
        ]

        current = ""
        chunk_index = 1

        for paragraph in paragraphs:

            if len(current) + len(paragraph) <= self.chunk_size:
                current += paragraph + "\n\n"
                continue

            if current.strip():
                chunks.append(
                    TextChunk(
                        id=f"{document['id']}_{chunk_index}",
                        document_id=document["id"],
                        url=document["url"],
                        title=document["title"],
                        content=current.strip(),
                        metadata=document.get("metadata", {}),
                        chunk_index=chunk_index,
                    )
                )

                overlap_text = (
                    current[-self.overlap:]
                    if len(current) > self.overlap
                    else current
                )

                current = overlap_text + "\n\n" + paragraph + "\n\n"
                chunk_index += 1

            else:
                current = paragraph + "\n\n"

        if current.strip():
            chunks.append(
                TextChunk(
                    id=f"{document['id']}_{chunk_index}",
                    document_id=document["id"],
                    url=document["url"],
                    title=document["title"],
                    content=current.strip(),
                    metadata=document.get("metadata", {}),
                    chunk_index=chunk_index,
                )
            )

        return chunks