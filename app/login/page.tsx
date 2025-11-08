"use client";
import { useState } from "react";
import { createClient } from "@/utils/supabase/client";
export default function LoginPage() {
  const [email, setEmail] = useState(""); const [sent, setSent] = useState(false);
  async function signIn() {
    const supabase = createClient();
    const { error } = await supabase.auth.signInWithOtp({ email });
    if (!error) setSent(true); else alert(error.message);
  }
  return (
    <section className="space-y-3 max-w-md">
      <h1 className="text-2xl font-semibold">Login</h1>
      <input type="email" placeholder="you@example.com" value={email}
        onChange={(e) => setEmail(e.target.value)}
        className="w-full rounded border border-neutral-700 bg-neutral-900 p-2" />
      <button onClick={signIn} className="rounded bg-white px-3 py-2 text-black">Send magic link</button>
      {sent && <p className="text-green-400">Check your email for the link.</p>}
    </section>
  );
}
