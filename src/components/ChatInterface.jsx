import { fetchChatResponse } from "../api/claude"
import MessageList from "./MessageList"
import MessageInput from "./MessageInput"

function ChatInterface({ messages, setMessages, pdfBase64, isLoading, setIsLoading, summary, summaryLoading }) {

  async function handleSend(userText) {
    const newMessage = { role: "user", content: userText }
    const updatedMessages = [...messages, newMessage]
    setMessages(updatedMessages)
    setIsLoading(true)

    try {
      const reply = await fetchChatResponse(pdfBase64, updatedMessages)
      setMessages(prev => [...prev, { role: "assistant", content: reply }])
    } catch (err) {
      console.error("Chat failed:", err)
      setMessages(prev => [...prev, {
        role: "assistant",
        content: "Something went wrong. Please try again."
      }])
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="chat-container">
      <MessageList
        messages={messages}
        summary={summary}
        summaryLoading={summaryLoading}
      />
      <MessageInput onSend={handleSend} isLoading={isLoading} />
    </div>
  )
}

export default ChatInterface