import "dotenv/config";
import express, { Request, Response } from "express";
import path from "path";
import { askOllama } from "./ollama";
import voiceRouter from "./routes/voice";

const app = express();
const PORT = process.env.PORT ?? 3000;

app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use("/audio", express.static(path.join(process.cwd(), "public", "audio")));

app.use("/voice", voiceRouter);

app.post("/chat", async (req: Request, res: Response) => {
  const { message } = req.body as { message?: string };

  if (!message || typeof message !== "string") {
    res.status(400).json({ error: "message field is required" });
    return;
  }

  try {
    const response = await askOllama([{ role: "user", content: message }]);
    res.json({ response });
  } catch (err) {
    const message = err instanceof Error ? err.message : "Unknown error";
    res.status(500).json({ error: message });
  }
});

app.listen(PORT, () => {
  console.log(`Restaurant AI server running on http://localhost:${PORT}`);
  console.log(`Model: ${process.env.MODEL ?? "llama3.1"}`);
});
