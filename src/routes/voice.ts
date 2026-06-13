import { Router, Request, Response } from "express";
import { askOllama } from "../ollama";
import { greetingTwiml, respondTwiml, errorTwiml } from "../twiml";
import { getHistory, addMessage, clearHistory, getCustomerName, setCustomerName } from "../memory";
import { extractName } from "../nameExtractor";
import { buildSystemPrompt } from "../soul";
import { buildRestaurantInfo, getGreeting } from "../restaurant";
import { generateAudio } from "../tts";
import { formatForSpeech } from "../speech";

const router = Router();

const RESTAURANT_INFO = buildRestaurantInfo();

let greetingUrl: string | null = null;

generateAudio(getGreeting())
  .then((url) => { greetingUrl = url; })
  .catch((err) => { console.error("Failed to pre-generate greeting:", err); });

async function getGreetingUrl(): Promise<string> {
  if (!greetingUrl) {
    greetingUrl = await generateAudio(getGreeting());
  }
  return greetingUrl;
}

router.post("/", async (_req: Request, res: Response) => {
  res.type("text/xml");
  try {
    res.send(greetingTwiml(await getGreetingUrl()));
  } catch {
    res.send(errorTwiml());
  }
});

router.post("/gather", async (req: Request, res: Response) => {
  const speechResult = req.body.SpeechResult as string | undefined;
  const callSid = req.body.CallSid as string;

  res.type("text/xml");

  if (!speechResult) {
    try {
      res.send(greetingTwiml(await getGreetingUrl()));
    } catch {
      res.send(errorTwiml());
    }
    return;
  }

  addMessage(callSid, "user", speechResult);

  if (!getCustomerName(callSid)) {
    const detected = extractName(speechResult);
    if (detected) setCustomerName(callSid, detected);
  }

  const activePrompt = buildSystemPrompt(RESTAURANT_INFO, getCustomerName(callSid));

  try {
    const aiResponse = await askOllama(getHistory(callSid), activePrompt);
    addMessage(callSid, "assistant", aiResponse);
    const audioUrl = await generateAudio(formatForSpeech(aiResponse));
    res.send(respondTwiml(audioUrl));
  } catch {
    res.send(errorTwiml());
  }
});

router.post("/status", (req: Request, res: Response) => {
  const { CallSid, CallStatus } = req.body as { CallSid: string; CallStatus: string };
  if (CallStatus === "completed") clearHistory(CallSid);
  res.sendStatus(200);
});

export default router;
