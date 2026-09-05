import React from 'react'
export default function UploadForm({ onFileChange, onUpload }) {
  return (
    <div>
      <input type='file' onChange={onFileChange} />
      <button onClick={onUpload}>Upload</button>
    </div>
  )
}