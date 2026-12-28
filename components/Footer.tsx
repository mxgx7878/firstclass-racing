"use client";

import Image from "next/image";
import Link from "next/link";
import { useStore } from "@/lib/store";
import { FacebookIcon, InstagramIcon, MailIcon, MapPinIcon, PhoneIcon, YoutubeIcon } from "./Icons";
import NewsletterForm from "./NewsletterForm";

const COLUMNS: { title: string; links: { label: string; href: string }[] }[] = [
  {
    title: "About Firstclass Racing",
    links: [
      { label: "Our Story", href: "/about" },
      { label: "Race Team", href: "/race-team" },
      { label: "Contact Us", href: "/contact" },
    ],
  },
  {
    title: "Shop",
    links: [
      { label: "Kart", href: "/shop/kart" },
      { label: "Engines", href: "/shop/engines" },
      { label: "Consumables", href: "/shop/consumables" },
      { label: "Tools & Equipment", href: "/shop/tools" },
      { label: "Racewear", href: "/shop/racewear" },
      { label: "New Arrivals", href: "/shop/new-arrivals" },
      { label: "Clearance", href: "/shop/clearance" },
    ],
  },
  {
    title: "Customer Service",
    links: [
      { label: "Shipping Information", href: "/about#shipping" },
      { label: "Returns Policy", href: "/about#returns" },
      { label: "FAQs", href: "/about#faqs" },
      { label: "Order Tracking", href: "/account" },
      { label: "Contact Support", href: "/contact" },
    ],
  },
  {
    title: "Technical Support",
    links: [
      { label: "Kart Setup Guides", href: "/knowledge" },
      { label: "Engine Guides", href: "/knowledge" },
      { label: "Manuals", href: "/knowledge" },
      { label: "Technical Resources", href: "/knowledge" },
    ],
  },
  {
    title: "Legal",
    links: [
      { label: "Privacy Policy", href: "/about#privacy" },
      { label: "Terms & Conditions", href: "/about#terms" },
    ],
  },
];

export default function Footer() {
  const { content } = useStore();
  const year = new Date().getFullYear();

  return (
    <footer className="bg-fcr-ink text-white">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-12">
          {/* Brand */}
          <div className="lg:col-span-4">
            <Image
              src="/logo-white.png"
              alt="Firstclass Racing (FCR)"
              width={267}
              height={115}
              className="h-16 w-auto"
            />
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-white/70">
              Your complete Australian karting superstore — premium parts, engines and
              racing equipment, backed by a professional race team.
            </p>
            <ul className="mt-5 space-y-2 text-sm text-white/80">
              <li className="flex items-center gap-2">
                <MailIcon className="h-4 w-4 text-fcr-orange" /> {content.email}
              </li>
              <li className="flex items-center gap-2">
                <PhoneIcon className="h-4 w-4 text-fcr-orange" /> {content.phone}
              </li>
              <li className="flex items-center gap-2">
                <MapPinIcon className="h-4 w-4 text-fcr-orange" /> {content.address}
              </li>
            </ul>
            <div className="mt-5 flex gap-2">
              <a
                href={content.instagram}
                target="_blank"
                rel="noreferrer"
                aria-label="Firstclass Racing on Instagram"
                className="flex h-9 w-9 items-center justify-center border border-white/25 text-white transition-colors hover:border-fcr-orange hover:bg-fcr-orange"
              >
                <InstagramIcon className="h-4 w-4" />
              </a>
              <a
                href={content.instagram}
                target="_blank"
                rel="noreferrer"
                aria-label="Firstclass Racing on Facebook"
                className="flex h-9 w-9 items-center justify-center border border-white/25 text-white transition-colors hover:border-fcr-orange hover:bg-fcr-orange"
              >
                <FacebookIcon className="h-4 w-4" />
              </a>
              <a
                href={content.instagram}
                target="_blank"
                rel="noreferrer"
                aria-label="Firstclass Racing on YouTube"
                className="flex h-9 w-9 items-center justify-center border border-white/25 text-white transition-colors hover:border-fcr-orange hover:bg-fcr-orange"
              >
                <YoutubeIcon className="h-4 w-4" />
              </a>
            </div>
          </div>

          {/* Link columns */}
          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 lg:col-span-5">
            {COLUMNS.slice(0, 3).map((col) => (
              <div key={col.title}>
                <h3 className="mb-3 font-display text-sm font-bold uppercase tracking-[0.2em] text-fcr-orange">
                  {col.title}
                </h3>
                <ul className="space-y-2">
                  {col.links.map((l) => (
                    <li key={l.label}>
                      <Link href={l.href} className="text-sm text-white/75 transition-colors hover:text-fcr-orange">
                        {l.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          {/* Newsletter */}
          <div className="lg:col-span-3">
            <h3 className="mb-3 font-display text-sm font-bold uppercase tracking-[0.2em] text-fcr-orange">
              Stay Ahead of the Grid
            </h3>
            <p className="mb-4 text-sm text-white/70">
              New products, racing equipment and Firstclass Racing news — straight to your inbox.
            </p>
            <NewsletterForm dark compact />
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 px-4 py-5 text-xs text-white/60 sm:px-6 md:flex-row lg:px-8">
          <p>© {year} Firstclass Racing. All rights reserved.</p>
          <p className="text-center">
            Demonstration catalogue — sample products and prices. Payment providers to be confirmed.
          </p>
          <div className="flex gap-4">
            <Link href="/about#privacy" className="hover:text-fcr-orange">Privacy</Link>
            <Link href="/about#terms" className="hover:text-fcr-orange">Terms</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
