"use client";

import Link from "next/link";
import { useState } from "react";
import { formatAUD } from "@/lib/data";
import { useStore } from "@/lib/store";

export default function AccountPage() {
  const { user, login, logout, orders, pushToast } = useStore();
  const [mode, setMode] = useState<"login" | "register">("login");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  if (!user) {
    return (
      <div className="mx-auto max-w-md px-4 py-14">
        <div className="border border-fcr-line bg-white p-8">
          <p className="font-display text-xs font-bold uppercase tracking-[0.2em] text-fcr-orange">
            Demo Account Portal
          </p>
          <h1 className="mt-1 font-display text-3xl font-bold uppercase">
            {mode === "login" ? "Sign In" : "Create Account"}
          </h1>
          <p className="mt-2 text-xs text-fcr-coal/60">
            Local demonstration session only. No password is stored or sent to a server.
          </p>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              if (!email.includes("@")) {
                pushToast("Enter a valid email address");
                return;
              }
              login({
                name: name.trim() || email.split("@")[0],
                email: email.trim(),
                role: email.toLowerCase().includes("admin") ? "admin" : "customer",
              });
            }}
            className="mt-6 space-y-4"
          >
            {mode === "register" && (
              <div>
                <label className="mb-1 block text-xs font-semibold uppercase">Full Name</label>
                <input
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full border border-fcr-line px-3 py-2.5 text-sm outline-none focus:border-fcr-orange"
                />
              </div>
            )}
            <div>
              <label className="mb-1 block text-xs font-semibold uppercase">Email Address</label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="driver@example.com"
                className="w-full border border-fcr-line px-3 py-2.5 text-sm outline-none focus:border-fcr-orange"
              />
            </div>
            <div>
              <label className="mb-1 block text-xs font-semibold uppercase">Password</label>
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full border border-fcr-line px-3 py-2.5 text-sm outline-none focus:border-fcr-orange"
              />
            </div>
            <button
              type="submit"
              className="w-full bg-fcr-orange py-3 font-display text-sm font-bold uppercase tracking-widest text-white hover:bg-fcr-ink"
            >
              {mode === "login" ? "Sign In" : "Create Account"}
            </button>
          </form>

          <button
            onClick={() => setMode(mode === "login" ? "register" : "login")}
            className="mt-4 block w-full text-center text-xs font-semibold uppercase tracking-wider text-fcr-coal/70 hover:text-fcr-orange"
          >
            {mode === "login" ? "Need an account? Register" : "Already have an account? Sign in"}
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-fcr-line pb-5">
        <div>
          <p className="font-display text-xs font-bold uppercase tracking-[0.2em] text-fcr-orange">
            Customer Dashboard (Demo)
          </p>
          <h1 className="font-display text-4xl font-bold uppercase">{user.name}</h1>
          <p className="text-sm text-fcr-coal/70">{user.email}</p>
        </div>
        <div className="flex gap-3">
          {user.role === "admin" && (
            <Link
              href="/admin"
              className="bg-fcr-ink px-4 py-2.5 font-display text-xs font-bold uppercase tracking-widest text-white hover:bg-fcr-orange"
            >
              Admin Dashboard
            </Link>
          )}
          <button
            onClick={logout}
            className="border border-fcr-line px-4 py-2.5 font-display text-xs font-bold uppercase tracking-widest hover:border-fcr-orange"
          >
            Sign Out
          </button>
        </div>
      </div>

      <section className="mt-8">
        <h2 className="font-display text-2xl font-bold uppercase">Order History</h2>
        {orders.length === 0 ? (
          <div className="mt-4 border border-fcr-line bg-white p-8 text-sm text-fcr-coal/70">
            No demo orders recorded yet.{" "}
            <Link href="/shop/kart" className="font-semibold text-fcr-orange hover:underline">
              Browse products
            </Link>
          </div>
        ) : (
          <div className="mt-4 overflow-x-auto border border-fcr-line bg-white">
            <table className="w-full text-left text-sm">
              <thead className="bg-fcr-mist font-display text-xs uppercase tracking-wider">
                <tr>
                  <th className="px-4 py-3">Order ID</th>
                  <th className="px-4 py-3">Date</th>
                  <th className="px-4 py-3">Items</th>
                  <th className="px-4 py-3">Total (AUD)</th>
                  <th className="px-4 py-3">Status</th>
                </tr>
              </thead>
              <tbody>
                {orders.map((o) => (
                  <tr key={o.id} className="border-t border-fcr-line">
                    <td className="px-4 py-3 font-semibold">{o.id}</td>
                    <td className="px-4 py-3">{o.date}</td>
                    <td className="px-4 py-3">{o.items.reduce((s, i) => s + i.qty, 0)}</td>
                    <td className="px-4 py-3 font-semibold">{formatAUD(o.total)}</td>
                    <td className="px-4 py-3">
                      <span className="bg-fcr-mist px-2 py-0.5 text-xs font-semibold uppercase">
                        {o.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>
    </div>
  );
}
