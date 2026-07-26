import asyncio
import logging
from collections import deque
from pathlib import Path
from urllib.parse import urlparse, urljoin
import yaml

from app.core.config import settings
from app.rag.utils import normalize_url, is_valid_url, get_filename_from_url
from app.rag.downloader import AsyncDownloader
from app.rag.extractor import clean_html, extract_metadata, html_to_markdown, extract_pdf_links

# Configure logging
logging.basicConfig(level=logging.INFO)
logger = logging.getLogger(__name__)

class KnowledgeCrawler:
    """
    Orchestrates the crawling, extraction, and downloading of website knowledge.
    """
    def __init__(self, start_url: str):
        self.start_url = start_url
        self.base_domain = urlparse(start_url).netloc
        self.output_dir_md = settings.DATA_DIRECTORY / "website"
        self.output_dir_pdf = settings.DATA_DIRECTORY / "pdfs"
        
        self.output_dir_md.mkdir(parents=True, exist_ok=True)
        self.output_dir_pdf.mkdir(parents=True, exist_ok=True)
        
        self.downloader = AsyncDownloader()

    def _format_frontmatter(self, metadata: dict) -> str:
        """
        Formats metadata as YAML frontmatter.
        """
        yaml_str = yaml.dump(metadata, sort_keys=False, default_flow_style=False)
        return f"---\n{yaml_str}---\n\n"

    async def crawl(self, max_pages: int = 100) -> int:
        """
        Starts the BFS crawling process.
        """
        visited: set[str] = set()
        queue: deque[str] = deque([self.start_url])

        while queue and len(visited) < max_pages:
            url = normalize_url(queue.popleft())

            if url in visited:
                continue

            visited.add(url)
            logger.info(f"Crawling ({len(visited)}/{max_pages}): {url}")

            response = await self.downloader.fetch(url)
            if not response:
                continue
            
            # Check content type, skip non-HTML if it's not a PDF (PDFs are handled via extract_pdf_links)
            content_type = response.headers.get("Content-Type", "")
            if "text/html" not in content_type:
                logger.debug(f"Skipping non-HTML content: {url}")
                continue

            html_content = response.text
            
            # 1. Extraction
            soup = clean_html(html_content)
            metadata = extract_metadata(soup, url)
            markdown_content = html_to_markdown(soup)
            
            # 2. Save Markdown
            filename = get_filename_from_url(url)
            page_type = metadata.get("page_type", "website")
            output_dir = settings.DATA_DIRECTORY / page_type
            output_dir.mkdir(parents=True, exist_ok=True)
            
            md_path = output_dir / f"{filename}.md"
            
            frontmatter = self._format_frontmatter(metadata)
            final_content = frontmatter + markdown_content
            
            md_path.write_text(final_content, encoding="utf-8")
            logger.info(f"Saved markdown: {md_path}")

            # 3. Handle PDFs
            pdf_links = extract_pdf_links(soup, url)
            for pdf_url in pdf_links:
                pdf_filename = Path(urlparse(pdf_url).path).name
                if pdf_filename:
                    pdf_path = self.output_dir_pdf / pdf_filename
                    success = await self.downloader.download_file(pdf_url, pdf_path)
                    if success:
                        logger.info(f"Saved PDF: {pdf_path}")

            # 4. Discover new links
            for a_tag in soup.find_all("a", href=True):
                href = a_tag["href"]
                next_url = normalize_url(urljoin(url, href))
                
                # Only enqueue if it's internal and not visited and not a PDF
                if is_valid_url(next_url, self.base_domain):
                    if not next_url.lower().endswith(".pdf") and next_url not in visited:
                        queue.append(next_url)

        return len(visited)

if __name__ == "__main__":
    start_url = "https://nnrg.edu.in/data-science.php"
    crawler = KnowledgeCrawler(start_url)
    
    pages = asyncio.run(crawler.crawl(max_pages=20))
    logger.info(f"Crawl completed. Processed {pages} pages.")