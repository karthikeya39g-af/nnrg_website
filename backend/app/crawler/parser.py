import trafilatura

def extract_text(html: str):

    text = trafilatura.extract(html)

    return text