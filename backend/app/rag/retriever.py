from app.rag.embedder import EmbeddingService
from app.rag.vector_store import VectorStore


class Retriever:
    def __init__(self) -> None:
        self.embedder = EmbeddingService()
        self.vector_store = VectorStore()

    def retrieve(
        self,
        query: str,
        top_k: int | None = None,
    ) -> list[dict]:
        """
        Retrieve the most relevant document chunks for a query.
        """

        query_embedding = self.embedder.embed(query)

        results = self.vector_store.search(
            embedding=query_embedding,
            top_k=top_k,
        )

        # Remove duplicate documents
        seen = set()
        unique_results = []

        for doc in results:
            metadata = doc.get("metadata", {})

            # Prefer title for deduplication
            key = metadata.get("title", "").strip().lower()

            # Fallback to URL if title is missing
            if not key:
                key = metadata.get("url", "").strip().lower()

            if key in seen:
                continue

            seen.add(key)
            unique_results.append(doc)

        return unique_results