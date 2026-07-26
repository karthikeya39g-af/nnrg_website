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

        return results