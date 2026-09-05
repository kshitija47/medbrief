import React, { useState, useEffect } from "react";
import axios from "axios";
import jsPDF from "jspdf";

export default function App() {
  const [file, setFile] = useState(null);
  const [result, setResult] = useState(null);
  const [history, setHistory] = useState([]);
  const [loading, setLoading] = useState(false);
  const [notify, setNotify] = useState(false);

  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  const loadHistory = async () => {
    const res = await axios.get("http://localhost:8000/reports");
    setHistory(res.data);
  };

  useEffect(() => {
    loadHistory();
  }, []);

  const handleUpload = async () => {
    if (!file) return alert("Upload a file");

    const formData = new FormData();
    formData.append("file", file);

    setLoading(true);
    const res = await axios.post("http://localhost:8000/upload", formData);
    setResult(res.data);
    setLoading(false);
    loadHistory();
    setNotify(true);

  // Auto hide after 3 sec
  setTimeout(() => setNotify(false), 3000);
  };

  // ✅ PDF DOWNLOAD FUNCTION
  const downloadPDF = () => {
    if (!result) return;

    const doc = new jsPDF();
    let y = 10;

    doc.setFontSize(18);
    doc.text("MedBrief Report", 10, y);

    y += 10;
    doc.setFontSize(12);

    // Summary
    doc.text("Summary:", 10, y);
    y += 8;
    doc.text(doc.splitTextToSize(result.summary || "", 180), 10, y);

    y += 20;

    // Alerts
    doc.text("Alerts:", 10, y);
    y += 8;
    doc.text((result.alerts || []).join(", ") || "None", 10, y);

    y += 20;

    // Patient Info
    doc.text("Patient Info:", 10, y);
    y += 8;

    if (result.patient_info) {
      Object.entries(result.patient_info).forEach(([key, value]) => {
        doc.text(`${key}: ${value}`, 10, y);
        y += 8;
      });
    }

    doc.save("medbrief_report.pdf");
  };

  return (
    <div className="container">
        {/* 🔔 NOTIFICATION */}
    {notify && (
      <div className="toast">
        ☑️ Summary generated successfully!
      </div>
    )}



      {/* NAVBAR */}
      <div className="navbar">
        <h2>MedBrief</h2>
        <div>
          <span onClick={() => scrollTo("home")}>Home</span>
          <span onClick={() => scrollTo("upload")}>Upload</span>
          <span onClick={() => scrollTo("history")}>History</span>
        </div>
      </div>

      {/* HERO */}
      <section id="home" className="hero">
        <h1>AI Medical Report Analyzer</h1>
        <p>
          Convert medical reports into structured insights, summaries,
          and patient data instantly using AI.
        </p>
        <button onClick={() => scrollTo("upload")}>
          Upload Report
        </button>
      </section>

      {/* UPLOAD */}
      <section id="upload" className="upload">
        <h2>Upload Medical Report</h2>

        <div className="upload-box">
          <input type="file" onChange={(e) => setFile(e.target.files[0])} />
          <button onClick={handleUpload}>
            {loading ? "Processing..." : "Analyze"}
          </button>
        </div>

        {file && <p className="filename">📄 {file.name}</p>}

        {file && file.type === "application/pdf" && (
          <iframe
            title="preview"
            src={URL.createObjectURL(file)}
          ></iframe>
        )}
      </section>

      {/* FEATURES */}
      <section className="features">
        <h2>Powerful AI Features</h2>
        <div className="grid">
          <div className="card">
            <h3> Smart Summary</h3>
            <p>Condenses long reports into meaningful insights</p>
          </div>

          <div className="card">
            <h3>⚠ Abnormal Detection</h3>
            <p>Highlights critical health values automatically</p>
          </div>

          <div className="card">
            <h3>👤 Patient Info</h3>
            <p>Extracts patient details from documents</p>
          </div>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section className="steps">
        <h2>How It Works</h2>
        <div className="grid">
          <div className="card">📤 Upload</div>
          <div className="card">🤖 AI Processing</div>
          <div className="card">📊 Results</div>
        </div>
      </section>

      {/* RESULTS */}
      {result && (
  <section className="results">
    <h2>AI Results</h2>

    <div className="grid">
      <div className="card">
        <h3>Summary</h3>
        <p>{result.summary}</p>
      </div>

      <div className="card">
        <h3>Alerts</h3>
        <ul>
          {(result.alerts || []).map((a, i) => (
            <li key={i}>{a}</li>
          ))}
        </ul>
      </div>

      <div className="card">
        <h3>Patient Info</h3>
        {result.patient_info &&
          Object.entries(result.patient_info).map(([k, v]) => (
            <p key={k}><b>{k}:</b> {v}</p>
          ))}
      </div>
    </div>

    {/* ✅ DOWNLOAD BUTTON */}
    <button onClick={downloadPDF} className="download-btn">
      Download PDF
    </button>

  </section>
)}

      {/* HISTORY */}
      <section id="history" className="history">
        <h2>History</h2>

        {history.length === 0 ? (
          <p>No reports yet</p>
        ) : (
          history.map((item, i) => (
            <div key={i} className="history-card">
              <strong>{item.filename}</strong>
              <p>{item.summary}</p>
            </div>
          ))
        )}
      </section>

      {/* FOOTER */}
      <footer className="footer">
        © 2026 MedBrief • AI Healthcare Assistant
      </footer>
    </div>
  );
}
