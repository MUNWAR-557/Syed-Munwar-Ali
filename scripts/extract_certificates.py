"""
Extract the 21 curated certificate pages from 'All Certificates.pdf'
into public/certificates/<category>/<filename>.jpg.

Usage:
  pip install pymupdf pillow
  python scripts/extract_certificates.py "All Certificates.pdf"
"""

import sys
from pathlib import Path

try:
    import fitz  # PyMuPDF
except ImportError:
    print("PyMuPDF is required. Install with: pip install pymupdf")
    sys.exit(1)

CERTIFICATE_PAGES = [
    (33, "internships/cybersecurity-virtual-internship.jpg"),
    (34, "internships/intelligent-automation-internship.jpg"),
    (35, "internships/cloud-virtual-internship.jpg"),
    (36, "internships/ai-ml-virtual-internship.jpg"),
    (37, "internships/process-mining-internship.jpg"),
    (38, "technical/aws-cloud-foundations.jpg"),
    (39, "technical/codechef-python.jpg"),
    (41, "technical/infosys-angular.jpg"),
    (46, "technical/nptel-industry-4-0.jpg"),
    (47, "technical/nptel-social-networks.jpg"),
    (31, "ai-experience/optimization-machine-downtime.jpg"),
    (32, "ai-experience/forage-ai-experience.jpg"),
    (30, "workshops/data-science-python-workshop.jpg"),
    (64, "workshops/prompt-engineering-workshop.jpg"),
    (65, "workshops/aws-devops-hackathon.jpg"),
    (70, "workshops/technozore-hackathon.jpg"),
    (66, "awards/your-fest-poster-first-prize.jpg"),
    (67, "awards/nss-special-camp.jpg"),
    (68, "awards/smart-aec.jpg"),
    (69, "awards/red-cross-cycle-rally.jpg"),
    (63, "awards/your-fest-technical-crossword.jpg"),
]


def main():
    pdf_path = Path(sys.argv[1] if len(sys.argv) > 1 else "All Certificates.pdf")
    if not pdf_path.exists():
        print(f"PDF not found: {pdf_path.resolve()}")
        sys.exit(1)

    output_root = Path("public/certificates")
    doc = fitz.open(pdf_path)

    for page_num, rel_output in CERTIFICATE_PAGES:
        if page_num < 1 or page_num > len(doc):
            print(f"Skipping out-of-range page {page_num} -> {rel_output}")
            continue
        page = doc.load_page(page_num - 1)
        pix = page.get_pixmap(dpi=200)
        dest = output_root / rel_output
        dest.parent.mkdir(parents=True, exist_ok=True)
        pix.save(str(dest), jpg_quality=88)
        print(f"Saved page {page_num} -> {dest}")

    print("Done extracting 21 certificate images.")


if __name__ == "__main__":
    main()
