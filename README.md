# AI ChatBot — Final Submission

A full-stack chatbot web application built with **Flask** (Python backend) and vanilla JavaScript (frontend). Supports a live **OpenAI API mode** and a free **$0 mock mode** that works with no API key and no cost.

---

## Quick Start

### Prerequisites
- Python 3.8+
- pip

### Install dependencies

```bash
cd chatbot-final
pip install -r requirements.txt
```

### Run in Mock Mode — Free, No API Key Needed

```bash
python app.py
```

Open [http://localhost:5000](http://localhost:5000).  
The header shows **⚡ Mock Mode ($0)** — responses come from `mock_responses.json`.

### Run in API Mode — Requires an OpenAI Key

```bash
export OPENAI_API_KEY=sk-...
python app.py
```

Or create a `.env` file:

```
OPENAI_API_KEY=sk-...
```

The header shows **🔑 API Mode** — responses come from the live `gpt-4o-mini` model.

---

## Project Structure

```
chatbot-final/
├── app.py                 # Flask backend — /api/chat route + mode detection
├── mock_responses.json    # Pre-written keyword-matched responses for $0 mode
├── requirements.txt       # Python dependencies (flask, openai, python-dotenv)
├── templates/
│   └── index.html         # Chat UI (Jinja2 template)
├── static/
│   ├── style.css          # Styles — layout, bubbles, animations
│   └── script.js          # Frontend — message history, rendering, send logic
└── README.md
```

---

## Features

| Feature | Detail |
|---|---|
| Chat interface | User bubbles (right/blue) and assistant bubbles (left/gray) |
| Message history | Full multi-turn context preserved per session |
| 4 sample prompts | Quantum computing, ocean poem, REST API design, recursion |
| $0 mock mode | Keyword-matched JSON responses — zero cost, zero setup |
| API mode | Live `gpt-4o-mini` responses via OpenAI Chat Completions |
| Mode badge | Header always shows which mode is active |
| Typing indicator | Animated dots while waiting for a response |
| Markdown rendering | Bold, inline code, fenced code blocks in assistant replies |
| Keyboard shortcuts | `Enter` to send, `Shift+Enter` for newline |

---

## How Context Is Managed & Why the UI Reflects ChatKit/AgentKit Concepts

Context is managed entirely on the client side as a growing JavaScript array of `{role, content}` message objects — the exact format of the OpenAI Chat Completions API — and the full array is sent with every `POST /api/chat` request, so the model always sees the complete conversation thread without any server-side session state. This stateless-backend pattern maps directly to ChatKit's **sessions/threads** model: the client owns the thread and the server executes one completion turn at a time, making conversations portable, inspectable, and trivially resumable. The four **sample prompt buttons** are AgentKit-style **action widgets** — pre-built, one-click intents that surface common use cases and lower the barrier to a first meaningful interaction rather than leaving the user confronting a blank input field. The scrollable message list is a visual implementation of the **threads** concept: a chronological, scannable record of every turn in the session that keeps the full conversational arc visible without pagination. User and assistant turns are styled differently (right-aligned blue vs. left-aligned gray) to visually reinforce the underlying `role` structure of the messages array and match the mental model users bring from tools like ChatGPT. The mode badge in the header makes the execution context permanently visible — a critical best practice for AI UIs where behaviour changes based on environment — so users always know whether they are seeing a live AI response or a local mock. Together these choices implement the full ChatKit loop: a persistent thread with multi-turn context, curated prompt actions as entry points, a responsive widget layer for interaction, and clear agent-state feedback throughout.

---

## API Reference

### `POST /api/chat`

Sends the conversation history and returns the assistant reply.

**Request body:**
```json
{
  "messages": [
    { "role": "user", "content": "Explain recursion" }
  ]
}
```

**Response (mock mode):**
```json
{
  "reply": "Recursion is when a function calls itself...",
  "mode": "mock"
}
```

**Response (API mode):**
```json
{
  "reply": "Recursion is a technique where a function...",
  "mode": "api"
}
```

### `GET /api/health`

Returns current mode. Useful for debugging.

```json
{ "status": "ok", "mode": "mock" }
```

---

## Mock Mode — Keyword Matching

`mock_responses.json` contains response entries with keyword lists. The backend scans the latest user message (lowercased) against each entry's keywords and returns a random variant from the first match. Topics covered in mock mode:

- Greetings
- Quantum computing
- Poetry / creative writing
- REST API design
- Recursion
- Debugging tips
- Python / JavaScript / coding
- Machine learning / AI / LLMs
- Humor / programmer jokes
- General help & capabilities

Unmatched messages fall through to a `fallback` array that explains mock mode and suggests relevant topics.

---

## Demo Video Outline

1. **Start the server with no API key** — show the `⚡ Mock Mode ($0)` badge in the header
2. **Click each sample prompt** — show pre-written responses appearing with the typing indicator
3. **Type a custom multi-turn message** — demonstrate context preservation (e.g., ask a follow-up that refers to the previous turn)
4. **Show the messages array in DevTools console** — confirm full history is sent with each request
5. *(Optional)* **Set `OPENAI_API_KEY` and restart** — show the `🔑 API Mode` badge and a live AI response

---

## Requirements

```
flask>=3.0.0
openai>=1.0.0
python-dotenv>=1.0.0
```

---

*Built with Flask · OpenAI Python SDK · Vanilla JS · No build tools required.*
