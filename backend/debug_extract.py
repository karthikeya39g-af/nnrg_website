from bs4 import BeautifulSoup
from app.extractor.content import _find_main_content, _extract_headings

with open("debug.html", encoding="utf-8") as f:
    html = f.read()

soup = BeautifulSoup(html, "lxml")

print("Before removing tags")
print("H1:", len(soup.find_all("h1")))
print("A:", len(soup.find_all("a")))

# Remove tags exactly like extract_content()
REMOVE_TAGS = [
    "script",
    "style",
    "noscript",
    "header",
    "footer",
    "nav",
    "aside",
    "form",
    "iframe",
    "svg",
    "canvas",
    "button",
]

for tag in REMOVE_TAGS:
    for node in soup.find_all(tag):
        node.decompose()

print("\nAfter removing tags")
print("H1:", len(soup.find_all("h1")))
print("A:", len(soup.find_all("a")))

main = _find_main_content(soup)

print("\nMain node:", main.name if main else None)
print("Main text length:", len(main.get_text(" ", strip=True)) if main else 0)

headings = _extract_headings(soup)
print("Extracted headings:", len(headings))