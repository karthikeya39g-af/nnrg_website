from app.rag.loader import KnowledgeLoader
from app.rag.chunker import TextChunker

loader = KnowledgeLoader()
chunker = TextChunker()

for document in loader.load():

    print("=" * 60)
    print(document["title"])
    print("Characters:", len(document["content"]))
    print("Words:", len(document["content"].split()))

    chunks = chunker.chunk_document(document)

    print("Chunks:", len(chunks))

    break