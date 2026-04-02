import { useState, useRef, useEffect } from "react"

function Header({ pdfName, onNewChat, onFileSelect }) {
  const [menuOpen, setMenuOpen] = useState(false)
  const [showNewChatModal, setShowNewChatModal] = useState(false)
  const menuRef = useRef(null)
  const fileInputRef = useRef(null)

  useEffect(() => {
    function handleClickOutside(e) {
      if (menuRef.current && !menuRef.current.contains(e.target)) {
        setMenuOpen(false)
      }
    }
    document.addEventListener("mousedown", handleClickOutside)
    return () => document.removeEventListener("mousedown", handleClickOutside)
  }, [])

  function handleNewChatClick() {
    setMenuOpen(false)
    setShowNewChatModal(true)
  }

  function handleUploadNewClick() {
    setMenuOpen(false)
    fileInputRef.current?.click()
  }

  function handleFileChange(e) {
    const file = e.target.files[0]
    if (!file) return
    const reader = new FileReader()
    reader.onload = (ev) => {
      const base64 = ev.target.result.split(",")[1]
      onFileSelect(base64, file.name)
    }
    reader.readAsDataURL(file)
    e.target.value = ""
  }

  return (
    <>
      <header className="app-header">
        <div className="header-left" ref={menuRef}>
          <button
            className="hamburger-btn"
            onClick={() => setMenuOpen(v => !v)}
            aria-label="Menu"
          >
            <span className="hamburger-bar" />
            <span className="hamburger-bar" />
            <span className="hamburger-bar" />
          </button>

          {menuOpen && (
            <div className="dropdown-menu">
              <button className="dropdown-item" onClick={handleNewChatClick}>
                <span className="dropdown-icon">✦</span> New chat
              </button>
              <div className="dropdown-divider" />
              <button className="dropdown-item" onClick={handleUploadNewClick}>
                <span className="dropdown-icon">⬆</span> Upload new PDF
              </button>
            </div>
          )}
        </div>

        <div className="header-center">
          <span className="header-title">pdf research</span>
          {pdfName && (
            <span className="header-filename">{pdfName}</span>
          )}
        </div>

        <div className="header-right" />

        <input
          ref={fileInputRef}
          type="file"
          accept=".pdf"
          onChange={handleFileChange}
          style={{ display: "none" }}
        />
      </header>

      {showNewChatModal && (
        <div className="modal-backdrop" onClick={() => setShowNewChatModal(false)}>
          <div className="modal" onClick={e => e.stopPropagation()}>
            <p className="modal-title">Start a new chat</p>
            <p className="modal-body">Keep the current PDF loaded, or start fresh with a new one?</p>
            <div className="modal-actions">
              <button
                className="modal-btn secondary"
                onClick={() => { onNewChat({ keepPdf: true }); setShowNewChatModal(false) }}
              >
                Keep current PDF
              </button>
              <button
                className="modal-btn primary"
                onClick={() => { onNewChat({ keepPdf: false }); setShowNewChatModal(false) }}
              >
                Upload new PDF
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  )
}

export default Header