import { useState, useEffect, useRef, useCallback } from "react";
import MessageBubble from "../components/MessageBubble";
import { askQuestion, fetchHistory } from "../api";

export default function RAGChat() {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [historyLoaded, setHistoryLoaded] = useState(false);
  const [error, setError] = useState(null);

  const bottomRef = useRef(null);

  // Load chat history
  useEffect(() => {
    async function loadHistory() {
      const history = await fetchHistory();
      setMessages(history);
      setHistoryLoaded(true);
    }

    loadHistory();
  }, []);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const sendMessage = useCallback(async () => {
    const q = input.trim();
    if (!q || loading) return;

    const userMsg = {
      id: `u-${Date.now()}`,
      role: "user",
      content: q,
      timestamp: new Date().toISOString(),
    };

    const typingMsg = { id: "typing", role: "assistant", typing: true };

    setMessages((prev) => [...prev, userMsg, typingMsg]);
    setInput("");
    setLoading(true);
    setError(null);

    try {
      const answer = await askQuestion(q);

      const aiMsg = {
        id: `a-${Date.now()}`,
        role: "assistant",
        content: answer,
        timestamp: new Date().toISOString(),
      };

      setMessages((prev) =>
        prev.filter((m) => m.id !== "typing").concat(aiMsg)
      );
    } catch (err) {
      setMessages((prev) => prev.filter((m) => m.id !== "typing"));
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, [input, loading]);

  return (
    <div className="layout">
      <header className="header">
        <h2>EmpIQ</h2>
      </header>

      <div className="messages">
        {!historyLoaded ? (
          <p>Loading...</p>
        ) : messages.length === 0 ? (
          <EmptyState setInput={setInput} />
        ) : (
          messages.map((msg) => <MessageBubble key={msg.id} msg={msg} />)
        )}

        <div ref={bottomRef} />
      </div>

      {error && <div className="error">{error}</div>}

      <div className="input-bar">
        <textarea
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Ask something..."
        />

        <button onClick={sendMessage} disabled={loading}>
          Send
        </button>
      </div>
    </div>
  );
}