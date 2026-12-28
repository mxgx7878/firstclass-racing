"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { CATEGORIES, px } from "@/lib/data";
import { useStore } from "@/lib/store";
import {
  CartIcon,
  ChevronDownIcon,
  HeartIcon,
  InstagramIcon,
  MailIcon,
  MenuIcon,
  PhoneIcon,
  UserIcon,
  XIcon,
} from "./Icons";
import SearchBar from "./SearchBar";

const NAV = [
  { label: "Kart", href: "/shop/kart", mega: true },
  { label: "Engines", href: "/shop/engines", mega: true },
  { label: "Consumables", href: "/shop/consumables", mega: true },
  { label: "Tools & Equipment", href: "/shop/tools", mega: true },
  { label: "Racewear", href: "/shop/racewear", mega: true },
  { label: "Technical Support", href: "/knowledge" },
  { label: "Discover", href: "/about" },
  { label: "Race Team", href: "/race-team" },
  { label: "New Arrivals", href: "/shop/new-arrivals" },
  { label: "Clearance", href: "/shop/clearance", accent: true },
];

function AnnouncementBar() {
  const { content } = useStore();
  const [i, setI] = useState(0);
  const messages = content.announcements.length ? content.announcements : ["Firstclass Racing"];

  useEffect(() => {
    const t = setInterval(() => setI((v) => (v + 1) % messages.length), 4000);
    return () => clearInterval(t);
  }, [messages.length]);

  return (
    <div className="bg-fcr-ink text-white">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <div className="flex h-9 flex-1 items-center justify-center overflow-hidden md:justify-start">
          <p
            key={i}
            className="animate-fade-in truncate font-display text-[13px] font-semibold uppercase tracking-[0.18em]"
          >
            <span className="mr-2 inline-block h-1.5 w-1.5 bg-fcr-orange align-middle" />
            {messages[i]}
          </p>
        </div>
        <div className="hidden items-center gap-5 text-xs text-white/80 md:flex">
          <a href={`mailto:${content.email}`} className="flex items-center gap-1.5 hover:text-fcr-orange">
            <MailIcon className="h-3.5 w-3.5" /> {content.email}
          </a>
          <a href={`tel:${content.phone.replace(/\s/g, "")}`} className="flex items-center gap-1.5 hover:text-fcr-orange">
            <PhoneIcon className="h-3.5 w-3.5" /> {content.phone}
          </a>
        </div>
      </div>
    </div>
  );
}

function MegaMenu({ slug }: { slug: string }) {
  const cat = CATEGORIES.find((c) => c.slug === slug);
  if (!cat) return null;
  const half = Math.ceil(cat.subcategories.length / 2);
  const colA = cat.subcategories.slice(0, half);
  const colB = cat.subcategories.slice(half);

  return (
    <div className="mega-menu absolute inset-x-0 top-full z-40 border-t-2 border-fcr-orange bg-white shadow-pop">
      <div className="mx-auto grid max-w-7xl grid-cols-12 gap-8 px-4 py-8 sm:px-6 lg:px-8">
        <div className="col-span-6 grid grid-cols-2 gap-x-8">
          {[colA, colB].map((col, ci) => (
            <ul key={ci} className="space-y-1">
              {col.map((s) => (
                <li key={s.slug}>
                  <Link
                    href={`/shop/${cat.slug}/${s.slug}`}
                    className="block py-1 text-sm text-fcr-coal transition-colors hover:translate-x-0.5 hover:text-fcr-orange"
                  >
                    {s.name}
                  </Link>
                </li>
              ))}
            </ul>
          ))}
        </div>
        <div className="col-span-3">
          <p className="mb-3 font-display text-xs font-bold uppercase tracking-[0.2em] text-fcr-ink">
            Popular
          </p>
          <ul className="space-y-1">
            <li>
              <Link href={`/shop/${cat.slug}`} className="block py-1 text-sm text-fcr-coal hover:text-fcr-orange">
                Shop all {cat.name}
              </Link>
            </li>
            <li>
              <Link href="/shop/new-arrivals" className="block py-1 text-sm text-fcr-coal hover:text-fcr-orange">
                New Arrivals
              </Link>
            </li>
            <li>
              <Link href="/shop/clearance" className="block py-1 text-sm text-fcr-coal hover:text-fcr-orange">
                Clearance
              </Link>
            </li>
          </ul>
        </div>
        <Link href={`/shop/${cat.slug}`} className="group relative col-span-3 block overflow-hidden">
          <div className="relative aspect-[4/3]">
            <Image
              src={px(cat.image, 600)}
              alt={cat.name}
              fill
              sizes="300px"
              className="object-cover transition-transform duration-500 group-hover:scale-105"
            />
          </div>
          <span className="absolute inset-x-0 bottom-0 bg-fcr-ink/85 px-3 py-2 font-display text-sm font-bold uppercase tracking-widest text-white group-hover:text-fcr-orange">
            Shop {cat.name}
          </span>
        </Link>
      </div>
    </div>
  );
}

export default function Header() {
  const { cartCount, subtotal, wishlist, user, content } = useStore();
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [openMega, setOpenMega] = useState<string | null>(null);
  const [expanded, setExpanded] = useState<string | null>(null);

  useEffect(() => {
    document.body.style.overflow = drawerOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [drawerOpen]);

  return (
    <>
      <AnnouncementBar />

      <div className="sticky top-0 z-50">
        {/* Level 2 — main header */}
        <div className="border-b border-fcr-line bg-white">
          <div className="mx-auto flex max-w-7xl items-center gap-3 px-4 py-3 sm:gap-6 sm:px-6 lg:px-8">
            <button
              className="flex h-10 w-10 items-center justify-center text-fcr-ink lg:hidden"
              onClick={() => setDrawerOpen(true)}
              aria-label="Open menu"
            >
              <MenuIcon className="h-6 w-6" />
            </button>

            <Link href="/" className="shrink-0" aria-label="Firstclass Racing — home">
              <Image
                src="/logo.png"
                alt="Firstclass Racing (FCR)"
                width={267}
                height={115}
                priority
                className="h-11 w-auto sm:h-14"
              />
            </Link>

            <SearchBar className="mx-auto hidden w-full max-w-xl flex-1 md:block" />

            <div className="ml-auto flex items-center gap-1 sm:gap-2 md:ml-0">
              <Link
                href={user ? "/account" : "/account/login"}
                className="flex flex-col items-center px-2 py-1 text-fcr-ink transition-colors hover:text-fcr-orange"
              >
                <UserIcon className="h-5 w-5" />
                <span className="mt-0.5 hidden font-display text-[10px] font-bold uppercase tracking-wider sm:block">
                  {user ? "Account" : "Login"}
                </span>
              </Link>
              <Link
                href="/wishlist"
                className="relative flex flex-col items-center px-2 py-1 text-fcr-ink transition-colors hover:text-fcr-orange"
              >
                <HeartIcon className="h-5 w-5" />
                {wishlist.length > 0 && (
                  <span className="absolute -right-0.5 -top-0.5 flex h-4 min-w-4 items-center justify-center bg-fcr-orange px-1 text-[10px] font-bold text-white">
                    {wishlist.length}
                  </span>
                )}
                <span className="mt-0.5 hidden font-display text-[10px] font-bold uppercase tracking-wider sm:block">
                  Wishlist
                </span>
              </Link>
              <Link
                href="/cart"
                className="relative flex flex-col items-center px-2 py-1 text-fcr-ink transition-colors hover:text-fcr-orange"
              >
                <CartIcon className="h-5 w-5" />
                {cartCount > 0 && (
                  <span className="absolute -right-0.5 -top-0.5 flex h-4 min-w-4 items-center justify-center bg-fcr-orange px-1 text-[10px] font-bold text-white">
                    {cartCount}
                  </span>
                )}
                <span className="mt-0.5 hidden font-display text-[10px] font-bold uppercase tracking-wider sm:block">
                  Cart · ${subtotal.toFixed(2)}
                </span>
              </Link>
            </div>
          </div>

          {/* Mobile search row */}
          <div className="px-4 pb-3 md:hidden">
            <SearchBar onNavigate={() => setDrawerOpen(false)} />
          </div>
        </div>

        {/* Level 3 — navigation */}
        <nav className="relative hidden bg-fcr-ink lg:block" aria-label="Main navigation">
          <ul className="mx-auto flex max-w-7xl items-stretch px-4 sm:px-6 lg:px-8">
            {NAV.map((item) => (
              <li
                key={item.label}
                className={item.mega ? "has-mega" : ""}
                onMouseEnter={() => item.mega && setOpenMega(item.href.replace("/shop/", ""))}
                onMouseLeave={() => item.mega && setOpenMega(null)}
              >
                <div className="flex items-stretch">
                  <Link
                    href={item.href}
                    className={`flex items-center gap-1 px-3 py-3 font-display text-[13px] font-bold uppercase tracking-wider transition-colors xl:px-4 ${
                      item.accent
                        ? "text-fcr-orange hover:bg-fcr-orange hover:text-white"
                        : "text-white hover:bg-white/10 hover:text-fcr-orange"
                    }`}
                  >
                    {item.label}
                    {item.mega && <ChevronDownIcon className="h-3.5 w-3.5 opacity-70" />}
                  </Link>
                </div>
                {item.mega && (
                  <div
                    className={
                      openMega === item.href.replace("/shop/", "")
                        ? "opacity-100 visible translate-y-0"
                        : ""
                    }
                  >
                    <MegaMenu slug={item.href.replace("/shop/", "")} />
                  </div>
                )}
              </li>
            ))}
          </ul>
        </nav>
      </div>

      {/* Mobile drawer */}
      {drawerOpen && (
        <div className="fixed inset-0 z-[60] lg:hidden">
          <div
            className="absolute inset-0 animate-fade-in bg-fcr-ink/60"
            onClick={() => setDrawerOpen(false)}
          />
          <aside className="absolute inset-y-0 left-0 flex w-[85%] max-w-sm animate-slide-in-right flex-col bg-white shadow-pop [animation-direction:reverse]">
            <div className="flex items-center justify-between border-b border-fcr-line p-4">
              <Image src="/logo.png" alt="Firstclass Racing" width={160} height={69} className="h-10 w-auto" />
              <button
                onClick={() => setDrawerOpen(false)}
                aria-label="Close menu"
                className="flex h-9 w-9 items-center justify-center text-fcr-ink hover:text-fcr-orange"
              >
                <XIcon className="h-5 w-5" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-4">
              <ul className="divide-y divide-fcr-line">
                {NAV.map((item) => {
                  const cat = CATEGORIES.find((c) => `/shop/${c.slug}` === item.href);
                  if (!cat) {
                    return (
                      <li key={item.label}>
                        <Link
                          href={item.href}
                          onClick={() => setDrawerOpen(false)}
                          className={`block py-3 font-display text-base font-bold uppercase tracking-wide ${
                            item.accent ? "text-fcr-orange" : "text-fcr-ink"
                          }`}
                        >
                          {item.label}
                        </Link>
                      </li>
                    );
                  }
                  const isOpen = expanded === cat.slug;
                  return (
                    <li key={item.label}>
                      <div className="flex items-center justify-between">
                        <Link
                          href={item.href}
                          onClick={() => setDrawerOpen(false)}
                          className="py-3 font-display text-base font-bold uppercase tracking-wide text-fcr-ink"
                        >
                          {item.label}
                        </Link>
                        <button
                          onClick={() => setExpanded(isOpen ? null : cat.slug)}
                          aria-label={`Expand ${item.label}`}
                          className="flex h-9 w-9 items-center justify-center text-fcr-coal"
                        >
                          <ChevronDownIcon
                            className={`h-4 w-4 transition-transform ${isOpen ? "rotate-180" : ""}`}
                          />
                        </button>
                      </div>
                      {isOpen && (
                        <ul className="animate-fade-in space-y-0.5 pb-3 pl-3">
                          {cat.subcategories.map((s) => (
                            <li key={s.slug}>
                              <Link
                                href={`/shop/${cat.slug}/${s.slug}`}
                                onClick={() => setDrawerOpen(false)}
                                className="block py-1.5 text-sm text-fcr-coal hover:text-fcr-orange"
                              >
                                {s.name}
                              </Link>
                            </li>
                          ))}
                        </ul>
                      )}
                    </li>
                  );
                })}
              </ul>

              <div className="mt-6 space-y-2 border-t border-fcr-line pt-4">
                <Link
                  href={user ? "/account" : "/account/login"}
                  onClick={() => setDrawerOpen(false)}
                  className="flex items-center gap-2 py-1 text-sm font-semibold text-fcr-ink"
                >
                  <UserIcon className="h-4 w-4" /> {user ? "My Account" : "Login / Register"}
                </Link>
                <Link
                  href="/wishlist"
                  onClick={() => setDrawerOpen(false)}
                  className="flex items-center gap-2 py-1 text-sm font-semibold text-fcr-ink"
                >
                  <HeartIcon className="h-4 w-4" /> Wishlist
                </Link>
                <Link
                  href="/cart"
                  onClick={() => setDrawerOpen(false)}
                  className="flex items-center gap-2 py-1 text-sm font-semibold text-fcr-ink"
                >
                  <CartIcon className="h-4 w-4" /> Cart ({cartCount})
                </Link>
                <a
                  href={content.instagram}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-2 py-1 text-sm font-semibold text-fcr-ink"
                >
                  <InstagramIcon className="h-4 w-4" /> @firstclass_racing
                </a>
              </div>
            </div>

            <div className="border-t border-fcr-line p-4 text-xs text-fcr-coal">
              <p>{content.email}</p>
              <p>{content.phone}</p>
            </div>
          </aside>
        </div>
      )}
    </>
  );
}
