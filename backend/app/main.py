from contextlib import asynccontextmanager

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.api.chat import router as chat_router
from app.services.chat_service import chat_service


@asynccontextmanager
async def lifespan(app: FastAPI):
    """
    Startup and shutdown events.
    Pre-warm the Ollama model so the first request is fast.
    """
    await chat_service.pipeline.warmup()
    yield


app = FastAPI(
    title="NNRG AI Backend",
    description="Backend API for the NNRG AI Assistant",
    version="1.0.0",
    lifespan=lifespan,
)

# Update this when deploying
ALLOWED_ORIGINS = [
    "http://localhost:3000",
    "http://127.0.0.1:3000",

    "http://localhost:3001",
    "http://127.0.0.1:3001",

    "http://localhost:3002",
    "http://127.0.0.1:3002",
]

app.add_middleware(
    CORSMiddleware,
    allow_origins=ALLOWED_ORIGINS,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(chat_router, prefix="/api")


@app.get("/health", tags=["Health"])
async def health_check():
    return {
        "status": "healthy",
        "service": "NNRG AI Backend",
        "version": "1.0.0",
    }