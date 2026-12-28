"use client";

import { useState } from "react";
import Link from "next/link";
import { formatAUD } from "@/lib/data";
import { useAllProducts, useStore } from "@/lib/store";

export default function AdminPage() {
  const { user, orders, pushToast } = useStore();
  const products = useAllProducts();
  const [tab, setTab] = useState<"overview" | "products" | "orders">("overview");
  const [passcode, setPasscode] = useState("");
  const [unlocked, setUnlocked] = useState(false);

  const isAuthorized = unlocked || user?.role === "admin";

  if (!isAuthorized) {
    return (
      <div className="mx-auto max-w-md px-4 py-16">
        <div className="border-2 border-fcr-ink bg-white p-8">
          <p className="font-display text-xs font-bold uppercase tracking-[0.2em] text-fcr-orange">
            Protected Area
          </p>
          <h1 className="mt-1 font-display text-3xl font-bold uppercase">Admin Dashboard</h1>
          <p className="mt-2 text-xs leading-relaxed text-fcr-coal/70">
            This demonstration admin view is protected by a client-side gate. In production, enforce server-side authentication and role-based access control.
          </p>
          <form
            onSubmit={(e) => {
              e.preventDefault();
              if (passcode.trim().toLowerCase() === "fcr-demo") {
                setUnlocked(true);
                pushToast("Demo admin view unlocked");
              } else {
                pushToast("Invalid demo passcode (use: fcr-demo)");
              }
            }}
            className="mt-5 space-y-3"
          >
            <div>
              <label className="mb-1 block text-xs font-semibold uppercase">Demo Passcode</label>
              <input
                type="password"
                value={passcode}
                onChange={(e) => setPasscode(e.target.value)}
                placeholder="fcr-demo"
                className="w-full border border-fcr-line px-3 py-2.5 text-sm outline-none focus:border-fcr-orange"
              />
            </div>
            <button
              type="submit"
              className="w-full bg-fcr-ink py-3 font-display text-sm font-bold uppercase tracking-widest text-white hover:bg-fcr-orange"
            >
              Unlock Demo Admin
            </button>
          </form>
        </div>
      </div>
    );
  }

  const lowStock = products.filter((p) => p.stock > 0 && p.stock <= 5);
  const outOfStock = products.filter((p) => p.stock <= 0);
  const totalSales = orders.reduce((s, o) => s + o.total, 0);

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-fcr-line pb-5">
        <div>
          <p className="font-display text-xs font-bold uppercase tracking-[0.2em] text-fcr-orange">
            Demonstration Admin Console
          </p>
          <h1 className="font-display text-4xl font-bold uppercase">Firstclass Racing Admin</h1>
        </div>
        <Link
          href="/"
          className="border border-fcr-line px-4 py-2 font-display text-xs font-bold uppercase tracking-widest hover:border-fcr-orange"
        >
          View Storefront
        </Link>
      </div>

      <div className="mt-6 flex gap-2 border-b border-fcr-line">
        {(
          [
            ["overview", "Overview"],
            ["products", `Inventory (${products.length})`],
            ["orders", `Orders (${orders.length})`],
          ] as const
        ).map(([k, label]) => (
          <button
            key={k}
            onClick={() => setTab(k)}
            className={`px-4 py-3 font-display text-sm font-bold uppercase tracking-wider ${
              tab === k ? "border-b-2 border-fcr-orange text-fcr-orange" : "text-fcr-coal/70"
            }`}
          >
            {label}
          </button>
        ))}
      </div>

      {tab === "overview" && (
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <div className="border border-fcr-line bg-white p-5">
            <p className="text-xs font-semibold uppercase text-fcr-coal/60">Total Products</p>
            <p className="mt-1 font-display text-3xl font-bold">{products.length}</p>
          </div>
          <div className="border border-fcr-line bg-white p-5">
            <p className="text-xs font-semibold uppercase text-fcr-coal/60">Low Stock (≤5)</p>
            <p className="mt-1 font-display text-3xl font-bold text-fcr-orange">{lowStock.length}</p>
          </div>
          <div className="border border-fcr-line bg-white p-5">
            <p className="text-xs font-semibold uppercase text-fcr-coal/60">Out of Stock</p>
            <p className="mt-1 font-display text-3xl font-bold text-red-600">{outOfStock.length}</p>
          </div>
          <div className="border border-fcr-line bg-white p-5">
            <p className="text-xs font-semibold uppercase text-fcr-coal/60">Demo Order Volume</p>
            <p className="mt-1 font-display text-3xl font-bold">{formatAUD(totalSales)}</p>
          </div>
        </div>
      )}

      {tab === "products" && (
        <div className="mt-6 overflow-x-auto border border-fcr-line bg-white">
          <table className="w-full text-left text-sm">
            <thead className="bg-fcr-mist font-display text-xs uppercase tracking-wider">
              <tr>
                <th className="px-4 py-3">SKU</th>
                <th className="px-4 py-3">Product</th>
                <th className="px-4 py-3">Brand</th>
                <th className="px-4 py-3">Price</th>
                <th className="px-4 py-3">Stock</th>
              </tr>
            </thead>
            <tbody>
              {products.map((p) => (
                <tr key={p.id} className="border-t border-fcr-line">
                  <td className="px-4 py-2.5 text-xs text-fcr-coal/70">{p.sku}</td>
                  <td className="px-4 py-2.5 font-semibold">{p.name}</td>
                  <td className="px-4 py-2.5">{p.manufacturer}</td>
                  <td className="px-4 py-2.5">{formatAUD(p.price)}</td>
                  <td className={`px-4 py-2.5 font-semibold ${p.stock <= 0 ? "text-red-600" : p.stock <= 5 ? "text-fcr-orange" : "text-green-700"}`}>
                    {p.stock}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {tab === "orders" && (
        <div className="mt-6 overflow-x-auto border border-fcr-line bg-white">
          <table className="w-full text-left text-sm">
            <thead className="bg-fcr-mist font-display text-xs uppercase tracking-wider">
              <tr>
                <th className="px-4 py-3">Order ID</th>
                <th className="px-4 py-3">Date</th>
                <th className="px-4 py-3">Customer</th>
                <th className="px-4 py-3">Total (AUD)</th>
                <th className="px-4 py-3">Status</th>
              </tr>
            </thead>
            <tbody>
              {orders.map((o) => (
                <tr key={o.id} className="border-t border-fcr-line">
                  <td className="px-4 py-2.5 font-semibold">{o.id}</td>
                  <td className="px-4 py-2.5">{o.date}</td>
                  <td className="px-4 py-2.5">{o.customerName}</td>
                  <td className="px-4 py-2.5">{formatAUD(o.total)}</td>
                  <td className="px-4 py-2.5 uppercase text-xs font-semibold">{o.status}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
