from fastapi import APIRouter

from app.schemas.chat import ChatRequest, ChatResponse
from app.services.chat_service import chat_service

router = APIRouter(tags=["Chat"])


@router.post(
    "/chat",
    response_model=ChatResponse,
)
async def chat(
    request: ChatRequest,
):
    return await chat_service.generate_response(
        request
    )
@router.post(
    "/chat",
    response_model=ChatResponse,
)
async def chat(request: ChatRequest):
    print("CHAT ENDPOINT HIT")

    return await chat_service.generate_response(request)