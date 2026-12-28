"use client";

import { useState } from "react";
import { CheckIcon } from "./Icons";

export default function NewsletterForm({
  dark = false,
  compact = false,
}: {
  dark?: boolean;
  compact?: boolean;
}) {
  const [email, setEmail] = useState("");
  const [consent, setConsent] = useState(false);
  const [done, setDone] = useState(false);
  const [error, setError] = useState("");

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setError("Please enter a valid email address.");
      return;
    }
    if (!consent) {
      setError("Please accept the privacy notice to subscribe.");
      return;
    }
    try {
      const list = JSON.parse(localStorage.getItem("fcr_newsletter") ?? "[]") as string[];
      if (!list.includes(email)) localStorage.setItem("fcr_newsletter", JSON.stringify([...list, email]));
    } catch {
      /* ignore */
    }
    setError("");
    setDone(true);
  };

  if (done) {
    return (
      <p className={`flex items-center gap-2 text-sm font-semibold ${dark ? "text-white" : "text-green-700"}`}>
        <CheckIcon className="h-4 w-4 text-fcr-orange" />
        You&apos;re on the list — welcome to the grid.
      </p>
    );
  }

  return (
    <form onSubmit={submit} noValidate>
      <div className="flex">
        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="Your email address"
          aria-label="Email address"
          className={`min-w-0 flex-1 px-3 py-2.5 text-sm outline-none ${
            dark
              ? "border border-white/25 bg-white/10 text-white placeholder:text-white/50"
              : "border border-fcr-line bg-white text-fcr-ink placeholder:text-fcr-coal/50"
          }`}
        />
        <button
          type="submit"
          className="shrink-0 bg-fcr-orange px-4 font-display text-sm font-bold uppercase tracking-widest text-white transition-colors hover:bg-white hover:text-fcr-ink"
        >
          Subscribe
        </button>
      </div>
      {!compact && (
        <label className={`mt-3 flex items-start gap-2 text-xs ${dark ? "text-white/60" : "text-fcr-coal/70"}`}>
          <input
            type="checkbox"
            checked={consent}
            onChange={(e) => setConsent(e.target.checked)}
            className="mt-0.5 accent-[#FF5500]"
          />
          I agree to receive marketing emails from Firstclass Racing and accept the privacy policy.
        </label>
      )}
      {error && <p className="mt-2 text-xs font-semibold text-red-500">{error}</p>}
    </form>
  );
}
