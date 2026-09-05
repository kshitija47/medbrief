import React from 'react'
export default function History({ items }) {
  return (
    <div>
      <h2>History</h2>
      {items.map((item, idx) => (
        <div key={idx}>
          <strong>{item.filename}</strong>
          <p>{item.summary}</p>
        </div>
      ))}
    </div>
  )
}