from pathlib import Path

from app.core.config import settings
from app.rag.chunker import TextChunker
from app.rag.embedder import EmbeddingService
from app.rag.loader import KnowledgeLoader
from app.rag.vector_store import VectorStore


class KnowledgeIndexer:
    def __init__(self) -> None:
        self.loader = KnowledgeLoader()
        self.chunker = TextChunker()
        self.embedder = EmbeddingService()
        self.vector_store = VectorStore()

    def index_directory(self) -> int:
        print("Starting indexing process...")
        indexed_chunks = 0

        self.vector_store.clear()

        try:
            for document in self.loader.load():
                try:
                    chunks = self.chunker.chunk_document(document)
                    documents = self.embedder.embed_chunks(chunks)

                    self.vector_store.add_documents(documents)
                    indexed_chunks += len(documents)

                    print(f"Indexed {document.get('title', 'Unknown')} ({len(documents)} chunks)")
                except Exception as chunk_error:
                    print(f"Failed to process document {document.get('id', 'Unknown')}: {chunk_error}")
        except FileNotFoundError as e:
            print(f"Error: {e}")
        except Exception as error:
            print(f"Failed during indexing: {error}")

        return indexed_chunks


if __name__ == "__main__":
    indexer = KnowledgeIndexer()

    total = indexer.index_directory()

    print(f"\nIndexed {total} chunks successfully.")