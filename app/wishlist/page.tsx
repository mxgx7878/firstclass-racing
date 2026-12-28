"use client";

import Link from "next/link";
import ProductCard from "@/components/ProductCard";
import { useAllProducts, useStore } from "@/lib/store";

export default function WishlistPage() {
  const { wishlist } = useStore();
  const allProducts = useAllProducts();
  const items = allProducts.filter((p) => wishlist.includes(p.id));

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <h1 className="font-display text-4xl font-bold uppercase tracking-tight">Wishlist</h1>
      <p className="mt-1 text-sm text-fcr-coal/70">
        {items.length} saved item{items.length === 1 ? "" : "s"}
      </p>

      {items.length === 0 ? (
        <div className="mt-8 border border-fcr-line bg-white px-6 py-16 text-center">
          <p className="font-display text-xl font-bold uppercase">Your wishlist is empty</p>
          <p className="mt-2 text-sm text-fcr-coal/70">
            Tap the heart icon on any product to save it here.
          </p>
          <Link
            href="/shop/kart"
            className="mt-5 inline-block bg-fcr-orange px-6 py-3 font-display text-sm font-bold uppercase tracking-widest text-white hover:bg-fcr-ink"
          >
            Browse Catalogue
          </Link>
        </div>
      ) : (
        <div className="mt-6 grid grid-cols-2 gap-3 md:grid-cols-3 md:gap-4 lg:grid-cols-4 xl:grid-cols-5">
          {items.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      )}
    </div>
  );
}
