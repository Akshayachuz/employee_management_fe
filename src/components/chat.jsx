// import { useState } from "react";
// import { askQuestion } from "../api";
// function Chat() {

//   const [question, setQuestion] = useState("");
//   const [messages, setMessages] = useState([]);

//   const sendQuestion = async () => {

//     const userMessage = {
//       role: "user",
//       text: question
//     };

//     setMessages(prev => [...prev, userMessage]);

//     const response = await askQuestion(question);

//     const aiMessage = {
//       role: "assistant",
//       text: response
//     };

//     setMessages(prev => [...prev, aiMessage]);

//     setQuestion("");
//   };

//   return (
//     <div>

//       <h2>RAG Chatbot</h2>

//       <div>
//         {messages.map((m, i) => (
//           <div key={i}>
//             <b>{m.role}:</b> {m.text}
//           </div>
//         ))}
//       </div>

//       <input
//         value={question}
//         onChange={(e) => setQuestion(e.target.value)}
//         placeholder="Ask something..."
//       />

//       <button onClick={sendQuestion}>
//         Send
//       </button>

//     </div>
//   );
// }

// export default Chat;

import { useState } from "react";
import { askQuestion } from "../api";

function Chat() {
  const [question, setQuestion] = useState("");
  const [messages, setMessages] = useState([]);
  const [isLoading, setIsLoading] = useState(false);

  const sendQuestion = async () => {
    if (!question.trim() || isLoading) return;

    const userMessage = { role: "user", text: question };
    setMessages(prev => [...prev, userMessage]);
    setQuestion("");
    setIsLoading(true);

    // Add an empty assistant message that we'll fill token by token
    setMessages(prev => [...prev, { role: "assistant", text: "" }]);

    await askQuestion(question, (token) => {
      setMessages(prev => {
        const updated = [...prev];
        const lastIndex = updated.length - 1;
        // Append each token to the last (assistant) message
        updated[lastIndex] = {
          ...updated[lastIndex],
          text: updated[lastIndex].text + token,
        };
        return updated;
      });
    });

    setIsLoading(false);
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter") sendQuestion();
  };

  return (
    <div>
      <h2>RAG Chatbot</h2>

      <div>
        {messages.map((m, i) => (
          <div key={i}>
            <b>{m.role === "user" ? "You" : "Assistant"}:</b> {m.text}
            {/* Show blinking cursor on the last assistant message while loading */}
            {isLoading && i === messages.length - 1 && m.role === "assistant" && (
              <span>▌</span>
            )}
          </div>
        ))}
      </div>

      <input
        value={question}
        onChange={(e) => setQuestion(e.target.value)}
        onKeyDown={handleKeyDown}
        placeholder="Ask something..."
        disabled={isLoading}
      />

      <button onClick={sendQuestion} disabled={isLoading}>
        {isLoading ? "Thinking..." : "Send"}
      </button>
    </div>
  );
}

export default Chat;