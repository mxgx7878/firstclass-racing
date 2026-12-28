"use client";

import { useState } from "react";
import { useStore } from "@/lib/store";

const ENQUIRY_TYPES = [
  "General enquiry",
  "Product enquiry",
  "Technical support",
  "Race team",
  "Arrive and Drive",
  "Driver Coaching",
  "Other",
];

export default function ContactPage() {
  const { pushToast } = useStore();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [type, setType] = useState(ENQUIRY_TYPES[0]);
  const [message, setMessage] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.includes("@")) {
      pushToast("Please enter a valid email address");
      return;
    }
    setSubmitted(true);
    pushToast("Demo enquiry submitted (no email sent)");
  };

  return (
    <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="border-l-4 border-fcr-orange pl-4">
        <p className="font-display text-xs font-bold uppercase tracking-[0.2em] text-fcr-orange">
          Contact & Enquiries
        </p>
        <h1 className="font-display text-4xl font-bold uppercase tracking-tight">Get in Touch</h1>
        <p className="mt-2 max-w-xl text-sm text-fcr-coal/75">
          Questions about parts, technical support, or Firstclass Racing team services? Send us an enquiry below.
        </p>
      </div>

      {submitted ? (
        <div className="mt-8 border-2 border-fcr-orange bg-white p-8">
          <h2 className="font-display text-2xl font-bold uppercase">Enquiry Received (Demo)</h2>
          <p className="mt-2 text-sm text-fcr-coal/75">
            Thank you, {name}. This form is currently in demonstration mode and does not transmit emails until a backend mailer is connected.
          </p>
          <button
            onClick={() => {
              setSubmitted(false);
              setName("");
              setEmail("");
              setPhone("");
              setMessage("");
            }}
            className="mt-5 bg-fcr-ink px-5 py-2.5 font-display text-xs font-bold uppercase tracking-widest text-white hover:bg-fcr-orange"
          >
            Send Another Enquiry
          </button>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="mt-8 space-y-5 border border-fcr-line bg-white p-6 sm:p-8">
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-1 block text-xs font-semibold uppercase">Name *</label>
              <input
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full border border-fcr-line px-3 py-2.5 text-sm outline-none focus:border-fcr-orange"
              />
            </div>
            <div>
              <label className="mb-1 block text-xs font-semibold uppercase">Email *</label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full border border-fcr-line px-3 py-2.5 text-sm outline-none focus:border-fcr-orange"
              />
            </div>
            <div>
              <label className="mb-1 block text-xs font-semibold uppercase">Phone</label>
              <input
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                className="w-full border border-fcr-line px-3 py-2.5 text-sm outline-none focus:border-fcr-orange"
              />
            </div>
            <div>
              <label className="mb-1 block text-xs font-semibold uppercase">Enquiry Type</label>
              <select
                value={type}
                onChange={(e) => setType(e.target.value)}
                className="w-full border border-fcr-line bg-white px-3 py-2.5 text-sm outline-none focus:border-fcr-orange"
              >
                {ENQUIRY_TYPES.map((t) => (
                  <option key={t} value={t}>{t}</option>
                ))}
              </select>
            </div>
          </div>
          <div>
            <label className="mb-1 block text-xs font-semibold uppercase">Message *</label>
            <textarea
              required
              rows={5}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              className="w-full border border-fcr-line px-3 py-2.5 text-sm outline-none focus:border-fcr-orange"
            />
          </div>
          <button
            type="submit"
            className="bg-fcr-orange px-8 py-3 font-display text-sm font-bold uppercase tracking-widest text-white hover:bg-fcr-ink"
          >
            Submit Enquiry
          </button>
        </form>
      )}
    </div>
  );
}
