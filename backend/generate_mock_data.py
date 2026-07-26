import os
from docx import Document
from reportlab.pdfgen import canvas
from pathlib import Path

data_dir = Path("data")
data_dir.mkdir(exist_ok=True)

# Generate DOCX
doc = Document()
doc.add_heading("NNRG Hostel Facilities", 0)
doc.add_paragraph("The NNRG campus offers excellent hostel facilities for both boys and girls. The hostels are equipped with 24/7 security, Wi-Fi, and nutritious food in the mess. Accommodation includes single, double, and triple occupancy rooms.")
doc.save(data_dir / "hostel.docx")

# Generate PDFs
def create_pdf(path, title, content):
    c = canvas.Canvas(str(path))
    c.drawString(100, 800, title)
    c.drawString(100, 780, content)
    c.save()

create_pdf(data_dir / "brochure.pdf", "NNRG Brochure", "Welcome to Nalla Narasimha Reddy Group of Institutions. We offer top-tier engineering and management programs.")
create_pdf(data_dir / "curriculum.pdf", "NNRG Curriculum", "Our curriculum is designed to meet industry standards. We offer courses in Computer Science, Data Science, AI, and Machine Learning.")
create_pdf(data_dir / "placements.pdf", "NNRG Placements", "NNRG has a 95% placement rate. Top recruiters include TCS, Infosys, Wipro, and Amazon with an average package of 6 LPA.")

# Generate HTML
html_content = """
<!DOCTYPE html>
<html>
<head><title>NNRG Website</title></head>
<body>
<h1>NNRG Campus Navigator</h1>
<p>Nalla Narasimha Reddy Group of Institutions is a premier institute for technical education. We focus on holistic development and innovation.</p>
</body>
</html>
"""
with open(data_dir / "website.html", "w") as f:
    f.write(html_content)

print("Mock data generated successfully!")
