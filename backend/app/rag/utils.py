from urllib.parse import urlparse, urlunparse

def normalize_url(url: str) -> str:
    """
    Normalizes a URL by removing fragments and standardizing the scheme/netloc.
    """
    parsed = urlparse(url)
    # Remove fragment and standardise trailing slash (by removing it if it's there)
    # This helps avoid considering `page.html` and `page.html#section` as distinct
    path = parsed.path
    if path.endswith('/') and len(path) > 1:
        path = path[:-1]
    
    return urlunparse((parsed.scheme, parsed.netloc, path, parsed.params, parsed.query, ''))

def is_valid_url(url: str, base_domain: str) -> bool:
    """
    Checks if a URL is valid and belongs to the specified base domain.
    """
    parsed = urlparse(url)
    return bool(parsed.netloc) and parsed.netloc == base_domain

def get_filename_from_url(url: str) -> str:
    """
    Extracts a readable filename from a URL path.
    """
    parsed = urlparse(url)
    path = parsed.path.strip("/")
    if not path:
        return "index"
    
    # If the path ends with something like .php or .html, strip it
    for ext in [".php", ".html", ".htm", ".aspx", ".jsp"]:
        if path.endswith(ext):
            path = path[:-len(ext)]
            
    filename = path.replace("/", "_")
    return filename
