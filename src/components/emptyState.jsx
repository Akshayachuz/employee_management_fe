export default function EmptyState({ setInput }) {
  const suggestions = [
    "Who are the top performers this quarter?",
    "Show me employees in the engineering department",
    "What's the average tenure of our team?",
    "List employees hired this year",
  ];

  return (
    <div className="empty-state">
      <h2>Employee Knowledge Base</h2>
      <p>Ask anything about your employees.</p>

      <div className="suggestions">
        {suggestions.map((s, i) => (
          <button key={i} onClick={() => setInput(s)}>
            {s}
          </button>
        ))}
      </div>
    </div>
  );
}