"use client";

import Image from "next/image";
import Link from "next/link";
import { formatAUD, Product } from "@/lib/data";
import { useStore } from "@/lib/store";
import { CartIcon, EyeIcon, HeartIcon } from "./Icons";

export default function ProductCard({ product }: { product: Product }) {
  const { addToCart, toggleWishlist, isWishlisted, setQuickView } = useStore();
  const wished = isWishlisted(product.id);
  const outOfStock = product.stock <= 0;
  const discountPct = product.compareAtPrice
    ? Math.round((1 - product.price / product.compareAtPrice) * 100)
    : 0;

  return (
    <article className="product-card group relative flex h-full flex-col border border-fcr-line bg-white transition-shadow duration-300 hover:shadow-card">
      {/* Image */}
      <div className="relative overflow-hidden bg-fcr-mist">
        <Link href={`/product/${product.slug}`} aria-label={product.name}>
          <div className="relative aspect-[4/3]">
            <Image
              src={product.image}
              alt={product.name}
              fill
              sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 20vw"
              className="product-img object-cover"
            />
          </div>
        </Link>

        {/* Badges */}
        <div className="absolute left-2 top-2 flex flex-col gap-1">
          {product.badge === "new" && (
            <span className="bg-fcr-ink px-2 py-0.5 font-display text-[11px] font-bold uppercase tracking-wider text-white">
              New
            </span>
          )}
          {product.badge === "sale" && discountPct > 0 && (
            <span className="bg-fcr-orange px-2 py-0.5 font-display text-[11px] font-bold uppercase tracking-wider text-white">
              Save {discountPct}%
            </span>
          )}
          <span className="bg-white/90 px-2 py-0.5 font-display text-[10px] font-bold uppercase tracking-wider text-fcr-coal">
            Demo
          </span>
        </div>

        {/* Wishlist */}
        <button
          onClick={() => toggleWishlist(product.id)}
          aria-label={wished ? "Remove from wishlist" : "Add to wishlist"}
          className={`absolute right-2 top-2 flex h-8 w-8 items-center justify-center border transition-colors ${
            wished
              ? "border-fcr-orange bg-fcr-orange text-white"
              : "border-fcr-line bg-white text-fcr-coal hover:border-fcr-orange hover:text-fcr-orange"
          }`}
        >
          <HeartIcon className="h-4 w-4" />
        </button>

        {/* Quick view */}
        <button
          onClick={() => setQuickView(product)}
          className="absolute inset-x-0 bottom-0 flex translate-y-full items-center justify-center gap-2 bg-fcr-ink/90 py-2 font-display text-xs font-bold uppercase tracking-widest text-white transition-transform duration-300 group-hover:translate-y-0"
        >
          <EyeIcon className="h-4 w-4" /> Quick View
        </button>
      </div>

      {/* Info */}
      <div className="flex flex-1 flex-col gap-1 p-3">
        <span className="text-[11px] font-semibold uppercase tracking-wider text-fcr-coal/70">
          {product.manufacturer}
        </span>
        <Link
          href={`/product/${product.slug}`}
          className="line-clamp-2 min-h-[2.5rem] font-display text-[15px] font-bold leading-tight text-fcr-ink hover:text-fcr-orange"
        >
          {product.name}
        </Link>
        <span className="text-[11px] uppercase tracking-wide text-fcr-coal/50">
          SKU: {product.sku}
        </span>

        <div className="mt-auto pt-2">
          <div className="flex items-baseline gap-2">
            <span className="font-display text-lg font-bold text-fcr-ink">
              {formatAUD(product.price)}
            </span>
            {product.compareAtPrice && (
              <span className="text-sm text-fcr-coal/50 line-through">
                {formatAUD(product.compareAtPrice)}
              </span>
            )}
          </div>
          <span
            className={`text-[11px] font-semibold uppercase tracking-wide ${
              outOfStock ? "text-red-600" : "text-green-700"
            }`}
          >
            {outOfStock ? "Out of stock" : product.stock <= 5 ? `Only ${product.stock} left` : "In stock"}
          </span>

          <button
            onClick={() => addToCart(product.id)}
            disabled={outOfStock}
            className="mt-2 flex w-full items-center justify-center gap-2 bg-fcr-ink py-2.5 font-display text-sm font-bold uppercase tracking-widest text-white transition-colors hover:bg-fcr-orange disabled:cursor-not-allowed disabled:bg-fcr-coal/40"
          >
            <CartIcon className="h-4 w-4" />
            {outOfStock ? "Out of Stock" : "Add to Cart"}
          </button>
        </div>
      </div>
    </article>
  );
}
