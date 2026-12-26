"use client";
import { useState } from "react";
export default function ContactPage() {
  const [name, setName] = useState(""); const [email, setEmail] = useState(""); const [message, setMessage] = useState(""); const [sent, setSent] = useState(false);
  async function submit() {
    const res = await fetch("/api/contact", { method: "POST", body: JSON.stringify({ name, email, message }) });
    if (res.ok) setSent(true);
  }
  return (
    <section className="space-y-3 max-w-lg">
      <h1 className="text-2xl font-semibold">Contact</h1>
      <input className="w-full rounded border border-neutral-700 bg-neutral-900 p-2" placeholder="Name" value={name} onChange={(e) => setName(e.target.value)} />
      <input className="w-full rounded border border-neutral-700 bg-neutral-900 p-2" placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} />
      <textarea className="w-full rounded border border-neutral-700 bg-neutral-900 p-2" rows={5} placeholder="Message" value={message} onChange={(e) => setMessage(e.target.value)} />
      <button onClick={submit} className="rounded bg-white px-3 py-2 text-black">Send</button>
      {sent && <p className="text-green-400">Thanks, we received your message.</p>}
    </section>
  );
}
