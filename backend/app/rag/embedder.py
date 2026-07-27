from sentence_transformers import SentenceTransformer

from app.core.config import settings
from app.rag.chunker import TextChunk


# Load the model only once when the application starts
_embedding_model = SentenceTransformer(settings.EMBEDDING_MODEL)


class EmbeddingService:
    def __init__(self) -> None:
        self.model = _embedding_model
        print("⚡ Embedding model initialized")

    def embed(self, text: str) -> list[float]:
        embedding = self.model.encode(
            text,
            normalize_embeddings=True,
            convert_to_numpy=True,
        )
        return embedding.tolist()

    def embed_chunks(
        self,
        chunks: list[TextChunk],
    ) -> list[dict]:

        documents: list[dict] = []

        embeddings = self.model.encode(
            [chunk.content for chunk in chunks],
            normalize_embeddings=True,
            convert_to_numpy=True,
        )

        for chunk, embedding in zip(chunks, embeddings):
            raw_metadata = {
                "document_id": chunk.document_id,
                "url": chunk.url,
                "title": chunk.title,
                **chunk.metadata,
            }

            clean_metadata = {}

            for k, v in raw_metadata.items():
                if v is None:
                    continue
                if isinstance(v, (str, int, float, bool)):
                    clean_metadata[k] = v
                else:
                    clean_metadata[k] = str(v)

            documents.append(
                {
                    "id": str(chunk.id),
                    "text": chunk.content,
                    "embedding": embedding.tolist(),
                    "metadata": clean_metadata,
                }
            )

        return documents