'use client';
import { useState } from 'react';

export function ChatWidget() {
  const [reply, setReply] = useState('');
  async function ask(form: FormData) {
    const res = await fetch('/api/chat', { method: 'POST', body: form });
    setReply((await res.json()).text);
  }
  return (
    <section aria-labelledby="chat-title">
      <h2 id="chat-title">Ask our virtual assistant</h2>
      <p>You are talking to an AI assistant. It can make mistakes. Prefer a person? Call +230 5000 0000 or <a href="mailto:hello@lakaz-lagon.example">email us</a>.</p>
      <form action={ask}>
        <label htmlFor="q">Your question</label>
        <input id="q" name="q" required maxLength={500} />
        <label htmlFor="email-ref">Booking email (optional, to ask about a booking)</label>
        <input id="email-ref" name="email" type="email" />
        <button type="submit">Ask</button>
      </form>
      <div role="status" dangerouslySetInnerHTML={{ __html: reply }} />
    </section>
  );
}
