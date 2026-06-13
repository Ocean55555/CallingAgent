import { twiml } from "twilio";
import type { GatherAttributes } from "twilio/lib/twiml/VoiceResponse";
import { buildSpeechHints } from "./restaurant";

const PUBLIC_URL = process.env.PUBLIC_URL ?? "";

function gatherOptions(action: string) {
  return {
    input: ["speech"] as ["speech"],
    action,
    method: "POST" as const,
    speechTimeout: "auto",
    language: "en-US" as GatherAttributes["language"],
    speechModel: "phone_call" as const,
    enhanced: true,
    hints: buildSpeechHints(),
  };
}

export function greetingTwiml(audioUrl: string): string {
  const response = new twiml.VoiceResponse();
  const gather = response.gather(gatherOptions(`${PUBLIC_URL}/voice/gather`));
  gather.play(audioUrl);
  response.redirect(`${PUBLIC_URL}/voice`);
  return response.toString();
}

export function respondTwiml(audioUrl: string): string {
  const response = new twiml.VoiceResponse();
  const gather = response.gather(gatherOptions(`${PUBLIC_URL}/voice/gather`));
  gather.play(audioUrl);
  response.redirect(`${PUBLIC_URL}/voice`);
  return response.toString();
}

export function errorTwiml(): string {
  const response = new twiml.VoiceResponse();
  response.say("Sorry, I am having some trouble right now. Please call back shortly.");
  response.hangup();
  return response.toString();
}
