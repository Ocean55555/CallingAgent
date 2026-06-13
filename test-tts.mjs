import { MsEdgeTTS, OUTPUT_FORMAT } from "msedge-tts";
import { KokoroTTS } from "kokoro-js";
import { env } from "@huggingface/transformers";
import { readFileSync } from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const envFile = readFileSync(path.join(__dirname, ".env"), "utf-8");
for (const line of envFile.split("\n")) {
  const [key, ...rest] = line.split("=");
  if (key && rest.length) process.env[key.trim()] = rest.join("=").trim();
}

const PROVIDER = process.argv[2] ?? process.env.TTS_PROVIDER ?? "edge";
const TEXT = "Thank you for calling Panda Express! How can I help you today?";

console.log(`Testing provider: ${PROVIDER}`);

if (PROVIDER === "edge") {
  const tts = new MsEdgeTTS();
  await tts.setMetadata("en-US-AndrewMultilingualNeural", OUTPUT_FORMAT.AUDIO_24KHZ_48KBITRATE_MONO_MP3);
  const { audioFilePath } = await tts.toFile(__dirname, TEXT);
  console.log(`Done! Audio saved to: ${audioFilePath}`);

} else if (PROVIDER === "kokoro") {
  env.hf_token = process.env.HF_TOKEN ?? "";
  console.log("Loading Kokoro model...");
  const tts = await KokoroTTS.from_pretrained("onnx-community/Kokoro-82M-v1.0-ONNX", {
    dtype: "q8",
  });
  const audio = await tts.generate(TEXT, { voice: "af_bella", speed: 0.9 });
  const outPath = path.join(__dirname, "test-output.wav");
  await audio.save(outPath);
  console.log(`Done! Audio saved to: ${outPath}`);
}
