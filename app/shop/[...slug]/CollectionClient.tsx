"use client";

import Image from "next/image";
import Link from "next/link";
import { useMemo, useState } from "react";
import ProductCard from "@/components/ProductCard";
import { CATEGORIES, formatAUD, Product } from "@/lib/data";
import { useAllProducts, useStore } from "@/lib/store";
import {
  CartIcon,
  ChevronRightIcon,
  FilterIcon,
  GridIcon,
  HeartIcon,
  ListIcon,
  XIcon,
} from "@/components/Icons";

export type Scope =
  | { type: "category"; category: string }
  | { type: "subcategory"; category: string; subcategory: string }
  | { type: "special"; special: "new-arrivals" | "clearance" };

const PAGE_SIZE = 12;

function scopeProducts(products: Product[], scope: Scope): Product[] {
  switch (scope.type) {
    case "category":
      return products.filter((p) => p.category === scope.category);
    case "subcategory":
      return products.filter(
        (p) => p.category === scope.category && p.subcategory === scope.subcategory
      );
    case "special":
      return scope.special === "new-arrivals"
        ? products.filter((p) => p.isNew)
        : products.filter((p) => p.clearance);
  }
}

function ListCard({ product }: { product: Product }) {
  const { addToCart, toggleWishlist, isWishlisted, setQuickView } = useStore();
  const outOfStock = product.stock <= 0;
  return (
    <article className="flex gap-4 border border-fcr-line bg-white p-3">
      <Link href={`/product/${product.slug}`} className="relative h-28 w-36 shrink-0 overflow-hidden bg-fcr-mist sm:h-32 sm:w-44">
        <Image src={product.image} alt={product.name} fill sizes="176px" className="object-cover" />
      </Link>
      <div className="flex min-w-0 flex-1 flex-col">
        <span className="text-[11px] font-semibold uppercase tracking-wider text-fcr-coal/60">
          {product.manufacturer}
        </span>
        <Link
          href={`/product/${product.slug}`}
          className="line-clamp-2 font-display text-base font-bold leading-tight hover:text-fcr-orange"
        >
          {product.name}
        </Link>
        <span className="text-[11px] uppercase tracking-wide text-fcr-coal/50">SKU: {product.sku}</span>
        <p className="mt-1 line-clamp-2 hidden text-sm text-fcr-coal/70 sm:block">{product.shortDesc}</p>
        <div className="mt-auto flex flex-wrap items-center gap-3 pt-2">
          <span className="font-display text-lg font-bold">{formatAUD(product.price)}</span>
          {product.compareAtPrice && (
            <span className="text-sm text-fcr-coal/50 line-through">{formatAUD(product.compareAtPrice)}</span>
          )}
          <span className={`text-[11px] font-semibold uppercase ${outOfStock ? "text-red-600" : "text-green-700"}`}>
            {outOfStock ? "Out of stock" : "In stock"}
          </span>
          <div className="ml-auto flex gap-2">
            <button
              onClick={() => setQuickView(product)}
              className="flex h-9 w-9 items-center justify-center border border-fcr-line hover:border-fcr-orange hover:text-fcr-orange"
              aria-label="Quick view"
            >
              <CartIcon className="hidden" />
              <span className="font-display text-[10px] font-bold uppercase">View</span>
            </button>
            <button
              onClick={() => toggleWishlist(product.id)}
              aria-label="Toggle wishlist"
              className={`flex h-9 w-9 items-center justify-center border ${
                isWishlisted(product.id)
                  ? "border-fcr-orange bg-fcr-orange text-white"
                  : "border-fcr-line hover:border-fcr-orange hover:text-fcr-orange"
              }`}
            >
              <HeartIcon className="h-4 w-4" />
            </button>
            <button
              onClick={() => addToCart(product.id)}
              disabled={outOfStock}
              className="bg-fcr-ink px-4 font-display text-xs font-bold uppercase tracking-widest text-white transition-colors hover:bg-fcr-orange disabled:bg-fcr-coal/40"
            >
              Add to Cart
            </button>
          </div>
        </div>
      </div>
    </article>
  );
}

export default function CollectionClient({ scope }: { scope: Scope }) {
  const allProducts = useAllProducts();
  const [manufacturers, setManufacturers] = useState<string[]>([]);
  const [priceMin, setPriceMin] = useState("");
  const [priceMax, setPriceMax] = useState("");
  const [inStockOnly, setInStockOnly] = useState(false);
  const [onSaleOnly, setOnSaleOnly] = useState(false);
  const [sort, setSort] = useState("featured");
  const [view, setView] = useState<"grid" | "list">("grid");
  const [page, setPage] = useState(1);
  const [filtersOpen, setFiltersOpen] = useState(false);

  const base = useMemo(() => scopeProducts(allProducts, scope), [allProducts, scope]);

  const title =
    scope.type === "special"
      ? scope.special === "new-arrivals"
        ? "New Arrivals"
        : "Clearance"
      : scope.type === "category"
        ? CATEGORIES.find((c) => c.slug === scope.category)?.name ?? "Shop"
        : CATEGORIES.find((c) => c.slug === scope.category)?.subcategories.find(
            (s) => s.slug === scope.subcategory
          )?.name ?? "Shop";

  const description =
    scope.type === "special"
      ? scope.special === "new-arrivals"
        ? "The latest additions to the Firstclass Racing catalogue. Demonstration products — sample data only."
        : "End-of-line and overstock lines at reduced prices. Demonstration pricing — sample data only."
      : CATEGORIES.find((c) => c.slug === scope.category)?.description ?? "";

  const availableBrands = useMemo(
    () => [...new Set(base.map((p) => p.manufacturer))].sort(),
    [base]
  );

  const filtered = useMemo(() => {
    let list = base.filter((p) => {
      if (manufacturers.length && !manufacturers.includes(p.manufacturer)) return false;
      if (priceMin && p.price < Number(priceMin)) return false;
      if (priceMax && p.price > Number(priceMax)) return false;
      if (inStockOnly && p.stock <= 0) return false;
      if (onSaleOnly && !p.compareAtPrice) return false;
      return true;
    });
    switch (sort) {
      case "price-asc":
        list = [...list].sort((a, b) => a.price - b.price);
        break;
      case "price-desc":
        list = [...list].sort((a, b) => b.price - a.price);
        break;
      case "newest":
        list = [...list].sort((a, b) => Number(b.isNew ?? false) - Number(a.isNew ?? false));
        break;
      case "alpha":
        list = [...list].sort((a, b) => a.name.localeCompare(b.name));
        break;
      default:
        list = [...list].sort((a, b) => Number(b.featured ?? false) - Number(a.featured ?? false));
    }
    return list;
  }, [base, manufacturers, priceMin, priceMax, inStockOnly, onSaleOnly, sort]);

  const pageCount = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const safePage = Math.min(page, pageCount);
  const pageItems = filtered.slice((safePage - 1) * PAGE_SIZE, safePage * PAGE_SIZE);

  const clearFilters = () => {
    setManufacturers([]);
    setPriceMin("");
    setPriceMax("");
    setInStockOnly(false);
    setOnSaleOnly(false);
    setPage(1);
  };

  const toggleBrand = (b: string) => {
    setManufacturers((prev) =>
      prev.includes(b) ? prev.filter((x) => x !== b) : [...prev, b]
    );
    setPage(1);
  };

  const activeFilterCount =
    manufacturers.length +
    (priceMin ? 1 : 0) +
    (priceMax ? 1 : 0) +
    (inStockOnly ? 1 : 0) +
    (onSaleOnly ? 1 : 0);

  const filtersPanel = (
    <div className="space-y-6">
      {/* Categories */}
      <div>
        <h3 className="mb-2 font-display text-sm font-bold uppercase tracking-[0.2em]">Categories</h3>
        <ul className="space-y-1">
          {CATEGORIES.map((c) => {
            const isActive =
              (scope.type === "category" || scope.type === "subcategory") &&
              scope.category === c.slug;
            return (
              <li key={c.slug}>
                <Link
                  href={`/shop/${c.slug}`}
                  className={`block py-1 text-sm ${isActive ? "font-bold text-fcr-orange" : "text-fcr-coal hover:text-fcr-orange"}`}
                >
                  {c.name}
                </Link>
                {isActive && (
                  <ul className="ml-3 border-l border-fcr-line pl-3">
                    {c.subcategories.map((s) => {
                      const subActive =
                        scope.type === "subcategory" &&
                        scope.category === c.slug &&
                        scope.subcategory === s.slug;
                      return (
                        <li key={s.slug}>
                          <Link
                            href={`/shop/${c.slug}/${s.slug}`}
                            className={`block py-0.5 text-[13px] ${subActive ? "font-bold text-fcr-orange" : "text-fcr-coal/80 hover:text-fcr-orange"}`}
                          >
                            {s.name}
                          </Link>
                        </li>
                      );
                    })}
                  </ul>
                )}
              </li>
            );
          })}
          <li>
            <Link
              href="/shop/new-arrivals"
              className={`block py-1 text-sm ${scope.type === "special" && scope.special === "new-arrivals" ? "font-bold text-fcr-orange" : "text-fcr-coal hover:text-fcr-orange"}`}
            >
              New Arrivals
            </Link>
          </li>
          <li>
            <Link
              href="/shop/clearance"
              className={`block py-1 text-sm ${scope.type === "special" && scope.special === "clearance" ? "font-bold text-fcr-orange" : "text-fcr-coal hover:text-fcr-orange"}`}
            >
              Clearance
            </Link>
          </li>
        </ul>
      </div>

      {/* Manufacturer */}
      <div>
        <h3 className="mb-2 font-display text-sm font-bold uppercase tracking-[0.2em]">Manufacturer</h3>
        <ul className="space-y-1.5">
          {availableBrands.map((b) => (
            <li key={b}>
              <label className="flex cursor-pointer items-center gap-2 text-sm text-fcr-coal">
                <input
                  type="checkbox"
                  checked={manufacturers.includes(b)}
                  onChange={() => toggleBrand(b)}
                  className="accent-[#FF5500]"
                />
                {b}
              </label>
            </li>
          ))}
        </ul>
      </div>

      {/* Price */}
      <div>
        <h3 className="mb-2 font-display text-sm font-bold uppercase tracking-[0.2em]">Price (AUD)</h3>
        <div className="flex items-center gap-2">
          <input
            type="number"
            min={0}
            value={priceMin}
            onChange={(e) => { setPriceMin(e.target.value); setPage(1); }}
            placeholder="Min"
            className="w-full border border-fcr-line px-2 py-2 text-sm outline-none"
            aria-label="Minimum price"
          />
          <span className="text-fcr-coal/50">–</span>
          <input
            type="number"
            min={0}
            value={priceMax}
            onChange={(e) => { setPriceMax(e.target.value); setPage(1); }}
            placeholder="Max"
            className="w-full border border-fcr-line px-2 py-2 text-sm outline-none"
            aria-label="Maximum price"
          />
        </div>
      </div>

      {/* Availability */}
      <div>
        <h3 className="mb-2 font-display text-sm font-bold uppercase tracking-[0.2em]">Availability</h3>
        <label className="flex cursor-pointer items-center gap-2 text-sm text-fcr-coal">
          <input
            type="checkbox"
            checked={inStockOnly}
            onChange={(e) => { setInStockOnly(e.target.checked); setPage(1); }}
            className="accent-[#FF5500]"
          />
          In stock only
        </label>
        <label className="mt-1.5 flex cursor-pointer items-center gap-2 text-sm text-fcr-coal">
          <input
            type="checkbox"
            checked={onSaleOnly}
            onChange={(e) => { setOnSaleOnly(e.target.checked); setPage(1); }}
            className="accent-[#FF5500]"
          />
          On sale
        </label>
      </div>

      {activeFilterCount > 0 && (
        <button
          onClick={clearFilters}
          className="w-full border border-fcr-ink py-2 font-display text-xs font-bold uppercase tracking-widest text-fcr-ink transition-colors hover:bg-fcr-ink hover:text-white"
        >
          Clear all filters ({activeFilterCount})
        </button>
      )}
    </div>
  );

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      {/* Breadcrumbs */}
      <nav aria-label="Breadcrumb" className="mb-4 flex flex-wrap items-center gap-1 text-xs uppercase tracking-wide text-fcr-coal/60">
        <Link href="/" className="hover:text-fcr-orange">Home</Link>
        <ChevronRightIcon className="h-3 w-3" />
        <Link href="/shop/kart" className="hover:text-fcr-orange">Shop</Link>
        {(scope.type === "category" || scope.type === "subcategory") && (
          <>
            <ChevronRightIcon className="h-3 w-3" />
            <span className="font-semibold text-fcr-ink">{title}</span>
          </>
        )}
        {scope.type === "special" && <span className="font-semibold text-fcr-ink">{title}</span>}
      </nav>

      <div className="mb-6">
        <h1 className="font-display text-4xl font-bold uppercase leading-none tracking-tight md:text-5xl">
          {title}
        </h1>
        <p className="mt-3 max-w-3xl text-sm leading-relaxed text-fcr-coal/75 md:text-base">
          {description}
        </p>
        <p className="mt-2 text-xs font-semibold uppercase tracking-wider text-fcr-coal/50">
          Demonstration catalogue — sample products and prices
        </p>
      </div>

      <div className="grid gap-8 lg:grid-cols-[240px_1fr]">
        {/* Sidebar — desktop */}
        <aside className="hidden lg:block">
          <div className="sticky top-40">{filtersPanel}</div>
        </aside>

        <div>
          {/* Toolbar */}
          <div className="mb-4 flex flex-wrap items-center gap-3 border-y border-fcr-line py-3">
            <button
              onClick={() => setFiltersOpen(true)}
              className="flex items-center gap-2 border border-fcr-line px-3 py-2 font-display text-xs font-bold uppercase tracking-widest lg:hidden"
            >
              <FilterIcon className="h-4 w-4" /> Filters
              {activeFilterCount > 0 && (
                <span className="bg-fcr-orange px-1.5 text-white">{activeFilterCount}</span>
              )}
            </button>
            <p className="text-sm text-fcr-coal/70">
              <span className="font-bold text-fcr-ink">{filtered.length}</span> product
              {filtered.length === 1 ? "" : "s"}
            </p>
            <div className="ml-auto flex items-center gap-2">
              <label className="sr-only" htmlFor="sort">Sort products</label>
              <select
                id="sort"
                value={sort}
                onChange={(e) => { setSort(e.target.value); setPage(1); }}
                className="border border-fcr-line bg-white px-2 py-2 text-sm outline-none"
              >
                <option value="featured">Featured</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
                <option value="newest">Newest</option>
                <option value="alpha">Alphabetical</option>
              </select>
              <div className="flex border border-fcr-line">
                <button
                  onClick={() => setView("grid")}
                  aria-label="Grid view"
                  className={`flex h-9 w-9 items-center justify-center ${view === "grid" ? "bg-fcr-ink text-white" : "text-fcr-coal"}`}
                >
                  <GridIcon className="h-4 w-4" />
                </button>
                <button
                  onClick={() => setView("list")}
                  aria-label="List view"
                  className={`flex h-9 w-9 items-center justify-center ${view === "list" ? "bg-fcr-ink text-white" : "text-fcr-coal"}`}
                >
                  <ListIcon className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>

          {/* Products */}
          {pageItems.length === 0 ? (
            <div className="border border-fcr-line bg-white px-6 py-16 text-center">
              <p className="font-display text-xl font-bold uppercase">No products found</p>
              <p className="mt-2 text-sm text-fcr-coal/70">
                Try adjusting or clearing your filters.
              </p>
              <button
                onClick={clearFilters}
                className="mt-4 bg-fcr-orange px-5 py-2.5 font-display text-sm font-bold uppercase tracking-widest text-white hover:bg-fcr-ink"
              >
                Clear filters
              </button>
            </div>
          ) : view === "grid" ? (
            <div className="grid grid-cols-2 gap-3 md:grid-cols-3 md:gap-4 xl:grid-cols-4">
              {pageItems.map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          ) : (
            <div className="space-y-3">
              {pageItems.map((p) => (
                <ListCard key={p.id} product={p} />
              ))}
            </div>
          )}

          {/* Pagination */}
          {pageCount > 1 && (
            <nav className="mt-8 flex items-center justify-center gap-2" aria-label="Pagination">
              <button
                disabled={safePage === 1}
                onClick={() => setPage(safePage - 1)}
                className="border border-fcr-line px-3 py-2 font-display text-xs font-bold uppercase disabled:opacity-40"
              >
                Prev
              </button>
              {Array.from({ length: pageCount }, (_, i) => i + 1).map((n) => (
                <button
                  key={n}
                  onClick={() => setPage(n)}
                  className={`h-9 w-9 font-display text-sm font-bold ${
                    n === safePage ? "bg-fcr-orange text-white" : "border border-fcr-line hover:border-fcr-orange"
                  }`}
                >
                  {n}
                </button>
              ))}
              <button
                disabled={safePage === pageCount}
                onClick={() => setPage(safePage + 1)}
                className="border border-fcr-line px-3 py-2 font-display text-xs font-bold uppercase disabled:opacity-40"
              >
                Next
              </button>
            </nav>
          )}
        </div>
      </div>

      {/* Mobile filter drawer */}
      {filtersOpen && (
        <div className="fixed inset-0 z-[65] lg:hidden">
          <div className="absolute inset-0 bg-fcr-ink/60" onClick={() => setFiltersOpen(false)} />
          <aside className="absolute inset-y-0 left-0 w-[85%] max-w-sm animate-slide-in-right overflow-y-auto bg-white p-5 shadow-pop [animation-direction:reverse]">
            <div className="mb-4 flex items-center justify-between">
              <h2 className="font-display text-lg font-bold uppercase">Filters</h2>
              <button onClick={() => setFiltersOpen(false)} aria-label="Close filters">
                <XIcon className="h-5 w-5" />
              </button>
            </div>
            {filtersPanel}
            <button
              onClick={() => setFiltersOpen(false)}
              className="mt-6 w-full bg-fcr-orange py-3 font-display text-sm font-bold uppercase tracking-widest text-white"
            >
              Show {filtered.length} products
            </button>
          </aside>
        </div>
      )}
    </div>
  );
}
