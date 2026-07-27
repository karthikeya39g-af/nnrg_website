from app.rag.retriever import Retriever

r = Retriever()

queries = [
    "Does the college have a canteen?",
    "Where is the library?",
    "Tell me about girls hostel",
    "What transport facilities are available?"
]

for q in queries:
    print("\n" + "=" * 60)
    print(f"Question: {q}")
    print("=" * 60)

    docs = r.retrieve(q, top_k=8)

    for i, doc in enumerate(docs, 1):
        print(f"{i}. {doc['metadata'].get('title', 'No Title')}")
        print(f"   URL: {doc['metadata'].get('url')}")
