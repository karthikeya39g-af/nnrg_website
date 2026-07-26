import os
from pathlib import Path

from dotenv import load_dotenv
from pydantic import BaseModel

BASE_DIR = Path(__file__).resolve().parent.parent.parent

load_dotenv(BASE_DIR / ".env")


class Settings(BaseModel):
    PROJECT_NAME: str = "NNRG AI Assistant"

    API_HOST: str = os.getenv("API_HOST", "0.0.0.0")
    API_PORT: int = int(os.getenv("API_PORT", "8008"))

    OLLAMA_BASE_URL: str = os.getenv(
        "OLLAMA_BASE_URL",
        "http://127.0.0.1:11434",
    )

    OLLAMA_MODEL: str = os.getenv(
        "OLLAMA_MODEL",
        "qwen2.5:3b",
    )

    EMBEDDING_MODEL: str = os.getenv(
        "EMBEDDING_MODEL",
        "BAAI/bge-small-en-v1.5",
    )

    COLLECTION_NAME: str = os.getenv(
        "COLLECTION_NAME",
        "nnrg_knowledge_base",
    )

    DATA_DIRECTORY: Path = BASE_DIR / "app" / "data" / "knowledge"

    CHROMA_DIRECTORY: Path = BASE_DIR / "app" / "data" / "chroma_db"

    MAX_HISTORY: int = int(
        os.getenv("MAX_HISTORY", "10")
    )

    TOP_K_DOCUMENTS: int = int(
        os.getenv("TOP_K_DOCUMENTS", "5")
    )

    WEBSITE_URL: str = os.getenv(
        "WEBSITE_URL",
        "https://nnrg.edu.in",
    )


settings = Settings()