function UploadScreen({ onFileSelect }) {
  function handleFileChange(e) {
    const file = e.target.files[0]
    if (!file) return
    const reader = new FileReader()
    reader.onload = (ev) => {
      const base64 = ev.target.result.split(",")[1]
      onFileSelect(base64, file.name)
    }
    reader.readAsDataURL(file)
  }

  return (
    <div className="upload-screen">
      <div className="upload-inner">
        <div className="upload-icon">📄</div>
        <h1 className="upload-title">PDF Research Assistant</h1>
        <p className="upload-subtitle">Upload a PDF and ask questions about it</p>
        <label className="upload-dropzone">
          <span className="upload-dropzone-icon">⬆️</span>
          <span className="upload-dropzone-label">Click to upload a PDF</span>
          <span className="upload-dropzone-hint">PDF files only</span>
          <input
            type="file"
            accept=".pdf"
            onChange={handleFileChange}
            style={{ display: "none" }}
          />
        </label>
      </div>
    </div>
  )
}

export default UploadScreen