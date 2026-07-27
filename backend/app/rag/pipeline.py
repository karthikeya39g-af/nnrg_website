import time

from ollama import AsyncClient

from app.core.config import settings
from app.rag.retriever import Retriever


class RAGPipeline:
    def __init__(self) -> None:
        self.retriever = Retriever()
        self.client = AsyncClient(
            host=settings.OLLAMA_BASE_URL,
        )

    async def warmup(self) -> None:
        """Pre-warm the Ollama model so it's loaded in RAM."""
        try:
            warmup_start = time.time()
            await self.client.chat(
                model=settings.OLLAMA_MODEL,
                messages=[{"role": "user", "content": "hi"}],
                options={"num_predict": 1, "num_ctx": 512},
                keep_alive="30m",
            )
            print(f"🔥 Model warmed up in {time.time() - warmup_start:.2f}s")
        except Exception as e:
            print(f"⚠️ Warmup failed: {e}")

    async def generate(
        self,
        question: str,
        history: list[dict] | None = None,
    ) -> str:
        history = (history or [])[-4:]

        # Retrieve relevant documents
        retrieve_start = time.time()

        documents = self.retriever.retrieve(question, top_k=3)

        print(f"📚 Retrieval: {time.time() - retrieve_start:.2f}s")

        context = "\n\n".join(
            doc["text"][:300] for doc in documents[:3]
        )

        system_prompt = f"""You are the NNRG AI Assistant. Answer using ONLY the context below.
If the answer is not in the context, say "I don't have enough information to answer that."
Be concise, accurate, and professional.

Context:
{context}"""

        messages = [
            {"role": "system", "content": system_prompt},
            *history,
            {"role": "user", "content": question},
        ]

        # Log prompt size
        total_chars = sum(len(m["content"]) for m in messages)
        print(f"📝 Prompt: {len(messages)} messages, ~{total_chars} chars, ~{total_chars // 4} tokens")

        llm_start = time.time()

        response = await self.client.chat(
            model=settings.OLLAMA_MODEL,
            messages=messages,
            options={
                "temperature": 0.2,
                "top_k": 20,
                "top_p": 0.9,
                "num_predict": 80,
                "num_ctx": 512,
            },
            keep_alive="30m",
        )

        print(f"🤖 LLM: {time.time() - llm_start:.2f}s")

        return response["message"]["content"]

    async def stream_generate(
        self,
        question: str,
        history: list[dict] | None = None,
    ):
        history = (history or [])[-4:]

        retrieve_start = time.time()

        documents = self.retriever.retrieve(question, top_k=3)

        print(f"📚 Retrieval: {time.time() - retrieve_start:.2f}s")

        context = "\n\n".join(
            doc["text"][:300] for doc in documents[:3]
        )

        system_prompt = f"""You are the NNRG AI Assistant. Answer using ONLY the context below.
If the answer is not in the context, say "I don't have enough information to answer that."
Be concise, accurate, and professional.

Context:
{context}"""

        messages = [
            {"role": "system", "content": system_prompt},
            *history,
            {"role": "user", "content": question},
        ]

        # Log prompt size
        total_chars = sum(len(m["content"]) for m in messages)
        print(f"📝 Prompt: {len(messages)} messages, ~{total_chars} chars, ~{total_chars // 4} tokens")

        chat_start = time.time()

        stream = await self.client.chat(
            model=settings.OLLAMA_MODEL,
            messages=messages,
            stream=True,
            options={
                "temperature": 0.2,
                "top_k": 20,
                "top_p": 0.9,
                "num_predict": 80,
                "num_ctx": 512,
            },
            keep_alive="30m",
        )

        print(f"🤖 Chat call: {time.time() - chat_start:.2f}s")

        first_token = None

        async for chunk in stream:
            if first_token is None:
                first_token = time.time()
                print(f"⚡ First token: {first_token - chat_start:.2f}s")

            content = chunk["message"]["content"]
            if content:
                yield content

        print(f"🏁 Total stream: {time.time() - chat_start:.2f}s")