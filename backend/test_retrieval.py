import asyncio
from app.rag.pipeline import RAGPipeline

async def main():
    pipeline = RAGPipeline()
    question = "What courses are offered at NNRG?"
    print(f"Question: {question}\n")
    try:
        response = await pipeline.generate(question)
        print(f"Answer:\n{response}")
    except Exception as e:
        print(f"Error during generation: {e}")

if __name__ == "__main__":
    asyncio.run(main())
