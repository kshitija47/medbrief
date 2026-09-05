import React from 'react'
export default function ReportCard({ result }) {
  if (!result) return null
  return (
    <div>
      <h2>Summary</h2>
      <p>{result.summary}</p>
      <h3>Alerts</h3>
      <ul>{(result.alerts || []).map((a, i) => <li key={i}>{a}</li>)}</ul>
    </div>
  )
}
