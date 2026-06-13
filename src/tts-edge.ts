import { MsEdgeTTS, OUTPUT_FORMAT } from "msedge-tts";
import path from "path";

const VOICE = "en-US-AndrewMultilingualNeural";

let ttsInstance: MsEdgeTTS | null = null;

async function getTTS(): Promise<MsEdgeTTS> {
  if (!ttsInstance) {
    ttsInstance = new MsEdgeTTS();
    await ttsInstance.setMetadata(VOICE, OUTPUT_FORMAT.AUDIO_24KHZ_48KBITRATE_MONO_MP3);
    console.log("Edge TTS: ready.");
  }
  return ttsInstance;
}

export async function generateAudioEdge(text: string, audioDir: string): Promise<string> {
  const tts = await getTTS();
  const { audioFilePath } = await tts.toFile(audioDir, text);
  return path.basename(audioFilePath);
}
