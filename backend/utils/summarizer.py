from transformers import pipeline

summarizer = pipeline("summarization", model="facebook/bart-large-cnn")


def generate_summary(text):
    if not text.strip():
        return "No readable text found"

    return summarizer(text[:3000], max_length=120, min_length=30, do_sample=False)[0]['summary_text']