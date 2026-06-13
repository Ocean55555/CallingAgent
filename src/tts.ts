import { existsSync, readdirSync, statSync, unlinkSync, mkdirSync } from "fs";
import path from "path";
import { generateAudioKokoro } from "./tts-kokoro";
import { generateAudioEdge } from "./tts-edge";

const AUDIO_DIR = path.join(process.cwd(), "public", "audio");

function cleanOldFiles(): void {
  if (!existsSync(AUDIO_DIR)) return;
  const cutoff = Date.now() - 5 * 60 * 1000;
  for (const file of readdirSync(AUDIO_DIR)) {
    const filePath = path.join(AUDIO_DIR, file);
    if (statSync(filePath).mtimeMs < cutoff) unlinkSync(filePath);
  }
}

export async function generateAudio(text: string): Promise<string> {
  mkdirSync(AUDIO_DIR, { recursive: true });
  cleanOldFiles();

  const provider = process.env.TTS_PROVIDER ?? "kokoro";
  const filename =
    provider === "edge"
      ? await generateAudioEdge(text, AUDIO_DIR)
      : await generateAudioKokoro(text, AUDIO_DIR);

  return `${process.env.PUBLIC_URL ?? ""}/audio/${filename}`;
}
