import os
import json
import random
from flask import Flask, request, jsonify, render_template

try:
    from dotenv import load_dotenv
    load_dotenv()
except ImportError:
    pass

app = Flask(__name__)

OPENAI_API_KEY = os.getenv("OPENAI_API_KEY")
MOCK_MODE = not bool(OPENAI_API_KEY)

SYSTEM_PROMPT = (
    "You are a helpful, friendly AI assistant. "
    "Keep your responses clear and concise. "
    "Use markdown formatting when it improves readability."
)


@app.route("/")
def index():
    return render_template("index.html", mock_mode=MOCK_MODE)


@app.route("/api/health")
def health():
    return jsonify({"status": "ok", "mode": "mock" if MOCK_MODE else "api"})


@app.route("/api/chat", methods=["POST"])
def chat():
    data = request.get_json()
    if not data or "messages" not in data:
        return jsonify({"error": "Missing messages field"}), 400

    messages = data["messages"]
    if not messages:
        return jsonify({"error": "Messages array is empty"}), 400

    if MOCK_MODE:
        return _handle_mock(messages)
    return _handle_openai(messages)


def _handle_mock(messages):
    user_msg = ""
    for msg in reversed(messages):
        if msg["role"] == "user":
            user_msg = msg["content"].lower()
            break

    with open("mock_responses.json") as f:
        data = json.load(f)

    for entry in data["responses"]:
        for keyword in entry.get("keywords", []):
            if keyword in user_msg:
                variants = entry.get("variants", [entry.get("response", "")])
                return jsonify({"reply": random.choice(variants), "mode": "mock"})

    return jsonify({"reply": random.choice(data["fallback"]), "mode": "mock"})


def _handle_openai(messages):
    try:
        from openai import OpenAI

        client = OpenAI(api_key=OPENAI_API_KEY)
        full_messages = [{"role": "system", "content": SYSTEM_PROMPT}] + messages

        completion = client.chat.completions.create(
            model="gpt-4o-mini",
            messages=full_messages,
            max_tokens=1000,
        )

        reply = completion.choices[0].message.content
        return jsonify({"reply": reply, "mode": "api"})

    except Exception as e:
        return jsonify({"error": str(e)}), 500


if __name__ == "__main__":
    mode = "MOCK ($0)" if MOCK_MODE else "API (OpenAI)"
    print(f"Starting ChatBot in {mode} mode — http://localhost:5000")
    app.run(debug=True, port=5000)
