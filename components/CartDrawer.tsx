"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { formatAUD } from "@/lib/data";
import { useAllProducts, useStore } from "@/lib/store";
import { ArrowRightIcon, CartIcon, MinusIcon, PlusIcon, TrashIcon, XIcon } from "./Icons";

export default function CartDrawer() {
  const {
    cart,
    cartOpen,
    setCartOpen,
    setQty,
    removeFromCart,
    subtotal,
    discount,
    discountCode,
    applyDiscount,
    shipping,
    total,
    gstIncluded,
  } = useStore();
  const products = useAllProducts();
  const [code, setCode] = useState("");

  const items = cart
    .map((i) => ({ ...i, product: products.find((p) => p.id === i.productId) }))
    .filter((i) => i.product);

  return (
    <>
      {cartOpen && (
        <div className="fixed inset-0 z-[70]">
          <div
            className="absolute inset-0 animate-fade-in bg-fcr-ink/60"
            onClick={() => setCartOpen(false)}
          />
          <aside className="absolute inset-y-0 right-0 flex w-full max-w-md animate-slide-in-right flex-col bg-white shadow-pop">
            {/* Header */}
            <div className="flex items-center justify-between border-b border-fcr-line px-5 py-4">
              <h2 className="flex items-center gap-2 font-display text-lg font-bold uppercase tracking-wide">
                <CartIcon className="h-5 w-5 text-fcr-orange" /> Your Cart
              </h2>
              <button
                onClick={() => setCartOpen(false)}
                aria-label="Close cart"
                className="flex h-9 w-9 items-center justify-center text-fcr-ink hover:text-fcr-orange"
              >
                <XIcon className="h-5 w-5" />
              </button>
            </div>

            {items.length === 0 ? (
              <div className="flex flex-1 flex-col items-center justify-center gap-3 px-6 text-center">
                <CartIcon className="h-12 w-12 text-fcr-line" />
                <p className="font-display text-lg font-bold uppercase">Your cart is empty</p>
                <p className="text-sm text-fcr-coal/70">
                  Browse the catalogue and add some performance to your kart.
                </p>
                <button
                  onClick={() => setCartOpen(false)}
                  className="mt-2 bg-fcr-orange px-6 py-3 font-display text-sm font-bold uppercase tracking-widest text-white hover:bg-fcr-ink"
                >
                  Continue Shopping
                </button>
              </div>
            ) : (
              <>
                {/* Items */}
                <ul className="flex-1 divide-y divide-fcr-line overflow-y-auto px-5">
                  {items.map((i) => (
                    <li key={`${i.productId}-${i.variant ?? ""}`} className="flex gap-3 py-4">
                      <Link
                        href={`/product/${i.product!.slug}`}
                        onClick={() => setCartOpen(false)}
                        className="relative h-20 w-24 shrink-0 overflow-hidden bg-fcr-mist"
                      >
                        <Image
                          src={i.product!.image}
                          alt={i.product!.name}
                          fill
                          sizes="96px"
                          className="object-cover"
                        />
                      </Link>
                      <div className="min-w-0 flex-1">
                        <Link
                          href={`/product/${i.product!.slug}`}
                          onClick={() => setCartOpen(false)}
                          className="line-clamp-2 font-display text-sm font-bold leading-tight hover:text-fcr-orange"
                        >
                          {i.product!.name}
                        </Link>
                        {i.variant && (
                          <p className="mt-0.5 text-xs text-fcr-coal/60">{i.variant}</p>
                        )}
                        <div className="mt-2 flex items-center justify-between">
                          <div className="flex items-center border border-fcr-line">
                            <button
                              onClick={() => setQty(i.productId, i.qty - 1, i.variant)}
                              aria-label="Decrease quantity"
                              className="flex h-7 w-7 items-center justify-center hover:text-fcr-orange"
                            >
                              <MinusIcon className="h-3.5 w-3.5" />
                            </button>
                            <span className="w-8 text-center text-sm font-semibold">{i.qty}</span>
                            <button
                              onClick={() => setQty(i.productId, i.qty + 1, i.variant)}
                              aria-label="Increase quantity"
                              className="flex h-7 w-7 items-center justify-center hover:text-fcr-orange"
                            >
                              <PlusIcon className="h-3.5 w-3.5" />
                            </button>
                          </div>
                          <span className="font-display text-sm font-bold">
                            {formatAUD(i.product!.price * i.qty)}
                          </span>
                        </div>
                      </div>
                      <button
                        onClick={() => removeFromCart(i.productId, i.variant)}
                        aria-label="Remove item"
                        className="self-start text-fcr-coal/50 hover:text-red-600"
                      >
                        <TrashIcon className="h-4 w-4" />
                      </button>
                    </li>
                  ))}
                </ul>

                {/* Summary */}
                <div className="border-t border-fcr-line px-5 py-4">
                  <form
                    onSubmit={(e) => {
                      e.preventDefault();
                      if (code.trim()) applyDiscount(code);
                    }}
                    className="mb-3 flex"
                  >
                    <input
                      value={code}
                      onChange={(e) => setCode(e.target.value)}
                      placeholder="Discount code (try DEMO10)"
                      className="min-w-0 flex-1 border border-fcr-line px-3 py-2 text-sm outline-none placeholder:text-fcr-coal/50"
                      aria-label="Discount code"
                    />
                    <button
                      type="submit"
                      className="shrink-0 border border-fcr-ink bg-fcr-ink px-4 font-display text-xs font-bold uppercase tracking-widest text-white hover:bg-fcr-orange hover:border-fcr-orange"
                    >
                      Apply
                    </button>
                  </form>

                  <dl className="space-y-1.5 text-sm">
                    <div className="flex justify-between">
                      <dt className="text-fcr-coal/70">Subtotal</dt>
                      <dd className="font-semibold">{formatAUD(subtotal)}</dd>
                    </div>
                    {discount > 0 && (
                      <div className="flex justify-between text-green-700">
                        <dt>Discount ({discountCode})</dt>
                        <dd className="font-semibold">−{formatAUD(discount)}</dd>
                      </div>
                    )}
                    <div className="flex justify-between">
                      <dt className="text-fcr-coal/70">Shipping</dt>
                      <dd className="font-semibold">
                        {shipping > 0 ? formatAUD(shipping) : "Calculated at checkout"}
                      </dd>
                    </div>
                    <div className="flex justify-between border-t border-fcr-line pt-2 font-display text-base font-bold">
                      <dt>Total (AUD)</dt>
                      <dd>{formatAUD(total)}</dd>
                    </div>
                    <p className="text-right text-xs text-fcr-coal/60">
                      Includes {formatAUD(gstIncluded)} GST
                    </p>
                  </dl>

                  <Link
                    href="/checkout"
                    onClick={() => setCartOpen(false)}
                    className="mt-4 flex items-center justify-center gap-2 bg-fcr-orange py-3.5 font-display text-base font-bold uppercase tracking-widest text-white transition-colors hover:bg-fcr-ink"
                  >
                    Proceed to Checkout <ArrowRightIcon className="h-4 w-4" />
                  </Link>
                  <button
                    onClick={() => setCartOpen(false)}
                    className="mt-2 w-full py-2 text-center font-display text-xs font-bold uppercase tracking-widest text-fcr-coal hover:text-fcr-orange"
                  >
                    Continue Shopping
                  </button>
                </div>
              </>
            )}
          </aside>
        </div>
      )}
    </>
  );
}
