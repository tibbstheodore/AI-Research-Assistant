function MessageList({ messages, summary, summaryLoading }) {
  return (
    <div className="message-list">
      {summaryLoading && (
        <div className="message-row assistant">
          <div className="message-bubble assistant loading-bubble">
            <span className="loading-dot" /><span className="loading-dot" /><span className="loading-dot" />
          </div>
        </div>
      )}

      {summary && !summaryLoading && (
        <div className="message-row assistant">
          <div className="message-bubble assistant">
            {summary}
          </div>
        </div>
      )}

      {messages.length === 0 && !summary && !summaryLoading && (
        <p className="message-empty">ask a question about the document_</p>
      )}

      {messages.map((msg, i) => (
        <div key={i} className={`message-row ${msg.role}`}>
          <div className={`message-bubble ${msg.role}`}>
            {msg.content}
          </div>
        </div>
      ))}
    </div>
  )
}

export default MessageList

