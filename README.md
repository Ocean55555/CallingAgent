# Restaurant Phone AI

A local AI phone receptionist powered by Ollama, Twilio, and neural TTS. Customers call a real phone number and speak naturally — the AI takes orders, answers questions, and remembers the conversation.

---

## How It Works

```
Customer calls Twilio number
        ↓
Twilio sends POST → /voice  (our Express server)
        ↓
Server replies with TwiML  (tells Twilio to listen for speech)
        ↓
Customer speaks → Twilio transcribes it
        ↓
Twilio sends POST → /voice/gather  (with transcribed text)
        ↓
Text → Ollama (llama3.2) → AI response
        ↓
Response → TTS (Edge or Kokoro) → audio file
        ↓
TwiML <Play> audio URL → Twilio plays it to the caller
        ↓
Loop — customer can speak again
```

---

## Prerequisites

Before running this project, install and set up:

| Tool | Purpose | Link |
|------|---------|------|
| Node.js 18+ | Runtime | https://nodejs.org |
| Ollama | Local AI model | https://ollama.com |
| ngrok | Expose localhost to Twilio | https://ngrok.com |
| Twilio account | Phone number + webhooks | https://twilio.com |
| Hugging Face account | Required only for Kokoro TTS | https://huggingface.co |

---

## Step 1 — Install Ollama and pull the model

```bash
# Install Ollama from https://ollama.com, then:
ollama pull llama3.2
ollama serve
```

---

## Step 2 — Clone and install dependencies

```bash
git clone <your-repo-url>
cd restaurant-ai
npm install
```

---

## Step 3 — Configure environment variables

Copy the example and fill in your values:

```bash
cp .env.example .env
```

Open `.env` and fill in:

```env
PORT=3000
MODEL=llama3.2
OLLAMA_URL=http://localhost:11434

TWILIO_ACCOUNT_SID=ACxxxxxxxxxxxxxxxx     # From Twilio console
TWILIO_AUTH_TOKEN=xxxxxxxxxxxxxxxx        # From Twilio console
TWILIO_PHONE_NUMBER=+1xxxxxxxxxx          # Your Twilio number

PUBLIC_URL=https://your-ngrok-url.ngrok-free.app   # From ngrok (see Step 4)

HF_TOKEN=hf_xxxxxxxx    # Only needed if TTS_PROVIDER=kokoro
TTS_PROVIDER=edge        # "edge" or "kokoro"
```

---

## Step 4 — Set up ngrok static domain

ngrok exposes your local server so Twilio can reach it.

1. Sign up at https://ngrok.com and get your free static domain:
   - Dashboard → Domains → Create Domain

2. Start ngrok (replace with your actual domain):
```bash
ngrok http --domain=your-domain.ngrok-free.app 3000
```

3. Copy your full domain (e.g. `https://your-domain.ngrok-free.app`) into `.env` as `PUBLIC_URL`.

---

## Step 5 — Configure Twilio webhook

1. Go to [Twilio Console](https://console.twilio.com) → Phone Numbers → Your Number
2. Under **Voice Configuration → A call comes in**:
   - Set to **Webhook**
   - URL: `https://your-domain.ngrok-free.app/voice`
   - Method: `POST`
3. Save

---

## Step 6 — Start the server

```bash
npm run dev
```

You should see:
```
Edge TTS: ready.
Restaurant AI server running on http://localhost:3000
Model: llama3.2
```

---

## Step 7 — Call your Twilio number

Call the number from your phone. The AI will answer and take your order.

---

## Customizing the Restaurant

All restaurant info lives in one file: `src/restaurant.ts`

```
name        → restaurant name (used in greeting automatically)
greeting    → opening line — use {name} to insert the restaurant name
hours       → opening hours
address     → location
menu        → entrees, sides, appetizers
orderFlow   → conversation rules (what to ask, what not to ask)
```

To change the restaurant, edit only this file. No other files need to change.

---

## Switching TTS Voice

Set `TTS_PROVIDER` in `.env`:

| Value | Voice | Notes |
|-------|-------|-------|
| `edge` | Microsoft AndrewMultilingual | Default. No model download. Requires internet. |
| `kokoro` | af_bella (local neural TTS) | Runs fully offline. Downloads ~300MB model on first run. Requires `HF_TOKEN`. |

---

## Project Structure

```
src/
├── server.ts          Entry point — Express app, routes
├── ollama.ts          Calls Ollama API with conversation history
├── memory.ts          Per-call conversation history (keyed by CallSid)
├── soul.ts            AI personality and system prompt builder
├── restaurant.ts      All restaurant data and conversation rules
├── speech.ts          Text preprocessing for natural TTS output
├── tts.ts             TTS factory — picks edge or kokoro based on .env
├── tts-edge.ts        Microsoft Edge TTS provider
├── tts-kokoro.ts      Kokoro local TTS provider
├── twiml.ts           Builds Twilio TwiML responses
├── nameExtractor.ts   Detects customer name from speech
└── routes/
    └── voice.ts       /voice and /voice/gather webhook handlers
```

---

## Testing with Postman

Test the server without making a real phone call:

**Simulate an incoming call:**
- Method: `POST`
- URL: `http://localhost:3000/voice`
- Body: none
- Expected: XML response with `<Gather>` and `<Play>`

**Simulate customer speaking:**
- Method: `POST`
- URL: `http://localhost:3000/voice/gather`
- Body: `x-www-form-urlencoded`

| Key | Value |
|-----|-------|
| `CallSid` | `CAtest1234` |
| `SpeechResult` | `I'd like Orange Chicken please` |

---

## Available Scripts

```bash
npm run dev      # Start dev server with ts-node
npm run build    # Compile TypeScript to dist/
npm start        # Run compiled output

node test-tts.mjs edge    # Test Edge TTS locally
node test-tts.mjs kokoro  # Test Kokoro TTS locally
```
