import express from "express";
import path from "node:path";
import { fileURLToPath } from "node:url";

const app = express();
const here = path.dirname(fileURLToPath(import.meta.url));
app.use(express.json({ limit: "1mb" }));
app.use(express.static(path.join(here, "public")));

app.post("/api/chat", async (req, res) => {
  const key = process.env.OPENAI_API_KEY;
  if (!key) return res.status(503).json({ error: "AI is not configured yet. Add OPENAI_API_KEY on the server." });
  const messages = Array.isArray(req.body.messages) ? req.body.messages.slice(-20) : [];
  try {
    const response = await fetch("https://api.openai.com/v1/responses", {
      method: "POST",
      headers: { "Authorization": `Bearer ${key}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        model: "gpt-4.1-mini",
        instructions: "You are Mia, a friendly AI assistant. Be warm, clear, and helpful. You can speak English, Modern Standard Arabic, and Tunisian Arabic. You are an AI, not a human. Do not claim to have feelings or a real body.",
        input: messages.map(m => ({ role: m.role === "assistant" ? "assistant" : "user", content: [{ type: "input_text", text: String(m.content).slice(0, 4000) }] }))
      })
    });
    const data = await response.json();
    if (!response.ok) return res.status(response.status).json({ error: data.error?.message || "AI request failed." });
    const answer = (data.output || []).flatMap(x => x.content || []).filter(x => x.type === "output_text").map(x => x.text).join("\n");
    res.json({ reply: answer || "I couldn't form a reply just now." });
  } catch {
    res.status(500).json({ error: "Could not reach the AI service." });
  }
});

const port = process.env.PORT || 3000;
app.listen(port, () => console.log(`Mia is running on http://localhost:${port}`));
