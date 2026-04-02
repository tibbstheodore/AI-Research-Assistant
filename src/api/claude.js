const MODEL = "gemini-2.5-flash"
const API_URL = `https://generativelanguage.googleapis.com/v1beta/models/${MODEL}:generateContent`

const SYSTEM_PROMPT = `You are a research assistant. 
You will be given a PDF document. 
Answer all questions based only on the content of that document.
Be concise and accurate.`

export async function fetchSummary(pdfBase64) {
  const response = await fetch(`${API_URL}?key=${import.meta.env.VITE_GEMINI_API_KEY}`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      contents: [
        {
          role: "user",
          parts: [
            { text: SYSTEM_PROMPT },
            {
              inline_data: {
                mime_type: "application/pdf",
                data: pdfBase64
              }
            },
            {
              text: "Please provide a structured summary of this document. Include the main topic, key points, and any important findings."
            }
          ]
        }
      ]
    })
  })

  const data = await response.json()
  console.log("Gemini summary response:", JSON.stringify(data))
  return data.candidates[0].content.parts[0].text
}

export async function fetchChatResponse(pdfBase64, messages) {
  const contents = messages.map((msg, index) => {
    if (index === 0 && msg.role === "user") {
      return {
        role: "user",
        parts: [
          { text: SYSTEM_PROMPT },
          {
            inline_data: {
              mime_type: "application/pdf",
              data: pdfBase64
            }
          },
          { text: msg.content }
        ]
      }
    }
    return {
      role: msg.role === "assistant" ? "model" : "user",
      parts: [{ text: msg.content }]
    }
  })

  const response = await fetch(`${API_URL}?key=${import.meta.env.VITE_GEMINI_API_KEY}`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ contents })
  })

  const data = await response.json()
  console.log("Gemini chat response:", JSON.stringify(data))
  return data.candidates[0].content.parts[0].text
}