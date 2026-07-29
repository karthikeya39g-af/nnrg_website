from contextlib import asynccontextmanager

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.api.chat import router as chat_router
from app.api.contact import router as contact_router
from app.api.apply import router as apply_router
from app.api.tour import router as tour_router
from app.services.chat_service import chat_service
from app.database.database import init_db


@asynccontextmanager
async def lifespan(app: FastAPI):
    """
    Startup and shutdown events.
    Pre-warm the Ollama model so the first request is fast.
    Initialize SQLite database.
    """
    init_db()
    await chat_service.pipeline.warmup()
    yield


app = FastAPI(
    title="NNRG AI Backend",
    description="Backend API for the NNRG AI Assistant and Forms",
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
    "https://nnrg-campus-navigator.vercel.app",
    "https://nnrg-campus-navigator-git-main-karthikeyas-projects-fdd285a8.vercel.app",
    "*"  # Allowing all for easy testing right now, tighten in prod!
]

app.add_middleware(
    CORSMiddleware,
    allow_origins=ALLOWED_ORIGINS,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(chat_router, prefix="/api")
app.include_router(contact_router, prefix="/api")
app.include_router(apply_router, prefix="/api")
app.include_router(tour_router, prefix="/api")


@app.get("/health", tags=["Health"])
async def health_check():
    return {
        "status": "healthy",
        "service": "NNRG Backend",
        "version": "1.0.0",
    }