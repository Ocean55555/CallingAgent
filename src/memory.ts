export interface Message {
  role: "user" | "assistant";
  content: string;
}

interface CallData {
  messages: Message[];
  customerName?: string;
}

const store = new Map<string, CallData>();

function getCallData(callSid: string): CallData {
  if (!store.has(callSid)) store.set(callSid, { messages: [] });
  return store.get(callSid)!;
}

export function getHistory(callSid: string): Message[] {
  return getCallData(callSid).messages;
}

export function addMessage(callSid: string, role: Message["role"], content: string): void {
  getCallData(callSid).messages.push({ role, content });
}

export function getCustomerName(callSid: string): string | undefined {
  return getCallData(callSid).customerName;
}

export function setCustomerName(callSid: string, name: string): void {
  getCallData(callSid).customerName = name;
}

export function clearHistory(callSid: string): void {
  store.delete(callSid);
}
