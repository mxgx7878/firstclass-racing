"use client";

import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useMemo, useState } from "react";
import { CATEGORIES, formatAUD, Product } from "@/lib/data";
import { useAllProducts, useStore } from "@/lib/store";
import ProductCard from "@/components/ProductCard";
import {
  CartIcon,
  ChevronRightIcon,
  HeartIcon,
  MinusIcon,
  PlusIcon,
  ShieldIcon,
  TruckIcon,
} from "@/components/Icons";

type TabKey = "description" | "specs" | "compatibility" | "manuals" | "reviews";

export default function ProductDetailClient({ product }: { product: Product }) {
  const router = useRouter();
  const { addToCart, toggleWishlist, isWishlisted, pushToast } = useStore();
  const allProducts = useAllProducts();
  const [qty, setQty] = useState(1);
  const [activeImage, setActiveImage] = useState(0);
  const [tab, setTab] = useState<TabKey>("description");
  const [notifyEmail, setNotifyEmail] = useState("");
  const [notified, setNotified] = useState(false);

  const liveProduct = useMemo(
    () => allProducts.find((p) => p.id === product.id) ?? product,
    [allProducts, product]
  );

  const gallery = useMemo(() => [liveProduct.image].filter(Boolean), [liveProduct]);

  const related = useMemo(
    () =>
      allProducts
        .filter((p) => p.category === liveProduct.category && p.id !== liveProduct.id)
        .slice(0, 4),
    [allProducts, liveProduct]
  );

  const category = CATEGORIES.find((c) => c.slug === liveProduct.category);
  const subcategory = category?.subcategories.find((s) => s.slug === liveProduct.subcategory);
  const outOfStock = liveProduct.stock <= 0;
  const gstIncluded = liveProduct.price / 11;

  const handleBuyNow = () => {
    if (outOfStock) return;
    addToCart(liveProduct.id, qty);
    router.push("/checkout");
  };

  const handleNotify = (e: React.FormEvent) => {
    e.preventDefault();
    if (!notifyEmail.includes("@")) {
      pushToast("Please enter a valid email address");
      return;
    }
    setNotified(true);
    pushToast("Demo back-in-stock alert saved (not sent)");
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      {/* Breadcrumbs */}
      <nav
        aria-label="Breadcrumb"
        className="mb-6 flex flex-wrap items-center gap-1 text-xs uppercase tracking-wide text-fcr-coal/60"
      >
        <Link href="/" className="hover:text-fcr-orange">Home</Link>
        <ChevronRightIcon className="h-3 w-3" />
        {category && (
          <>
            <Link href={`/shop/${category.slug}`} className="hover:text-fcr-orange">
              {category.name}
            </Link>
            <ChevronRightIcon className="h-3 w-3" />
          </>
        )}
        {category && subcategory && (
          <>
            <Link
              href={`/shop/${category.slug}/${subcategory.slug}`}
              className="hover:text-fcr-orange"
            >
              {subcategory.name}
            </Link>
            <ChevronRightIcon className="h-3 w-3" />
          </>
        )}
        <span className="font-semibold text-fcr-ink">{liveProduct.name}</span>
      </nav>

      {/* Main 2-column layout */}
      <div className="grid gap-8 lg:grid-cols-2 lg:gap-12">
        {/* Gallery */}
        <div>
          <div className="relative aspect-[4/3] overflow-hidden border border-fcr-line bg-fcr-mist">
            <Image
              src={gallery[activeImage] ?? liveProduct.image}
              alt={liveProduct.name}
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
            />
            {liveProduct.isNew && (
              <span className="absolute left-3 top-3 bg-fcr-ink px-2.5 py-1 font-display text-[11px] font-bold uppercase tracking-widest text-white">
                New Arrival
              </span>
            )}
            {liveProduct.compareAtPrice && (
              <span className="absolute right-3 top-3 bg-fcr-orange px-2.5 py-1 font-display text-[11px] font-bold uppercase tracking-widest text-white">
                Demo Sale
              </span>
            )}
          </div>
          {gallery.length > 1 && (
            <div className="mt-3 grid grid-cols-4 gap-2">
              {gallery.map((src, i) => (
                <button
                  key={`${src}-${i}`}
                  onClick={() => setActiveImage(i)}
                  className={`relative aspect-[4/3] overflow-hidden border ${
                    i === activeImage ? "border-fcr-orange" : "border-fcr-line"
                  }`}
                >
                  <Image src={src} alt={`${liveProduct.name} view ${i + 1}`} fill className="object-cover" />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Info */}
        <div>
          <p className="font-display text-xs font-bold uppercase tracking-[0.2em] text-fcr-orange">
            {liveProduct.manufacturer}
          </p>
          <h1 className="mt-1 font-display text-3xl font-bold uppercase leading-tight tracking-tight md:text-4xl">
            {liveProduct.name}
          </h1>
          <div className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-xs uppercase tracking-wide text-fcr-coal/60">
            <span>SKU: <strong className="text-fcr-ink">{liveProduct.sku}</strong></span>
            <span>Part #: <strong className="text-fcr-ink">{liveProduct.partNumber}</strong></span>
          </div>

          <div className="mt-5 flex items-baseline gap-3">
            <span className="font-display text-3xl font-bold text-fcr-ink">
              {formatAUD(liveProduct.price)}
            </span>
            {liveProduct.compareAtPrice && (
              <span className="text-lg text-fcr-coal/50 line-through">
                {formatAUD(liveProduct.compareAtPrice)}
              </span>
            )}
            <span className="text-xs font-semibold uppercase tracking-wide text-fcr-coal/60">
              AUD
            </span>
          </div>
          <p className="mt-1 text-xs text-fcr-coal/60">
            Includes estimated GST ({formatAUD(gstIncluded)}). Demo pricing — sample data only.
          </p>

          <div className="mt-4 flex items-center gap-2">
            <span
              className={`inline-block h-2.5 w-2.5 ${outOfStock ? "bg-red-600" : "bg-green-600"}`}
            />
            <span className={`text-sm font-semibold ${outOfStock ? "text-red-700" : "text-green-700"}`}>
              {outOfStock
                ? "Out of stock (Demo data)"
                : `${liveProduct.stock} in stock (Demo data)`}
            </span>
          </div>

          <p className="mt-4 text-sm leading-relaxed text-fcr-coal/80">
            {liveProduct.shortDesc}
          </p>

          {/* Quantity & Actions */}
          {!outOfStock ? (
            <div className="mt-6 space-y-3">
              <div className="flex flex-wrap items-center gap-3">
                <div className="flex items-center border border-fcr-line">
                  <button
                    onClick={() => setQty((q) => Math.max(1, q - 1))}
                    aria-label="Decrease quantity"
                    className="flex h-11 w-11 items-center justify-center hover:bg-fcr-mist"
                  >
                    <MinusIcon className="h-4 w-4" />
                  </button>
                  <span className="w-12 text-center font-display text-base font-bold">{qty}</span>
                  <button
                    onClick={() => setQty((q) => Math.min(liveProduct.stock, q + 1))}
                    aria-label="Increase quantity"
                    className="flex h-11 w-11 items-center justify-center hover:bg-fcr-mist"
                  >
                    <PlusIcon className="h-4 w-4" />
                  </button>
                </div>
                <button
                  onClick={() => addToCart(liveProduct.id, qty)}
                  className="flex flex-1 items-center justify-center gap-2 bg-fcr-orange px-6 py-3 font-display text-sm font-bold uppercase tracking-widest text-white transition-colors hover:bg-fcr-ink"
                >
                  <CartIcon className="h-4 w-4" />
                  Add to Cart
                </button>
                <button
                  onClick={() => toggleWishlist(liveProduct.id)}
                  aria-label="Toggle wishlist"
                  className={`flex h-11 w-11 items-center justify-center border ${
                    isWishlisted(liveProduct.id)
                      ? "border-fcr-orange bg-fcr-orange text-white"
                      : "border-fcr-line hover:border-fcr-orange hover:text-fcr-orange"
                  }`}
                >
                  <HeartIcon className="h-5 w-5" />
                </button>
              </div>
              <button
                onClick={handleBuyNow}
                className="w-full border-2 border-fcr-ink py-3 font-display text-sm font-bold uppercase tracking-widest text-fcr-ink transition-colors hover:bg-fcr-ink hover:text-white"
              >
                Buy Now (Demo Checkout)
              </button>
            </div>
          ) : (
            <form onSubmit={handleNotify} className="mt-6 border border-fcr-line bg-fcr-mist p-4">
              <p className="font-display text-sm font-bold uppercase">Back-in-stock notification</p>
              {notified ? (
                <p className="mt-2 text-sm text-green-700">
                  Saved in demo mode. We&apos;ll configure live notifications when connected to an email service.
                </p>
              ) : (
                <div className="mt-2 flex gap-2">
                  <input
                    type="email"
                    required
                    value={notifyEmail}
                    onChange={(e) => setNotifyEmail(e.target.value)}
                    placeholder="you@example.com"
                    className="flex-1 border border-fcr-line bg-white px-3 py-2 text-sm outline-none"
                  />
                  <button
                    type="submit"
                    className="bg-fcr-ink px-4 py-2 font-display text-xs font-bold uppercase tracking-widest text-white hover:bg-fcr-orange"
                  >
                    Notify Me
                  </button>
                </div>
              )}
            </form>
          )}

          {/* Shipping & policy notes */}
          <div className="mt-6 grid gap-3 border-t border-fcr-line pt-5 text-sm text-fcr-coal/80 sm:grid-cols-2">
            <div className="flex items-start gap-2.5">
              <TruckIcon className="mt-0.5 h-5 w-5 shrink-0 text-fcr-orange" />
              <div>
                <p className="font-semibold text-fcr-ink">Australia-Wide Shipping</p>
                <p className="text-xs text-fcr-coal/60">Configurable rates shown at checkout.</p>
              </div>
            </div>
            <div className="flex items-start gap-2.5">
              <ShieldIcon className="mt-0.5 h-5 w-5 shrink-0 text-fcr-orange" />
              <div>
                <p className="font-semibold text-fcr-ink">Secure Checkout</p>
                <p className="text-xs text-fcr-coal/60">Sandbox/test mode until live keys are configured.</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="mt-12 border-t border-fcr-line pt-8">
        <div className="flex flex-wrap gap-1 border-b border-fcr-line">
          {(
            [
              ["description", "Description"],
              ["specs", "Specifications"],
              ["compatibility", "Compatibility"],
              ["manuals", "Manuals"],
              ["reviews", "Reviews"],
            ] as [TabKey, string][]
          ).map(([key, label]) => (
            <button
              key={key}
              onClick={() => setTab(key)}
              className={`px-4 py-3 font-display text-sm font-bold uppercase tracking-wider transition-colors ${
                tab === key
                  ? "border-b-2 border-fcr-orange text-fcr-orange"
                  : "text-fcr-coal/70 hover:text-fcr-ink"
              }`}
            >
              {label}
            </button>
          ))}
        </div>

        <div className="py-6 text-sm leading-relaxed text-fcr-coal/80">
          {tab === "description" && (
            <div className="max-w-3xl space-y-3">
              <p>{liveProduct.description}</p>
              <p className="text-xs uppercase tracking-wider text-fcr-coal/50">
                Note: This product entry is demonstration data for catalogue preview. Confirm all details with Firstclass Racing before ordering.
              </p>
            </div>
          )}
          {tab === "specs" && (
            <div className="max-w-2xl">
              {liveProduct.specs && Object.keys(liveProduct.specs).length > 0 ? (
                <table className="w-full border border-fcr-line text-left text-sm">
                  <tbody>
                    {Object.entries(liveProduct.specs).map(([k, v]) => (
                      <tr key={k} className="border-b border-fcr-line last:border-b-0">
                        <th className="w-1/3 bg-fcr-mist px-4 py-2.5 font-semibold text-fcr-ink">
                          {k}
                        </th>
                        <td className="px-4 py-2.5">{v}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              ) : (
                <p>Technical specifications will be added once verified product data is supplied.</p>
              )}
            </div>
          )}
          {tab === "compatibility" && (
            <p className="max-w-2xl">
              Compatibility information is displayed only after verification against manufacturer documentation. Please{" "}
              <Link href="/contact" className="font-semibold text-fcr-orange hover:underline">
                contact our team
              </Link>{" "}
              with your chassis and engine details to confirm fitment.
            </p>
          )}
          {tab === "manuals" && (
            <p className="max-w-2xl">
              No manufacturer manuals or exploded diagrams have been attached to this demonstration product yet. Visit the{" "}
              <Link href="/knowledge-centre" className="font-semibold text-fcr-orange hover:underline">
                Technical Knowledge Centre
              </Link>{" "}
              for reference resources.
            </p>
          )}
          {tab === "reviews" && (
            <p className="max-w-2xl">
              Customer reviews are disabled until live verified orders are connected. No fabricated reviews are displayed.
            </p>
          )}
        </div>
      </div>

      {/* Related products */}
      {related.length > 0 && (
        <section className="mt-10 border-t border-fcr-line pt-10">
          <h2 className="mb-6 font-display text-2xl font-bold uppercase tracking-tight">
            Related Products
          </h2>
          <div className="grid grid-cols-2 gap-3 md:grid-cols-4 md:gap-4">
            {related.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
