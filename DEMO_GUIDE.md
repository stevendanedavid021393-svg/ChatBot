# Demo Video Guide — Mock Mode

A simple shooting script for a 2–3 minute screen recording.  
No API key required. No cost. Just follow each step in order.

---

## Before You Hit Record

**1. Install dependencies (one time only)**

Open Terminal, navigate to the project folder, and run:

```bash
cd /path/to/chatbot-final
pip install -r requirements.txt
```

**2. Confirm you have NO API key set**

Run this — it should print nothing:

```bash
echo $OPENAI_API_KEY
```

If it prints a key, unset it for the demo:

```bash
unset OPENAI_API_KEY
```

**3. Start the server**

```bash
python app.py
```

You should see:

```
Starting ChatBot in MOCK ($0) mode — http://localhost:5000
```

Leave this terminal window open. You will show it on camera.

**4. Open your browser**

Go to: `http://localhost:5000`

You should see the chat UI with the yellow **⚡ Mock Mode ($0)** badge in the top-right corner.

---

## Recording — Step by Step

### Step 1 — Show the Terminal (15 seconds)

Point your camera / screen capture at the terminal.

Say something like:

> "I'm starting the server with no OpenAI API key set.  
> The app detects this automatically and boots into mock mode — completely free."

**What the viewer should see:**
- The `python app.py` command
- The printed line: `Starting ChatBot in MOCK ($0) mode — http://localhost:5000`

---

### Step 2 — Open the Browser and Show the UI (20 seconds)

Switch to the browser at `http://localhost:5000`.

Say:

> "Here's the chatbot UI. Notice the yellow **Mock Mode** badge in the header —  
> that tells us we're running on local pre-written responses, not the live AI."

**What the viewer should see:**
- The full welcome screen
- The yellow **⚡ Mock Mode ($0)** badge
- The 4 sample prompt buttons

---

### Step 3 — Click Sample Prompt 1 (20 seconds)

Click the button:  
**"Explain quantum computing in simple terms"**

Wait for the response to appear.

Say:

> "I'll click one of the four sample prompts.  
> The app sends my message to the backend, which returns a pre-written response from a local JSON file."

**What the viewer should see:**
- Your message bubble appears on the right (blue)
- The typing indicator (three bouncing dots)
- The assistant response appears on the left (gray) with formatted text

---

### Step 4 — Click Sample Prompt 2 (20 seconds)

Scroll back up to see the prompt buttons are still visible, OR type the prompt manually:  
**"Write a short poem about the ocean"**

Say:

> "The sample prompts cover different use cases — here I'm asking for a poem."

**What the viewer should see:**
- A new user bubble
- The assistant replies with a formatted poem

---

### Step 5 — Show Multi-Turn Context (30 seconds)

Type this message manually in the input box (do NOT use a sample prompt):

```
Can you write another one, but about the sky this time?
```

Press **Enter** to send.

Say:

> "Now I'm testing context — I said 'another one' without repeating 'poem'.  
> The app sends the full conversation history with every request,  
> so the assistant knows I'm asking for another poem."

**What the viewer should see:**
- The follow-up question sent
- The assistant replies with a sky poem (or a relevant mock response)
- The chat thread now shows 3+ messages, demonstrating multi-turn history

---

### Step 6 — Click Sample Prompt 3 (20 seconds)

Type or click:  
**"What are the best practices for REST API design?"**

Say:

> "The mock responses are keyword-matched — the backend scans my message  
> and finds the best pre-written answer from mock_responses.json."

**What the viewer should see:**
- A numbered list of API best practices rendered with bold formatting

---

### Step 7 — Optional: Show the Code (30 seconds)

Switch to your code editor. Open `app.py` and highlight these lines:

```python
MOCK_MODE = not bool(OPENAI_API_KEY)
```

and the `_handle_mock` function.

Say:

> "The mode is set at startup — one line checks for the environment variable.  
> If it's missing, all requests go through the mock handler instead of OpenAI."

Then open `mock_responses.json` briefly to show the structure.

---

### Step 8 — Closing Shot (15 seconds)

Switch back to the browser. Show the full chat thread with all the messages.

Say:

> "That's the full demo — a working chatbot with message history, sample prompts,  
> and a $0 mock mode that requires no API key.  
> To switch to live AI, just set an OPENAI_API_KEY and restart the server."

---

## Quick Reference — What Each Click Shows

| Action | What It Demonstrates |
|---|---|
| Show terminal startup | Mock mode is automatic — no config needed |
| Yellow badge in header | App always shows which mode is active |
| Click a sample prompt | Pre-built action widgets lower barrier to first interaction |
| Typing indicator appears | Async request/response cycle works the same as API mode |
| Follow-up message ("another one") | Full conversation history sent with every request |
| Formatted response (bold, code) | Markdown rendering works in mock mode |

---

## Troubleshooting

**"No module named flask"**
```bash
pip install -r requirements.txt
```

**Page doesn't load**  
Make sure the terminal shows `Running on http://127.0.0.1:5000` and no errors.

**Response says "API mode"**  
You have `OPENAI_API_KEY` set. Run `unset OPENAI_API_KEY` and restart with `python app.py`.

**Prompt buttons are gone after first message**  
That's expected — the welcome screen disappears once the conversation starts.  
Just type the sample prompt text manually into the input box.
