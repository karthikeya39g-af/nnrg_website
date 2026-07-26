import asyncio
from ollama import AsyncClient

async def main():
    client = AsyncClient(host="http://127.0.0.1:11434")

    response = await client.chat(
        model="qwen2.5:3b",
        messages=[
            {
                "role": "user",
                "content": "Hello"
            }
        ],
    )

    print(response)

asyncio.run(main())
