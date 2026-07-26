import requests

def fetch_page(url: str):
    response = requests.get(
        url,
        timeout=20,
        headers={
            "User-Agent": "MyRAGBot/1.0"
        }
    )

    response.raise_for_status()

    return response.text