"""Quick benchmark to isolate Ollama latency vs app overhead."""
import urllib.request
import json
import time


def bench_ollama():
    """Call Ollama REST API directly (no Python SDK, no app)."""
    data = json.dumps({
        "model": "qwen2.5:3b",
        "messages": [{"role": "user", "content": "Hi"}],
        "options": {"num_predict": 5, "num_ctx": 512},
        "stream": False,
    }).encode()

    req = urllib.request.Request(
        "http://127.0.0.1:11434/api/chat",
        data=data,
        headers={"Content-Type": "application/json"},
    )

    start = time.time()
    resp = urllib.request.urlopen(req)
    elapsed = time.time() - start

    result = json.loads(resp.read())
    print(f"Total wall time:       {elapsed:.2f}s")
    print(f"load_duration:         {result.get('load_duration', 0)/1e9:.2f}s")
    print(f"prompt_eval_duration:  {result.get('prompt_eval_duration', 0)/1e9:.2f}s")
    print(f"eval_duration:         {result.get('eval_duration', 0)/1e9:.2f}s")
    print(f"eval_count:            {result.get('eval_count', 0)} tokens")
    print(f"Response:              {result['message']['content'][:100]}")


if __name__ == "__main__":
    print("=== Test 1: Model should be warm ===")
    bench_ollama()
    print()
    print("=== Test 2: Immediate follow-up ===")
    bench_ollama()
