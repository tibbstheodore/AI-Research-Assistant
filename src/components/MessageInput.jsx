import { useState } from "react"

function MessageInput({ onSend, isLoading }) {
  const [input, setInput] = useState("")

  function handleSend() {
    if (!input.trim() || isLoading) return
    onSend(input)
    setInput("")
  }

  function handleKeyDown(e) {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault()
      handleSend()
    }
  }

  const isActive = input.trim() && !isLoading

  return (
    <div className="message-input-wrapper">
      <div className="message-input-row">
        <input
          type="text"
          className="message-input-field"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="Ask a question about the document..."
          disabled={isLoading}
        />
        <button
          className={`message-send-btn ${isActive ? "active" : "inactive"}`}
          onClick={handleSend}
          disabled={!isActive}
        >
          {isLoading ? "Thinking..." : "Send"}
        </button>
      </div>
      <p className="message-input-hint">Press Enter to send</p>
    </div>
  )
}

export default MessageInput