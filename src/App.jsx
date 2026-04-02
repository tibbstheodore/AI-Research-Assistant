import { useState, useEffect } from "react"
import UploadScreen from "./components/UploadScreen"
import ChatInterface from "./components/ChatInterface"
import Header from "./components/Header"
import { fetchSummary } from "./api/claude"

function App() {
  const [pdfBase64, setPdfBase64] = useState(null)
  const [pdfName, setPdfName] = useState("")
  const [summary, setSummary] = useState("")
  const [summaryLoading, setSummaryLoading] = useState(false)
  const [messages, setMessages] = useState([])
  const [isLoading, setIsLoading] = useState(false)

  useEffect(() => {
    if (!pdfBase64) return
    async function getSummary() {
      setSummaryLoading(true)
      try {
        const result = await fetchSummary(pdfBase64)
        setSummary(result)
      } catch (err) {
        console.error("summary failed:", err)
        setSummary("Failed to generate summary. Please try again.")
      } finally {
        setSummaryLoading(false)
      }
    }
    getSummary()
  }, [pdfBase64])

  function handleNewChat({ keepPdf } = {}) {
    setMessages([])
    setSummary("")
    if (!keepPdf) {
      setPdfBase64(null)
      setPdfName("")
    } else if (pdfBase64) {
      setSummaryLoading(true)
      fetchSummary(pdfBase64)
        .then(setSummary)
        .catch(() => setSummary("Failed to generate summary."))
        .finally(() => setSummaryLoading(false))
    }
  }

  function handleFileSelect(base64, name) {
    setPdfBase64(base64)
    setPdfName(name)
    setMessages([])
    setSummary("")
  }

  return (
    <div className="app-container">
      {!pdfBase64 ? (
        <UploadScreen onFileSelect={handleFileSelect} />
      ) : (
        <>
          <Header
            pdfName={pdfName}
            onNewChat={handleNewChat}
            onFileSelect={handleFileSelect}
          />
          <ChatInterface
            messages={messages}
            setMessages={setMessages}
            pdfBase64={pdfBase64}
            isLoading={isLoading}
            setIsLoading={setIsLoading}
            summary={summary}
            summaryLoading={summaryLoading}
          />
        </>
      )}
    </div>
  )
}

export default App
