from app.extractor.content import extract_content

with open("debug.html", "r", encoding="utf-8") as f:
    html = f.read()

page = extract_content(html, "https://nnrg.edu.in")

print("TITLE:", page["title"])
print("HEADINGS:", len(page["headings"]))
print("CONTENT LENGTH:", len(page["content"]))
print("LINKS:", len(page["links"]))

print("\nFIRST 500 CHARACTERS:\n")
print(page["content"][:500])
