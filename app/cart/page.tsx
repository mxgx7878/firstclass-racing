"use client";

import Image from "next/image";
import Link from "next/link";
import { useMemo, useState } from "react";
import { formatAUD, Product } from "@/lib/data";
import { useAllProducts, useStore } from "@/lib/store";
import { MinusIcon, PlusIcon, TrashIcon } from "@/components/Icons";

export default function CartPage() {
  const {
    cart,
    subtotal,
    discount,
    discountCode,
    applyDiscount,
    gstIncluded,
    total,
    setQty,
    removeFromCart,
    shipping,
  } = useStore();
  const allProducts = useAllProducts();
  const [code, setCode] = useState("");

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

  if (cartDetails.length === 0) {
    return (
      <div className="mx-auto max-w-4xl px-4 py-20 text-center">
        <h1 className="font-display text-4xl font-bold uppercase">Your Cart is Empty</h1>
        <p className="mt-3 text-sm text-fcr-coal/70">
          Browse our demonstration karting catalogue to add products.
        </p>
        <Link
          href="/shop/kart"
          className="mt-6 inline-block bg-fcr-orange px-6 py-3 font-display text-sm font-bold uppercase tracking-widest text-white hover:bg-fcr-ink"
        >
          Shop Catalogue
        </Link>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <h1 className="font-display text-4xl font-bold uppercase tracking-tight">Shopping Cart</h1>
      <p className="mt-1 text-xs font-semibold uppercase tracking-wider text-fcr-coal/50">
        Demonstration cart — prices and stock are sample data
      </p>

      <div className="mt-8 grid gap-8 lg:grid-cols-[1fr_360px]">
        <div className="space-y-3">
          {cartDetails.map(({ product, qty }) => (
            <div key={product.id} className="flex gap-4 border border-fcr-line bg-white p-4">
              <Link
                href={`/product/${product.slug}`}
                className="relative h-24 w-28 shrink-0 overflow-hidden bg-fcr-mist"
              >
                <Image src={product.image} alt={product.name} fill className="object-cover" />
              </Link>
              <div className="flex min-w-0 flex-1 flex-col">
                <span className="text-[11px] font-semibold uppercase tracking-wider text-fcr-coal/60">
                  {product.manufacturer}
                </span>
                <Link
                  href={`/product/${product.slug}`}
                  className="font-display text-lg font-bold leading-tight hover:text-fcr-orange"
                >
                  {product.name}
                </Link>
                <span className="text-xs text-fcr-coal/50">SKU: {product.sku}</span>
                <div className="mt-auto flex flex-wrap items-center gap-4 pt-3">
                  <div className="flex items-center border border-fcr-line">
                    <button
                      onClick={() => setQty(product.id, qty - 1)}
                      aria-label="Decrease quantity"
                      className="flex h-8 w-8 items-center justify-center hover:bg-fcr-mist"
                    >
                      <MinusIcon className="h-3.5 w-3.5" />
                    </button>
                    <span className="w-8 text-center text-sm font-bold">{qty}</span>
                    <button
                      onClick={() => setQty(product.id, qty + 1)}
                      aria-label="Increase quantity"
                      className="flex h-8 w-8 items-center justify-center hover:bg-fcr-mist"
                    >
                      <PlusIcon className="h-3.5 w-3.5" />
                    </button>
                  </div>
                  <span className="font-display text-lg font-bold">
                    {formatAUD(product.price * qty)}
                  </span>
                  <button
                    onClick={() => removeFromCart(product.id)}
                    className="ml-auto flex items-center gap-1 text-xs font-semibold uppercase text-fcr-coal/60 hover:text-red-600"
                  >
                    <TrashIcon className="h-4 w-4" /> Remove
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        <aside className="h-fit border border-fcr-line bg-white p-6">
          <h2 className="font-display text-xl font-bold uppercase">Order Summary</h2>
          <form
            onSubmit={(e) => {
              e.preventDefault();
              applyDiscount(code);
              setCode("");
            }}
            className="mt-4 flex gap-2"
          >
            <input
              type="text"
              value={code}
              onChange={(e) => setCode(e.target.value)}
              placeholder="Discount code (e.g. DEMO10)"
              className="flex-1 border border-fcr-line px-3 py-2 text-sm outline-none"
            />
            <button
              type="submit"
              className="bg-fcr-ink px-4 font-display text-xs font-bold uppercase tracking-widest text-white hover:bg-fcr-orange"
            >
              Apply
            </button>
          </form>
          {discountCode && (
            <div className="mt-2 flex items-center justify-between text-xs text-green-700">
              <span>Code {discountCode} applied</span>
              <button onClick={() => applyDiscount("")} className="underline">Remove</button>
            </div>
          )}

          <dl className="mt-5 space-y-2 border-t border-fcr-line pt-4 text-sm">
            <div className="flex justify-between">
              <dt className="text-fcr-coal/70">Subtotal</dt>
              <dd className="font-semibold">{formatAUD(subtotal)}</dd>
            </div>
            {discount > 0 && (
              <div className="flex justify-between text-green-700">
                <dt>Discount</dt>
                <dd>-{formatAUD(discount)}</dd>
              </div>
            )}
            <div className="flex justify-between">
              <dt className="text-fcr-coal/70">Estimated Shipping</dt>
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

          <Link
            href="/checkout"
            className="mt-6 block w-full bg-fcr-orange py-3.5 text-center font-display text-sm font-bold uppercase tracking-widest text-white hover:bg-fcr-ink"
          >
            Proceed to Checkout
          </Link>
          <Link
            href="/shop/kart"
            className="mt-3 block text-center text-xs font-semibold uppercase tracking-wider text-fcr-coal/70 hover:text-fcr-orange"
          >
            Continue Shopping
          </Link>
        </aside>
      </div>
    </div>
  );
}
