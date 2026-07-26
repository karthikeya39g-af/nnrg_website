from chromadb import PersistentClient

from app.core.config import settings


class VectorStore:
    def __init__(self) -> None:
        self.client = PersistentClient(
            path=str(settings.CHROMA_DIRECTORY)
        )

        self.collection = self.client.get_or_create_collection(
            name=settings.COLLECTION_NAME,
            metadata={
                "description": "NNRG AI Knowledge Base",
            },
        )

    def add_documents(
        self,
        documents: list[dict],
    ) -> None:
        if not documents:
            return

        self.collection.add(
            ids=[document["id"] for document in documents],
            documents=[document["text"] for document in documents],
            embeddings=[document["embedding"] for document in documents],
            metadatas=[document.get("metadata", {}) for document in documents],
        )

    def search(
        self,
        embedding: list[float],
        top_k: int | None = None,
    ) -> list[dict]:
        results = self.collection.query(
            query_embeddings=[embedding],
            n_results=top_k or settings.TOP_K_DOCUMENTS,
        )

        ids = results.get("ids", [[]])[0]
        documents = results.get("documents", [[]])[0]
        distances = results.get("distances", [[]])[0]
        metadatas = results.get("metadatas", [[]])[0] or [{}] * len(ids)

        matches: list[dict] = []

        for document_id, text, distance, metadata in zip(
            ids,
            documents,
            distances,
            metadatas,
        ):
            matches.append(
                {
                    "id": document_id,
                    "text": text,
                    "score": distance,
                    "metadata": metadata,
                }
            )

        return matches

    def clear(self) -> None:
        try:
            self.client.delete_collection(
                settings.COLLECTION_NAME,
            )
        except Exception:
            pass

        self.collection = self.client.get_or_create_collection(
            name=settings.COLLECTION_NAME,
            metadata={
                "description": "NNRG AI Knowledge Base",
            },
        )

    def count(self) -> int:
        return self.collection.count()