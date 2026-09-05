from PIL import Image
import pytesseract
from pdf2image import convert_from_path
pytesseract.pytesseract.tesseract_cmd = r"C:\Program Files\Tesseract-OCR\tesseract.exe"

def extract_text(file_path: str) -> str:
    lower = file_path.lower()
    if lower.endswith((".png", ".jpg", ".jpeg")):
        img = Image.open(file_path)
        return pytesseract.image_to_string(img)
    elif lower.endswith(".pdf"):
        pages = convert_from_path(file_path)
        texts = []
        for page in pages:
            texts.append(pytesseract.image_to_string(page))
        return "\n".join(texts)
    return ""