#!/usr/bin/env python3
"""Generate NNRG menu tree with page descriptions from crawled data."""
import json, os, glob

knowledge_dir = '/home/karthikeya/Downloads/nnrg-campus-navigator/backend/app/data/knowledge'
output_file = '/home/karthikeya/Desktop/nnrg_menu_tree.md'

# Load all knowledge JSONs
knowledge = {}
for f in sorted(glob.glob(os.path.join(knowledge_dir, 'page_*.json'))):
    with open(f, 'r') as fh:
        data = json.load(fh)
    url = data.get('url', '').rstrip('/')
    if url and url not in knowledge:
        content = data.get('content', '')
        lines = [l.strip() for l in content.split('\n') if len(l.strip()) > 20]
        desc = lines[0][:200] if lines else ''
        knowledge[url] = {
            'title': data.get('title', ''),
            'desc': desc,
            'headings': [h['text'] for h in data.get('headings', [])],
            'word_count': data.get('metadata', {}).get('word_count', 0),
        }

def get_desc(url):
    url = url.rstrip('/')
    info = knowledge.get(url)
    if not info:
        # try alternate URL forms
        for k in knowledge:
            if k.split('/')[-1] == url.split('/')[-1]:
                info = knowledge[k]
                break
    if info and info['desc']:
        d = info['desc']
        return d[:150] + "..." if len(d) > 150 else d
    elif info:
        return "(Page exists - no text description)"
    return None

def page_entry(name, url, indent):
    """Format a single page entry."""
    pad = "    " * indent
    is_pdf = '.pdf' in url.lower() or '/PDF/' in url
    is_ext = 'hostinger' in url or 'beessoftware' in url or 'aicte-india' in url
    icon = "📎" if is_pdf else ("🌐" if is_ext else "📄")
    
    lines = [f"{pad}{icon} **{name}**"]
    lines.append(f"{pad}   🔗 {url}")
    
    if not is_pdf and not is_ext:
        desc = get_desc(url)
        if desc:
            lines.append(f"{pad}   > {desc}")
        else:
            lines.append(f"{pad}   > ⚠️ _Not in crawled data_")
    
    return "\n".join(lines) + "\n\n"

def folder_entry(name, indent):
    pad = "    " * indent
    return f"{pad}📁 **{name}**\n\n"

with open(output_file, 'w') as o:
    o.write("# 🏛️ NNRG Website — Complete Menu Bar Tree\n\n")
    o.write("> Organized exactly as the **nnrg.edu.in navigation bar**  \n")
    o.write("> Each page shows: **Name** → **URL** → **Description** (from crawled data)  \n")
    o.write("> Pages marked ⚠️ were not crawled by the bot.\n\n")
    o.write("---\n\n")

    # ═══════════════════════════════════════════════
    o.write("## 🏠 1. HOME\n\n")
    o.write(page_entry("NNRG Homepage", "https://nnrg.edu.in", 0))

    # ═══════════════════════════════════════════════
    o.write("## 📋 2. ABOUT US\n\n")
    o.write(page_entry("About NNRG", "https://nnrg.edu.in/about-us.php", 0))
    o.write(page_entry("Vision, Mission, Core Values & HALLMARKS", "https://nnrg.edu.in/vision-and-mission.php", 0))
    o.write(folder_entry("Administration", 0))
    o.write(page_entry("Chairman's Desk", "https://nnrg.edu.in/chairman-desk.php", 1))
    o.write(page_entry("Director's Desk", "https://nnrg.edu.in/director-desk.php", 1))
    o.write(page_entry("Dean's Desk", "https://nnrg.edu.in/deans-desk.php", 1))
    o.write(folder_entry("Approvals / Affiliations", 0))
    o.write(page_entry("UGC", "https://nnrg.edu.in/approvals-ugc.php", 1))
    o.write(page_entry("AICTE", "https://nnrg.edu.in/approvals-aicte.php", 1))
    o.write(page_entry("PCI", "https://nnrg.edu.in/approvals-pci.php", 1))
    o.write(page_entry("JNTUH", "https://nnrg.edu.in/affiliations-jntuh.php", 1))
    o.write(page_entry("Mandatory Disclosure", "https://nnrg.edu.in/PDF/Mandatory_Disclosure_NNRG_UP.pdf", 0))
    o.write(page_entry("Governing Body", "https://nnrg.edu.in/PDF/GOVERNING-BODY-COMMITTEE-NNRG-2025-26.pdf", 0))
    o.write(page_entry("Organizational Chart", "https://nnrg.edu.in/images/organization-chart.png", 0))

    # ═══════════════════════════════════════════════
    o.write("## 📚 3. ACADEMICS\n\n")
    o.write(page_entry("Courses Offered", "https://nnrg.edu.in/courses-offered.php", 0))
    o.write(page_entry("Admission Process", "https://nnrg.edu.in/admission-process.php", 0))
    o.write(page_entry("Fee Structure", "https://nnrg.edu.in/admission-fee-structure.php", 0))
    o.write(page_entry("Academic Calendars", "https://nnrg.edu.in/academic-calendars.php", 0))
    o.write(folder_entry("Examination Cell", 0))
    o.write(page_entry("About Examination Cell", "https://nnrg.edu.in/exam-cell.php", 1))
    o.write(page_entry("Time Tables", "https://nnrg.edu.in/exam-time-tables.php", 1))
    o.write(page_entry("Results", "https://nnrg.edu.in/exam-results.php", 1))
    o.write(page_entry("Terms and Conditions", "https://nnrg.edu.in/terms-and-conditions.php", 1))
    o.write(page_entry("Downloads", "https://nnrg.edu.in/exam-downloads.php", 1))
    o.write(page_entry("Academic Regulations", "https://nnrg.edu.in/rules-and-regulations.php", 0))
    o.write(page_entry("Committees", "https://nnrg.edu.in/committees.php", 0))

    # ═══════════════════════════════════════════════
    o.write("## 🎓 4. PROGRAMS\n\n")
    o.write(folder_entry("School of Engineering", 0))
    for n, u in [("CSE", "https://nnrg.edu.in/computer-science-and-engineering.php"),
                 ("CSE (AI&ML)", "https://nnrg.edu.in/artificial-intelligence-and-machine-learning.php"),
                 ("CSE (Data Science)", "https://nnrg.edu.in/data-science.php"),
                 ("ECE", "https://nnrg.edu.in/electronics-and-communication-engineering.php"),
                 ("Mechanical", "https://nnrg.edu.in/mechanical-engineering.php"),
                 ("Civil", "https://nnrg.edu.in/civil-engineering.php"),
                 ("EEE", "https://nnrg.edu.in/electrical-and-electronics-engineering.php"),
                 ("IT", "https://nnrg.edu.in/information-technology.php"),
                 ("H&S", "https://nnrg.edu.in/humanities-and-sciences.php")]:
        o.write(page_entry(n, u, 1))
    o.write(page_entry("School of Pharmacy", "https://nnrg.edu.in/school-of-pharmacy.php", 0))
    o.write(page_entry("School of Management Sciences", "https://nnrg.edu.in/school-of-management-sciences.php", 0))

    o.write("### 🖥️ CSE Department Sub-Pages\n\n")
    for n, u in [("Vision & Mission", "https://nnrg.edu.in/cse-vision-mission.php"),
                 ("PO & PSO", "https://nnrg.edu.in/cse_po_pso.php"),
                 ("Board of Studies", "https://nnrg.edu.in/csebos.php"),
                 ("Syllabus", "https://nnrg.edu.in/csesyllabus.php"),
                 ("HOD Profile", "https://nnrg.edu.in/cseheadprofile.php"),
                 ("Faculty", "https://nnrg.edu.in/csestaff.php"),
                 ("Labs", "https://nnrg.edu.in/cselabs.php"),
                 ("Events", "https://nnrg.edu.in/cseevents.php"),
                 ("Faculty Achievements", "https://nnrg.edu.in/csefacultyachievement.php"),
                 ("Student Achievements", "https://nnrg.edu.in/csestudentachievements.php"),
                 ("Feedback", "https://nnrg.edu.in/csefd.php"),
                 ("Conference CETCSE2K20", "https://nnrg.edu.in/cetcse2k20.php")]:
        o.write(page_entry(n, u, 1))

    o.write("### 🤖 CSE (AI&ML) Department Sub-Pages\n\n")
    for n, u in [("Events", "https://nnrg.edu.in/aimlevents.php"),
                 ("Faculty Achievements", "https://nnrg.edu.in/aimlfacultyachievement.php"),
                 ("Student Achievements", "https://nnrg.edu.in/aimlstudentachievements.php")]:
        o.write(page_entry(n, u, 1))

    o.write("### 📊 CSE (Data Science) Department Sub-Pages\n\n")
    for n, u in [("Events", "https://nnrg.edu.in/dsevents.php"),
                 ("Faculty Achievements", "https://nnrg.edu.in/dsfacultyachievement.php"),
                 ("Student Achievements", "https://nnrg.edu.in/dsstudentachievements.php")]:
        o.write(page_entry(n, u, 1))

    o.write("### 💊 School of Pharmacy Sub-Pages\n\n")
    for n, u in [("About SOP", "https://nnrg.edu.in/sopaboutus.php"),
                 ("Events", "https://nnrg.edu.in/sopevents.php"),
                 ("Faculty Achievements", "https://nnrg.edu.in/sopfacultyachievement.php"),
                 ("Student Achievements", "https://nnrg.edu.in/sopstudentachievements.php")]:
        o.write(page_entry(n, u, 1))

    # ═══════════════════════════════════════════════
    o.write("## 🏗️ 5. FACILITIES\n\n")
    o.write(folder_entry("Campus Facilities", 0))
    for n, u in [("Central Library", "https://nnrg.edu.in/central-library.php"),
                 ("Digital Library", "https://nnrg.edu.in/digital-library.php"),
                 ("Seminar Hall", "https://nnrg.edu.in/seminar-hall.php"),
                 ("Internet Facility", "https://nnrg.edu.in/internet-facility.php"),
                 ("Sports & Games", "https://nnrg.edu.in/sports-and-games.php"),
                 ("Girls Hostel", "https://nnrg.edu.in/girls-hostel.php")]:
        o.write(page_entry(n, u, 1))
    o.write(folder_entry("Student Facilities", 0))
    for n, u in [("Anti-Ragging Cell", "https://nnrg.edu.in/anti-ragging-cell.php"),
                 ("Transportation", "https://nnrg.edu.in/transportation.php"),
                 ("Cafeteria", "https://nnrg.edu.in/cafeteria.php"),
                 ("NCC", "https://nnrg.edu.in/national-cadet-crops.php"),
                 ("NSS", "https://nnrg.edu.in/national-service-scheme.php"),
                 ("Clubs", "https://nnrg.edu.in/clubs.php"),
                 ("Elite Gathering (Public Speaking)", "https://nnrg.edu.in/public-speaking-club.php")]:
        o.write(page_entry(n, u, 1))
    for n, u in [("Alumni", "https://nnrg.edu.in/alumni.php"),
                 ("Women Cell", "https://nnrg.edu.in/women-cell.php"),
                 ("Grievance & Redressal Cell", "https://nnrg.edu.in/Grievance_and_Readdressalcell.php"),
                 ("E-Content Facility", "https://nnrg.edu.in/e-ContentFacility.php"),
                 ("NPTEL Local Chapter", "https://nptel.ac.in/LocalChapter/statistics/421/")]:
        o.write(page_entry(n, u, 0))

    # ═══════════════════════════════════════════════
    o.write("## 💼 6. PLACEMENTS\n\n")
    for n, u in [("Placement Cell", "https://nnrg.edu.in/placement-cell.php"),
                 ("Training & Placement Team", "https://nnrg.edu.in/training-and-placement.php"),
                 ("Placement Records", "https://nnrg.edu.in/placement-records.php"),
                 ("Placement Brochure", "https://nnrg.edu.in/placementbroc.php"),
                 ("Internships", "https://nnrg.edu.in/iiicinternships.php"),
                 ("Task", "https://nnrg.edu.in/task.php")]:
        o.write(page_entry(n, u, 0))

    # ═══════════════════════════════════════════════
    o.write("## 🏅 7. IQAC\n\n")
    for n, u in [("About IQAC", "https://nnrg.edu.in/iqac.php"),
                 ("IQAC Vision & Mission", "https://nnrg.edu.in/iqac-vision-and-mission.php"),
                 ("Initiations", "https://nnrg.edu.in/iqac-initiations.php"),
                 ("AQAR Data", "https://nnrg.edu.in/iqac-aqar.php")]:
        o.write(page_entry(n, u, 0))

    # ═══════════════════════════════════════════════
    o.write("## 🔬 8. R&I (Research & Innovation)\n\n")
    o.write(folder_entry("R&D Cell", 0))
    o.write(folder_entry("IIC (Innovation Council)", 0))
    for n, u in [("About IIIC", "https://nnrg.edu.in/iiicabout.php"),
                 ("IIC Events", "https://nnrg.edu.in/iicevents.php"),
                 ("IIC Achievements", "https://nnrg.edu.in/iic-achievement.php")]:
        o.write(page_entry(n, u, 1))
    o.write(folder_entry("IIIC (Industry Institute Interaction Cell)", 0))
    for n, u in [("IIIC Placements", "https://nnrg.edu.in/iiicplacements.php"),
                 ("IIIC Events", "https://nnrg.edu.in/iiicevents.php"),
                 ("IIIC Internships", "https://nnrg.edu.in/iiicinternships.php"),
                 ("MoUs", "https://nnrg.edu.in/mous.php")]:
        o.write(page_entry(n, u, 1))
    o.write(page_entry("Latest Events", "https://nnrg.edu.in/latestevents.php", 0))

    # ═══════════════════════════════════════════════
    o.write("## 📝 9. FEEDBACK\n\n")
    o.write(folder_entry("Syllabus & Curriculum Feedback", 0))
    for role in ["Alumni", "Employer", "Parent", "Teacher", "Student"]:
        o.write(page_entry(f"{role} Feedback", f"https://nnrg.edu.in/feedback\\{role.lower()}.php", 1))
    o.write(folder_entry("Online Classes Feedback", 0))
    for role in ["Student", "Alumni", "Employer", "Parent"]:
        url = f"https://nnrg.edu.in/feedback\\{role.lower()}-online-classes.php" if role != "Parent" else "https://nnrg.edu.in/feedback\\online-class-parent.php"
        o.write(page_entry(f"{role} (Online)", url, 1))

    # ═══════════════════════════════════════════════
    o.write("## 📊 10. NIRF\n\n")
    o.write("NIRF reports (PDF) for years **2021–2026** across:\n")
    o.write("- Overall, Engineering, Pharmacy, MBA\n\n")

    # ═══════════════════════════════════════════════
    o.write("## 🖼️ 11. GALLERY\n\n")
    o.write(page_entry("Events Gallery", "https://nnrg.edu.in/events-gallery.php", 0))
    o.write(page_entry("NNRG @ Media", "https://nnrg.edu.in/media-gallery.php", 0))

    # ═══════════════════════════════════════════════
    o.write("## 🏆 12. NBA\n\n")
    o.write("NBA Accreditation documents (PDF links)\n\n")

    # ═══════════════════════════════════════════════
    o.write("## ⭐ 13. NAAC\n\n")
    o.write("NAAC A+ Grade Certification & SSR documents\n\n")

    # ═══════════════════════════════════════════════
    o.write("## 📞 14. CONTACT\n\n")
    for n, u in [("Contact Us / Enquiry", "https://nnrg.edu.in/contact-us.php"),
                 ("Route Map", "https://nnrg.edu.in/route-map.php"),
                 ("About Hyderabad", "https://nnrg.edu.in/about-hyderabad.php"),
                 ("About Telangana", "https://nnrg.edu.in/about-telangana.php"),
                 ("FAQ's", "https://nnrg.edu.in/FAQS.php")]:
        o.write(page_entry(n, u, 0))

    # ═══════════════════════════════════════════════
    o.write("## 📧 15. WEB MAIL\n\n")
    o.write(page_entry("Webmail (Hostinger)", "https://webmail1.hostinger.in", 0))

    # ═══════════════════════════════════════════════
    o.write("## 💻 16. ERP\n\n")
    o.write(page_entry("ERP Portal (Cloudilya)", "https://nnrg.beessoftware.cloud/CloudilyaUnited", 0))

print(f"Done! Saved to {output_file}")
print(f"File size: {os.path.getsize(output_file):,} bytes")
