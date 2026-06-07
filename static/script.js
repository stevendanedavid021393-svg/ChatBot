let messages = [];
let isLoading = false;

function sendSamplePrompt(btn) {
    const text = btn.querySelector('.prompt-text').textContent.trim();
    const input = document.getElementById('user-input');
    input.value = text;
    autoResize(input);
    sendMessage();
}

function handleKeyDown(event) {
    if (event.key === 'Enter' && !event.shiftKey) {
        event.preventDefault();
        sendMessage();
    }
}

function autoResize(el) {
    el.style.height = 'auto';
    el.style.height = Math.min(el.scrollHeight, 150) + 'px';
}

async function sendMessage() {
    if (isLoading) return;

    const input = document.getElementById('user-input');
    const text = input.value.trim();
    if (!text) return;

    const welcome = document.getElementById('welcome');
    if (welcome) welcome.remove();

    messages.push({ role: 'user', content: text });
    appendMessage('user', text);
    input.value = '';
    input.style.height = 'auto';

    const typingId = showTyping();
    setLoading(true);

    try {
        const res = await fetch('/api/chat', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ messages })
        });

        if (!res.ok) {
            const err = await res.json().catch(() => ({}));
            throw new Error(err.error || `Server error ${res.status}`);
        }

        const data = await res.json();
        removeTyping(typingId);
        messages.push({ role: 'assistant', content: data.reply });
        appendMessage('assistant', data.reply);

    } catch (err) {
        removeTyping(typingId);
        messages.pop();
        showError(err.message);
    } finally {
        setLoading(false);
        document.getElementById('user-input').focus();
    }
}

function appendMessage(role, content) {
    const container = document.getElementById('messages');

    const wrapper = document.createElement('div');
    wrapper.classList.add('message', role);

    const label = document.createElement('div');
    label.classList.add('message-label');
    label.textContent = role === 'user' ? 'You' : 'Assistant';

    const bubble = document.createElement('div');
    bubble.classList.add('message-bubble');
    bubble.innerHTML = renderMarkdown(content);

    wrapper.appendChild(label);
    wrapper.appendChild(bubble);
    container.appendChild(wrapper);
    scrollToBottom();
}

function renderMarkdown(text) {
    const preBlocks = [];

    let html = text
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;');

    html = html.replace(/```[\w]*\n?([\s\S]*?)```/g, (_, code) => {
        const idx = preBlocks.length;
        preBlocks.push(`<pre><code>${code.trim()}</code></pre>`);
        return `\x00PRE${idx}\x00`;
    });

    html = html.replace(/`([^`\n]+)`/g, '<code>$1</code>');
    html = html.replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>');
    html = html.replace(/\*(.+?)\*/g, '<em>$1</em>');
    html = html.replace(/\n/g, '<br>');

    html = html.replace(/\x00PRE(\d+)\x00/g, (_, idx) => preBlocks[parseInt(idx)]);

    return html;
}

function showTyping() {
    const container = document.getElementById('messages');
    const id = 'typing-' + Date.now();

    const wrapper = document.createElement('div');
    wrapper.classList.add('typing-wrapper');
    wrapper.id = id;

    wrapper.innerHTML = `
        <div class="typing-indicator">
            <div class="typing-dot"></div>
            <div class="typing-dot"></div>
            <div class="typing-dot"></div>
        </div>`;

    container.appendChild(wrapper);
    scrollToBottom();
    return id;
}

function removeTyping(id) {
    const el = document.getElementById(id);
    if (el) el.remove();
}

function showError(msg) {
    const container = document.getElementById('messages');
    const el = document.createElement('div');
    el.classList.add('error-message');
    el.textContent = `Error: ${msg}`;
    container.appendChild(el);
    scrollToBottom();
}

function setLoading(val) {
    isLoading = val;
    document.getElementById('send-btn').disabled = val;
}

function scrollToBottom() {
    const container = document.getElementById('chat-container');
    container.scrollTop = container.scrollHeight;
}

document.getElementById('user-input').focus();
