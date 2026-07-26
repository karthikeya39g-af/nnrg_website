from ollama import AsyncClient
import time

from app.core.config import settings
from app.rag.retriever import Retriever


class RAGPipeline:
    def __init__(self) -> None:
        self.retriever = Retriever()
        self.client = AsyncClient(
            host=settings.OLLAMA_BASE_URL,
        )

    async def generate(
        self,
        question: str,
        history: list[dict] | None = None,
    ) -> str:
        history = history or []

        # Retrieve relevant documents
        documents = self.retriever.retrieve(question)

        # Performance optimization
        MAX_DOCS = 3
        MAX_CHARS = 500

        context = "\n\n".join(
            document["text"][:MAX_CHARS]
            for document in documents[:MAX_DOCS]
        )

        # System prompt
        system_prompt = f"""
You are the official NNRG AI Assistant.

Answer only using the information provided in the context below.

If the answer is not present in the context, reply:
"I don't have enough information to answer that question."

Keep your responses:
- Accurate
- Concise
- Professional
- Easy to understand

Context:
{context}
"""

        messages = [
            {
                "role": "system",
                "content": system_prompt,
            },
            *history,
            {
                "role": "user",
                "content": question,
            },
        ]

        # Measure response time
        start = time.time()

        response = await self.client.chat(
            model=settings.OLLAMA_MODEL,
            messages=messages,
            options={
                "temperature": 0.2,
                "top_k": 20,
                "top_p": 0.9,
                "num_predict": 150,
            },
        )

        elapsed = time.time() - start
        print(f"🚀 Ollama Response Time: {elapsed:.2f} seconds")

        return response["message"]["content"]