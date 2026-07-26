from app.rag.loader import KnowledgeLoader

loader = KnowledgeLoader()

print("Total files:", loader.count())

for i, doc in enumerate(loader.load(), start=1):

    print("=" * 60)
    print(doc["title"])
    print(doc["url"])
    print(doc["metadata"]["category"])

    if i == 3:
        break