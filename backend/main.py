from fastapi import FastAPI, UploadFile, File
from fastapi.middleware.cors import CORSMiddleware
from pymongo import MongoClient
import shutil, os
from PIL import Image
import pytesseract
from pdf2image import convert_from_path
from transformers import pipeline

import pytesseract

pytesseract.pytesseract.tesseract_cmd = r"C:\Program Files\Tesseract-OCR\tesseract.exe"
# Import utils
from utils.ocr import extract_text
from utils.summarizer import generate_summary
from utils.analyzer import detect_abnormal_values, extract_tables
from utils.patient_extractor import extract_patient_info
app = FastAPI()

# CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"],
)

# Upload folder
UPLOAD_DIR = "uploads"
os.makedirs(UPLOAD_DIR, exist_ok=True)

# MongoDB connection
client = MongoClient("mongodb://localhost:27017")
db = client["medbrief"]
collection = db["reports"]

@app.get("/")
def root():
    return {"message": "MedBrief API Running"}

# 📤 Upload + Process
@app.post("/upload")
async def upload(file: UploadFile = File(...)):
    try:
        path = os.path.join(UPLOAD_DIR, file.filename)

        with open(path, "wb") as buffer:
            shutil.copyfileobj(file.file, buffer)

        print("File saved:", path)

        # OCR
        text = extract_text(path)
        print("OCR done")

        # Summary
        summary = generate_summary(text)
        print("Summary done")

        # Analysis
        alerts = detect_abnormal_values(text)
        tables = extract_tables(text)

        # Patient info
        patient_info = extract_patient_info(text)

        return {
            "filename": file.filename,
            "summary": summary,
            "alerts": alerts,
            "patient_info": patient_info
        }

    except Exception as e:
        print("ERROR:", str(e))
        return {"error": str(e)}

# 📜 Get History
@app.get("/reports")
def get_reports():
    data = []
    for r in collection.find().sort("_id", -1):
        r["_id"] = str(r["_id"])
        data.append(r)
    return data