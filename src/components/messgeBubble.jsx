
function formatTime(iso) {
  return new Date(iso).toLocaleTimeString([], {
    hour: "2-digit",
    minute: "2-digit",
  });
}

export default function MessageBubble({ msg }) {
  const isUser = msg.role === "user";

  return (
    <div className={`msg-row ${isUser ? "msg-row--user" : "msg-row--ai"}`}>
      {!isUser && <div className="avatar avatar--ai">🤖</div>}

      <div className={`bubble ${isUser ? "bubble--user" : "bubble--ai"}`}>
        {msg.typing ? (
          <TypingDots />
        ) : (
          <>
            <div className="bubble__text">{msg.content}</div>
            {msg.timestamp && (
              <div className="bubble__time">{formatTime(msg.timestamp)}</div>
            )}
          </>
        )}
      </div>

      {isUser && <div className="avatar avatar--user">👤</div>}
    </div>
  );
}