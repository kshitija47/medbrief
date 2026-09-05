import re

def detect_abnormal_values(text: str):
    alerts = []
    rules = [("Hemoglobin", r"(?:Hb|Hemoglobin)\\D*(\\d+\\.?\\d*)", 12.0, 17.0), ("TSH", r"TSH\\D*(\\d+\\.?\\d*)", 0.4, 4.0), ("Glucose", r"(?:Glucose|Sugar)\\D*(\\d+\\.?\\d*)", 70.0, 140.0)]
    for name, pattern, low, high in rules:
        match = re.search(pattern, text, re.IGNORECASE)
        if match:
            value = float(match.group(1))
            if value < low:
                alerts.append(f"{name} low: {value}")
            elif value > high:
                alerts.append(f"{name} high: {value}")
            else:
                alerts.append(f"{name} normal: {value}")
    return alerts

def extract_tables(text: str):
    rows = []
    for line in text.splitlines():
        cols = re.split(r"\\s{2,}|\\t|\\|", line.strip())
        cols = [c.strip() for c in cols if c.strip()]
        if len(cols) >= 2:
            rows.append(cols)
    return rows[:25]