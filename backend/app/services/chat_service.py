from app.ai.intent import IntentDetector
from app.ai.memory import conversation_memory
from app.rag.pipeline import RAGPipeline
from app.schemas.chat import ChatRequest, ChatResponse


class ChatService:
    def __init__(self):
        self.pipeline = RAGPipeline()

    async def generate_response(
        self,
        request: ChatRequest,
    ) -> ChatResponse:

        # Latest user message
        question = request.messages[-1].content

        # Session memory
        session_id = request.session_id
        history = conversation_memory.get(session_id)

        # Handle simple intents without RAG
        intent, response = IntentDetector.detect(question)

        if intent != "rag":
            conversation_memory.add(session_id, "user", question)
            conversation_memory.add(session_id, "assistant", response)

            return ChatResponse(
                response=response,
            )

        # Generate RAG response
        answer = await self.pipeline.generate(
            question=question,
            history=history,
        )

        # Save conversation
        conversation_memory.add(session_id, "user", question)
        conversation_memory.add(session_id, "assistant", answer)

        return ChatResponse(
            response=answer,
        )

    async def stream_response(
        self,
        request: ChatRequest,
    ):
        # Latest user message
        question = request.messages[-1].content

        # Session memory
        session_id = request.session_id
        history = conversation_memory.get(session_id)

        # Handle simple intents
        intent, response = IntentDetector.detect(question)

        if intent != "rag":
            conversation_memory.add(session_id, "user", question)
            conversation_memory.add(session_id, "assistant", response)

            yield response
            return

        # Stream RAG response
        chunks: list[str] = []

        async for token in self.pipeline.stream_generate(
            question=question,
            history=history,
        ):
            chunks.append(token)
            yield token

        answer = "".join(chunks)

        # Save conversation
        conversation_memory.add(session_id, "user", question)
        conversation_memory.add(session_id, "assistant", answer)


chat_service = ChatService()