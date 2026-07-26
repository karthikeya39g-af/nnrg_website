import asyncio
import logging
from pathlib import Path
from typing import Optional

import aiofiles
import httpx
from httpx import Response

logger = logging.getLogger(__name__)

class AsyncDownloader:
    """
    Handles robust asynchronous HTTP requests with retries and exponential backoff.
    """
    def __init__(self, timeout: int = 20, max_retries: int = 3, user_agent: str = "NNRG-AI-Bot/1.0"):
        self.timeout = timeout
        self.max_retries = max_retries
        self.headers = {"User-Agent": user_agent}

    async def fetch(self, url: str) -> Optional[Response]:
        """
        Fetches a URL with retry logic.
        """
        async with httpx.AsyncClient(timeout=self.timeout, follow_redirects=True, headers=self.headers) as client:
            for attempt in range(self.max_retries):
                try:
                    response = await client.get(url)
                    response.raise_for_status()
                    return response
                except httpx.HTTPStatusError as e:
                    if e.response.status_code in (429, 500, 502, 503, 504):
                        logger.warning(f"Attempt {attempt + 1} failed for {url} with status {e.response.status_code}. Retrying...")
                        await asyncio.sleep(2 ** attempt)
                    else:
                        logger.error(f"HTTP error for {url}: {e.response.status_code}")
                        return None
                except httpx.RequestError as e:
                    logger.warning(f"Attempt {attempt + 1} request error for {url}: {e}. Retrying...")
                    await asyncio.sleep(2 ** attempt)
            
            logger.error(f"Max retries reached for {url}")
            return None

    async def download_file(self, url: str, output_path: Path) -> bool:
        """
        Downloads a file (e.g., PDF) to a specified path.
        """
        if output_path.exists():
            return True  # Already downloaded
            
        response = await self.fetch(url)
        if response:
            try:
                output_path.parent.mkdir(parents=True, exist_ok=True)
                async with aiofiles.open(output_path, "wb") as f:
                    await f.write(response.content)
                return True
            except Exception as e:
                logger.error(f"Failed to save file from {url} to {output_path}: {e}")
        return False
