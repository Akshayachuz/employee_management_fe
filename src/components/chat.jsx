import { useState } from "react";
import { askQuestion } from "../api";
function Chat() {

  const [question, setQuestion] = useState("");
  const [messages, setMessages] = useState([]);

  const sendQuestion = async () => {

    const userMessage = {
      role: "user",
      text: question
    };

    setMessages(prev => [...prev, userMessage]);

    const response = await askQuestion(question);

    const aiMessage = {
      role: "assistant",
      text: response
    };

    setMessages(prev => [...prev, aiMessage]);

    setQuestion("");
  };

  return (
    <div>

      <h2>RAG Chatbot</h2>

      <div>
        {messages.map((m, i) => (
          <div key={i}>
            <b>{m.role}:</b> {m.text}
          </div>
        ))}
      </div>

      <input
        value={question}
        onChange={(e) => setQuestion(e.target.value)}
        placeholder="Ask something..."
      />

      <button onClick={sendQuestion}>
        Send
      </button>

    </div>
  );
}

export default Chat;