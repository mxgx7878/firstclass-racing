"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { formatAUD } from "@/lib/data";
import { useStore } from "@/lib/store";
import { CartIcon, HeartIcon, MinusIcon, PlusIcon, XIcon } from "./Icons";

export default function QuickView() {
  const { quickView, setQuickView, addToCart, toggleWishlist, isWishlisted } = useStore();
  const [qty, setQty] = useState(1);

  useEffect(() => {
    setQty(1);
    if (quickView) {
      const onKey = (e: KeyboardEvent) => e.key === "Escape" && setQuickView(null);
      document.addEventListener("keydown", onKey);
      return () => document.removeEventListener("keydown", onKey);
    }
  }, [quickView, setQuickView]);

  if (!quickView) return null;
  const outOfStock = quickView.stock <= 0;

  return (
    <div className="fixed inset-0 z-[80] flex items-center justify-center p-4">
      <div
        className="absolute inset-0 animate-fade-in bg-fcr-ink/70"
        onClick={() => setQuickView(null)}
      />
      <div className="relative grid w-full max-w-3xl animate-fade-up overflow-hidden bg-white shadow-pop md:grid-cols-2">
        <button
          onClick={() => setQuickView(null)}
          aria-label="Close quick view"
          className="absolute right-3 top-3 z-10 flex h-9 w-9 items-center justify-center bg-white text-fcr-ink shadow hover:text-fcr-orange"
        >
          <XIcon className="h-5 w-5" />
        </button>

        <div className="relative aspect-[4/3] bg-fcr-mist md:aspect-auto md:min-h-[380px]">
          <Image
            src={quickView.image}
            alt={quickView.name}
            fill
            sizes="(max-width: 768px) 100vw, 50vw"
            className="object-cover"
          />
          <span className="absolute left-3 top-3 bg-white/90 px-2 py-0.5 font-display text-[10px] font-bold uppercase tracking-wider text-fcr-coal">
            Demo product
          </span>
        </div>

        <div className="flex flex-col p-6">
          <span className="text-xs font-semibold uppercase tracking-wider text-fcr-coal/60">
            {quickView.manufacturer}
          </span>
          <h3 className="mt-1 font-display text-2xl font-bold leading-tight">{quickView.name}</h3>
          <p className="mt-1 text-xs uppercase tracking-wide text-fcr-coal/50">
            SKU: {quickView.sku} · Part #: {quickView.partNumber}
          </p>
          <div className="mt-3 flex items-baseline gap-2">
            <span className="font-display text-2xl font-bold">{formatAUD(quickView.price)}</span>
            {quickView.compareAtPrice && (
              <span className="text-sm text-fcr-coal/50 line-through">
                {formatAUD(quickView.compareAtPrice)}
              </span>
            )}
          </div>
          <p className="mt-1 text-xs text-fcr-coal/60">Includes GST. Demo pricing.</p>
          <p className="mt-3 line-clamp-3 text-sm leading-relaxed text-fcr-coal">
            {quickView.shortDesc}
          </p>
          <p className={`mt-2 text-xs font-semibold uppercase tracking-wide ${outOfStock ? "text-red-600" : "text-green-700"}`}>
            {outOfStock ? "Out of stock" : "In stock"}
          </p>

          <div className="mt-5 flex items-center gap-2">
            <div className="flex items-center border border-fcr-line">
              <button
                onClick={() => setQty((q) => Math.max(1, q - 1))}
                aria-label="Decrease quantity"
                className="flex h-11 w-10 items-center justify-center hover:text-fcr-orange"
              >
                <MinusIcon className="h-4 w-4" />
              </button>
              <span className="w-10 text-center font-semibold">{qty}</span>
              <button
                onClick={() => setQty((q) => q + 1)}
                aria-label="Increase quantity"
                className="flex h-11 w-10 items-center justify-center hover:text-fcr-orange"
              >
                <PlusIcon className="h-4 w-4" />
              </button>
            </div>
            <button
              onClick={() => {
                addToCart(quickView.id, qty);
                setQuickView(null);
              }}
              disabled={outOfStock}
              className="flex flex-1 items-center justify-center gap-2 bg-fcr-orange py-3 font-display text-sm font-bold uppercase tracking-widest text-white transition-colors hover:bg-fcr-ink disabled:cursor-not-allowed disabled:bg-fcr-coal/40"
            >
              <CartIcon className="h-4 w-4" /> Add to Cart
            </button>
            <button
              onClick={() => toggleWishlist(quickView.id)}
              aria-label="Toggle wishlist"
              className={`flex h-11 w-11 items-center justify-center border transition-colors ${
                isWishlisted(quickView.id)
                  ? "border-fcr-orange bg-fcr-orange text-white"
                  : "border-fcr-line text-fcr-coal hover:border-fcr-orange hover:text-fcr-orange"
              }`}
            >
              <HeartIcon className="h-5 w-5" />
            </button>
          </div>

          <Link
            href={`/product/${quickView.slug}`}
            onClick={() => setQuickView(null)}
            className="mt-4 text-center font-display text-xs font-bold uppercase tracking-widest text-fcr-coal hover:text-fcr-orange"
          >
            View full product details
          </Link>
        </div>
      </div>
    </div>
  );
}
