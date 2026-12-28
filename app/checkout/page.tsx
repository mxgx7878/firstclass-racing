"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { formatAUD, Product, SHIPPING_METHODS } from "@/lib/data";
import { useAllProducts, useStore } from "@/lib/store";
import { ShieldIcon } from "@/components/Icons";

export default function CheckoutPage() {
  const {
    cart,
    subtotal,
    discount,
    gstIncluded,
    total,
    shipping,
    setShipping,
    placeOrder,
    clearCart,
    user,
  } = useStore();
  const allProducts = useAllProducts();

  const cartDetails = useMemo(
    () =>
      cart
        .map((item) => {
          const product = allProducts.find((p) => p.id === item.productId);
          return product ? { product, qty: item.qty } : null;
        })
        .filter((x): x is { product: Product; qty: number } => Boolean(x)),
    [cart, allProducts]
  );

  const [name, setName] = useState(user?.name ?? "");
  const [email, setEmail] = useState(user?.email ?? "");
  const [phone, setPhone] = useState("");
  const [address, setAddress] = useState("");
  const [city, setCity] = useState("");
  const [state, setState] = useState("VIC");
  const [postcode, setPostcode] = useState("");
  const [methodId, setMethodId] = useState(SHIPPING_METHODS[0].id);
  const [orderId, setOrderId] = useState<string | null>(null);

  if (orderId) {
    return (
      <div className="mx-auto max-w-2xl px-4 py-16 text-center">
        <div className="border-2 border-fcr-orange bg-white p-8">
          <p className="font-display text-xs font-bold uppercase tracking-[0.2em] text-fcr-orange">
            Sandbox / Test Mode
          </p>
          <h1 className="mt-2 font-display text-3xl font-bold uppercase">
            Demo Order Recorded
          </h1>
          <p className="mt-3 text-sm text-fcr-coal/80">
            Reference: <strong>{orderId}</strong>. No payment was processed and no real order has been placed. Connect a live payment provider (Stripe, PayPal, or Afterpay) to enable real transactions.
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <Link
              href="/account"
              className="bg-fcr-ink px-6 py-3 font-display text-xs font-bold uppercase tracking-widest text-white hover:bg-fcr-orange"
            >
              View Demo Orders
            </Link>
            <Link
              href="/"
              className="border border-fcr-line px-6 py-3 font-display text-xs font-bold uppercase tracking-widest hover:border-fcr-orange"
            >
              Back to Home
            </Link>
          </div>
        </div>
      </div>
    );
  }

  if (cartDetails.length === 0) {
    return (
      <div className="mx-auto max-w-2xl px-4 py-20 text-center">
        <h1 className="font-display text-3xl font-bold uppercase">Checkout</h1>
        <p className="mt-3 text-sm text-fcr-coal/70">Your cart is empty.</p>
        <Link
          href="/shop/kart"
          className="mt-6 inline-block bg-fcr-orange px-6 py-3 font-display text-sm font-bold uppercase tracking-widest text-white"
        >
          Shop Catalogue
        </Link>
      </div>
    );
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const id = `DEMO-${Date.now().toString().slice(-6)}`;
    placeOrder({
      id,
      email,
      customerName: name,
      date: new Date().toISOString().slice(0, 10),
      total,
      status: "Demo (No Payment)",
      items: cartDetails.map(({ product, qty }) => ({
        name: product.name,
        qty,
        price: product.price,
      })),
      shippingMethod: SHIPPING_METHODS.find((m) => m.id === methodId)?.name ?? "Standard",
    });
    clearCart();
    setOrderId(id);
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="mb-6 border-l-4 border-fcr-orange bg-fcr-mist p-4 text-sm">
        <strong>Sandbox / Test Mode:</strong> This checkout demonstrates the order flow using local browser storage. No real payments are processed.
      </div>

      <h1 className="font-display text-4xl font-bold uppercase tracking-tight">Checkout</h1>

      <form onSubmit={handleSubmit} className="mt-8 grid gap-8 lg:grid-cols-[1fr_380px]">
        <div className="space-y-6">
          <section className="border border-fcr-line bg-white p-6">
            <h2 className="font-display text-xl font-bold uppercase">Contact Details</h2>
            <div className="mt-4 grid gap-4 sm:grid-cols-2">
              <div className="sm:col-span-2">
                <label className="mb-1 block text-xs font-semibold uppercase">Full Name *</label>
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
            </div>
          </section>

          <section className="border border-fcr-line bg-white p-6">
            <h2 className="font-display text-xl font-bold uppercase">Shipping Address</h2>
            <div className="mt-4 grid gap-4 sm:grid-cols-2">
              <div className="sm:col-span-2">
                <label className="mb-1 block text-xs font-semibold uppercase">Street Address *</label>
                <input
                  required
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  className="w-full border border-fcr-line px-3 py-2.5 text-sm outline-none focus:border-fcr-orange"
                />
              </div>
              <div>
                <label className="mb-1 block text-xs font-semibold uppercase">Suburb / City *</label>
                <input
                  required
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  className="w-full border border-fcr-line px-3 py-2.5 text-sm outline-none focus:border-fcr-orange"
                />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="mb-1 block text-xs font-semibold uppercase">State</label>
                  <select
                    value={state}
                    onChange={(e) => setState(e.target.value)}
                    className="w-full border border-fcr-line bg-white px-2 py-2.5 text-sm outline-none"
                  >
                    {["NSW", "VIC", "QLD", "WA", "SA", "TAS", "ACT", "NT"].map((s) => (
                      <option key={s} value={s}>{s}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="mb-1 block text-xs font-semibold uppercase">Postcode *</label>
                  <input
                    required
                    value={postcode}
                    onChange={(e) => setPostcode(e.target.value)}
                    className="w-full border border-fcr-line px-3 py-2.5 text-sm outline-none focus:border-fcr-orange"
                  />
                </div>
              </div>
            </div>
          </section>

          <section className="border border-fcr-line bg-white p-6">
            <h2 className="font-display text-xl font-bold uppercase">Shipping Method</h2>
            <div className="mt-4 space-y-2">
              {SHIPPING_METHODS.map((m) => (
                <label
                  key={m.id}
                  className={`flex cursor-pointer items-center justify-between border p-3 ${
                    methodId === m.id ? "border-fcr-orange bg-fcr-mist" : "border-fcr-line"
                  }`}
                >
                  <span className="flex items-center gap-2 text-sm">
                    <input
                      type="radio"
                      name="shipping"
                      checked={methodId === m.id}
                      onChange={() => {
                        setMethodId(m.id);
                        setShipping(m.price);
                      }}
                      className="accent-[#FF5500]"
                    />
                    <span className="font-semibold">{m.name}</span>
                  </span>
                  <span className="font-display text-sm font-bold">{formatAUD(m.price)}</span>
                </label>
              ))}
            </div>
          </section>
        </div>

        <aside className="h-fit border border-fcr-line bg-white p-6">
          <h2 className="font-display text-xl font-bold uppercase">Order Summary</h2>
          <ul className="mt-4 space-y-2 border-b border-fcr-line pb-4 text-sm">
            {cartDetails.map(({ product, qty }) => (
              <li key={product.id} className="flex justify-between gap-2">
                <span className="truncate">
                  {qty}× {product.name}
                </span>
                <span className="shrink-0 font-semibold">{formatAUD(product.price * qty)}</span>
              </li>
            ))}
          </ul>
          <dl className="mt-4 space-y-2 text-sm">
            <div className="flex justify-between">
              <dt className="text-fcr-coal/70">Subtotal</dt>
              <dd>{formatAUD(subtotal)}</dd>
            </div>
            {discount > 0 && (
              <div className="flex justify-between text-green-700">
                <dt>Discount</dt>
                <dd>-{formatAUD(discount)}</dd>
              </div>
            )}
            <div className="flex justify-between">
              <dt className="text-fcr-coal/70">Shipping</dt>
              <dd>{formatAUD(shipping)}</dd>
            </div>
            <div className="flex justify-between text-xs text-fcr-coal/60">
              <dt>Includes GST (10%)</dt>
              <dd>{formatAUD(gstIncluded)}</dd>
            </div>
            <div className="flex justify-between border-t border-fcr-line pt-3 font-display text-xl font-bold">
              <dt>Total (AUD)</dt>
              <dd>{formatAUD(total)}</dd>
            </div>
          </dl>

          <button
            type="submit"
            className="mt-6 flex w-full items-center justify-center gap-2 bg-fcr-orange py-3.5 font-display text-sm font-bold uppercase tracking-widest text-white hover:bg-fcr-ink"
          >
            <ShieldIcon className="h-4 w-4" />
            Record Demo Order (No Charge)
          </button>
          <p className="mt-3 text-center text-[11px] text-fcr-coal/60">
            Payment gateway integration (Stripe, PayPal, Apple Pay, Google Pay, Afterpay) ready to connect when live credentials are supplied.
          </p>
        </aside>
      </form>
    </div>
  );
}
