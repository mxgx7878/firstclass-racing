"use client";

import { useSearchParams } from "next/navigation";
import { Suspense, useMemo } from "react";
import ProductCard from "@/components/ProductCard";
import { useAllProducts } from "@/lib/store";

function SearchResults() {
  const params = useSearchParams();
  const q = (params.get("q") ?? "").trim();
  const cat = params.get("category") ?? "";
  const allProducts = useAllProducts();

  const results = useMemo(() => {
    const query = q.toLowerCase();
    return allProducts.filter((p) => {
      if (cat && p.category !== cat) return false;
      if (!query) return true;
      return (
        p.name.toLowerCase().includes(query) ||
        p.manufacturer.toLowerCase().includes(query) ||
        p.sku.toLowerCase().includes(query) ||
        p.partNumber.toLowerCase().includes(query) ||
        p.shortDesc.toLowerCase().includes(query)
      );
    });
  }, [allProducts, q, cat]);

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <h1 className="font-display text-4xl font-bold uppercase tracking-tight">
        {q ? `Search: "${q}"` : "Search Catalogue"}
      </h1>
      <p className="mt-2 text-sm text-fcr-coal/70">
        {results.length} matching product{results.length === 1 ? "" : "s"}
      </p>
      {results.length === 0 ? (
        <div className="mt-8 border border-fcr-line bg-white px-6 py-16 text-center">
          <p className="font-display text-xl font-bold uppercase">No results found</p>
          <p className="mt-2 text-sm text-fcr-coal/70">
            Try searching by manufacturer, SKU, part number, or category.
          </p>
        </div>
      ) : (
        <div className="mt-6 grid grid-cols-2 gap-3 md:grid-cols-3 md:gap-4 lg:grid-cols-4 xl:grid-cols-5">
          {results.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      )}
    </div>
  );
}

export default function SearchPage() {
  return (
    <Suspense fallback={<div className="mx-auto max-w-7xl px-4 py-10 text-sm">Loading search...</div>}>
      <SearchResults />
    </Suspense>
  );
}
