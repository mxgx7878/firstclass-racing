"use client";

import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useMemo, useRef, useState } from "react";
import { CATEGORIES, formatAUD } from "@/lib/data";
import { useAllProducts } from "@/lib/store";
import { SearchIcon } from "./Icons";

export default function SearchBar({
  autoFocus = false,
  onNavigate,
  className = "",
}: {
  autoFocus?: boolean;
  onNavigate?: () => void;
  className?: string;
}) {
  const router = useRouter();
  const products = useAllProducts();
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("all");
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(-1);
  const wrapRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (q.length < 2) return [];
    return products
      .filter((p) => category === "all" || p.category === category)
      .filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.manufacturer.toLowerCase().includes(q) ||
          p.sku.toLowerCase().includes(q) ||
          p.partNumber.toLowerCase().includes(q)
      )
      .slice(0, 8);
  }, [query, category, products]);

  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (wrapRef.current && !wrapRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  useEffect(() => {
    setActive(-1);
    if (query.trim().length >= 2) setOpen(true);
  }, [query]);

  const submit = (e?: React.FormEvent) => {
    e?.preventDefault();
    if (!query.trim()) return;
    setOpen(false);
    onNavigate?.();
    router.push(`/search?q=${encodeURIComponent(query.trim())}&cat=${category}`);
  };

  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setActive((a) => Math.min(a + 1, results.length - 1));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setActive((a) => Math.max(a - 1, -1));
    } else if (e.key === "Enter" && active >= 0 && results[active]) {
      e.preventDefault();
      setOpen(false);
      onNavigate?.();
      router.push(`/product/${results[active].slug}`);
    } else if (e.key === "Escape") {
      setOpen(false);
    }
  };

  return (
    <div ref={wrapRef} className={`relative ${className}`}>
      <form onSubmit={submit} className="flex border-2 border-fcr-ink bg-white">
        <label className="sr-only" htmlFor={`search-cat-${category}`}>
          Search category
        </label>
        <select
          id={`search-cat-${category}`}
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          className="hidden w-36 shrink-0 border-r border-fcr-line bg-fcr-mist px-2 text-xs font-semibold uppercase tracking-wide text-fcr-coal outline-none md:block"
        >
          <option value="all">All Categories</option>
          {CATEGORIES.map((c) => (
            <option key={c.slug} value={c.slug}>
              {c.name}
            </option>
          ))}
        </select>
        <input
          ref={inputRef}
          autoFocus={autoFocus}
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onFocus={() => query.trim().length >= 2 && setOpen(true)}
          onKeyDown={onKeyDown}
          type="search"
          placeholder="Search products, brands, SKUs or part numbers..."
          className="min-w-0 flex-1 px-3 py-2.5 text-sm outline-none placeholder:text-fcr-coal/50"
          aria-label="Search products"
        />
        <button
          type="submit"
          aria-label="Search"
          className="flex items-center gap-2 bg-fcr-orange px-4 font-display text-sm font-bold uppercase tracking-widest text-white transition-colors hover:bg-fcr-ink"
        >
          <SearchIcon className="h-4 w-4" />
          <span className="hidden sm:inline">Search</span>
        </button>
      </form>

      {/* Autocomplete dropdown */}
      {open && query.trim().length >= 2 && (
        <div className="absolute inset-x-0 top-full z-50 mt-1 border border-fcr-line bg-white shadow-pop">
          {results.length > 0 ? (
            <>
              <ul className="max-h-[380px] overflow-y-auto py-1">
                {results.map((p, i) => (
                  <li key={p.id}>
                    <Link
                      href={`/product/${p.slug}`}
                      onClick={() => {
                        setOpen(false);
                        onNavigate?.();
                      }}
                      onMouseEnter={() => setActive(i)}
                      className={`flex items-center gap-3 px-3 py-2 ${
                        i === active ? "bg-fcr-mist" : ""
                      }`}
                    >
                      <span className="relative h-11 w-14 shrink-0 overflow-hidden bg-fcr-mist">
                        <Image
                          src={p.image}
                          alt=""
                          fill
                          sizes="56px"
                          className="object-cover"
                        />
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="block truncate text-sm font-semibold text-fcr-ink">
                          {p.name}
                        </span>
                        <span className="block text-[11px] uppercase tracking-wide text-fcr-coal/60">
                          {p.manufacturer} · SKU {p.sku}
                        </span>
                      </span>
                      <span className="shrink-0 font-display text-sm font-bold text-fcr-ink">
                        {formatAUD(p.price)}
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
              <button
                onClick={() => submit()}
                className="w-full border-t border-fcr-line bg-fcr-mist px-3 py-2.5 text-left font-display text-xs font-bold uppercase tracking-widest text-fcr-ink hover:text-fcr-orange"
              >
                View all results for “{query.trim()}”
              </button>
            </>
          ) : (
            <p className="px-4 py-5 text-sm text-fcr-coal">
              No products match “{query.trim()}”. Try a brand, SKU or part number.
            </p>
          )}
        </div>
      )}
    </div>
  );
}
