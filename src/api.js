const API_BASE = "http://localhost:3000";

export async function fetchHistory() {
  try {
    const res = await fetch(`${API_BASE}/ragdemo/history`);
    if (!res.ok) return [];

    const data = await res.json();

    return (data || []).flatMap((item) => {
      if (item.role) return [item];

      return [
        {
          id: `h-q-${Math.random()}`,
          role: "user",
          content: item.question,
          timestamp: item.timestamp,
        },
        {
          id: `h-a-${Math.random()}`,
          role: "assistant",
          content: item.answer,
          timestamp: item.timestamp,
        },
      ];
    });
  } catch {
    return [];
  }
}

// export async function askQuestion(question) {
//   const res = await fetch(`${API_BASE}/rag/ask?q=${encodeURIComponent(question)}`, {
//     method: "POST",
//   });

//   if (!res.ok) {
//     throw new Error("Server error");
//   }

//   if (!res.body) {
//     throw new Error("Response body is empty");
//   }

//   const reader = res.body.getReader();
//   const decoder = new TextDecoder("utf-8");

//   let result = "";

//   while (true) {
//     const { done, value } = await reader.read();
//     if (done) break;

//     result += decoder.decode(value);
//   }

//   return result;
// }

// export async function askQuestion(question) {
//   const res = await fetch("http://localhost:3000/rag/ask", {
//     method: "POST",
//     headers: {
//       "Content-Type": "application/json",
//     },
//     body: JSON.stringify({ question }),
//   });

//   const reader = res.body.getReader();
//   const decoder = new TextDecoder();

//   let result = "";

//   while (true) {
//     const { done, value } = await reader.read();
//     if (done) break;

//     result += decoder.decode(value);
//   }

//   return result;
// }

export async function askQuestion(question, onToken) {
  const res = await fetch("http://localhost:3000/rag/ask", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ question }),
  });

  const reader = res.body.getReader();
  const decoder = new TextDecoder();

  while (true) {
    const { done, value } = await reader.read();
    if (done) break;

    const chunk = decoder.decode(value);
    const lines = chunk.split('\n').filter(line => line.startsWith('data: '));

    for (const line of lines) {
      const payload = line.replace('data: ', '').trim();
      if (payload === '[DONE]' || payload === '[ERROR]') return;

      const token = JSON.parse(payload);  // "Back" → Back
      onToken(token);                     // push token to UI immediately
    }
  }
}