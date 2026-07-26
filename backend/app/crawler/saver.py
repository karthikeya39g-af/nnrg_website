from pathlib import Path

OUTPUT_DIR = Path("app/data/websites")

OUTPUT_DIR.mkdir(parents=True, exist_ok=True)

def save_text(filename: str, text: str):

    path = OUTPUT_DIR / filename

    with open(path, "w", encoding="utf-8") as f:
        f.write(text)