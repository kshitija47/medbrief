import re

def extract_patient_info(text: str):
    info = {}

    # Name
    name_match = re.search(r"Name[:\-]?\s*([A-Za-z ]{3,})", text, re.IGNORECASE)
    if name_match:
        info["name"] = name_match.group(1).strip()

    # Age
    age_match = re.search(r"Age[:\-]?\s*(\d{1,3})", text, re.IGNORECASE)
    if age_match:
        info["age"] = age_match.group(1)

    # Gender
    gender_match = re.search(r"\b(Male|Female|Other)\b", text, re.IGNORECASE)
    if gender_match:
        info["gender"] = gender_match.group(1)

    # Date
    date_match = re.search(r"(\d{2}[/-]\d{2}[/-]\d{2,4})", text)
    if date_match:
        info["date"] = date_match.group(1)

    # Doctor
    doctor_match = re.search(r"Dr\.\s*([A-Za-z ]+)", text)
    if doctor_match:
        info["doctor"] = doctor_match.group(1).strip()

    return info