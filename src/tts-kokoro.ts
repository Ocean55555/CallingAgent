import { randomUUID } from "crypto";
import path from "path";
import { env } from "@huggingface/transformers";

// eslint-disable-next-line @typescript-eslint/no-explicit-any
(env as any).hf_token = process.env.HF_TOKEN ?? "";

const VOICE = "af_bella";

// eslint-disable-next-line @typescript-eslint/no-explicit-any
let ttsInstance: any = null;

async function getTTS() {
  if (!ttsInstance) {
    console.log("Kokoro: loading model (first run downloads ~300MB)...");
    const { KokoroTTS } = await import("kokoro-js");
    ttsInstance = await KokoroTTS.from_pretrained("onnx-community/Kokoro-82M-v1.0-ONNX", {
      dtype: "q8",
    });
    console.log("Kokoro: ready.");
  }
  return ttsInstance;
}

export async function generateAudioKokoro(text: string, audioDir: string): Promise<string> {
  const engine = await getTTS();
  const audio = await engine.generate(text, { voice: VOICE, speed: 0.9 });
  const filename = `${randomUUID()}.wav`;
  await audio.save(path.join(audioDir, filename));
  return filename;
}
