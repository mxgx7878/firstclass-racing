"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef } from "react";
import Hero from "@/components/Hero";
import NewsletterForm from "@/components/NewsletterForm";
import ProductCard from "@/components/ProductCard";
import Reveal from "@/components/Reveal";
import SectionHeading from "@/components/SectionHeading";
import {
  ArrowRightIcon,
  ChevronLeftIcon,
  ChevronRightIcon,
  ShieldIcon,
  StarIcon,
  TruckIcon,
  WrenchIcon,
} from "@/components/Icons";
import { ARTICLES, BRANDS, px, SERVICES } from "@/lib/data";
import { useAllProducts } from "@/lib/store";

const BENEFITS = [
  { icon: TruckIcon, title: "Australia-Wide Shipping", text: "Shipping options across Australia, calculated at checkout." },
  { icon: StarIcon, title: "Premium Karting Brands", text: "Performance parts and equipment from leading karting brands." },
  { icon: ShieldIcon, title: "Secure Online Payments", text: "Protected checkout with cards and digital wallets." },
  { icon: WrenchIcon, title: "Expert Technical Support", text: "Advice from racers who prepare karts for a living." },
];

const CATEGORY_TILES = [
  { name: "Complete Karts", desc: "Race-ready karts and rolling chassis", href: "/shop/kart/complete-racing-karts", image: 5640618 },
  { name: "Engines", desc: "Complete engines and engine parts", href: "/shop/engines", image: 5640636 },
  { name: "Chassis Parts", desc: "Axles, brakes, steering and bodywork", href: "/shop/kart", image: 5640683 },
  { name: "Racing Tyres", desc: "Slicks and wets for every class", href: "/shop/consumables/racing-tyres", image: 5640688 },
  { name: "Racewear", desc: "Suits, helmets, gloves and protection", href: "/shop/racewear", image: 5640614 },
  { name: "Tools & Equipment", desc: "Setup, pit and workshop equipment", href: "/shop/tools", image: 5640692 },
  { name: "Data Logging", desc: "Alfano and MyChron systems", href: "/shop/tools/data-logging-systems", image: 28920609 },
  { name: "Consumables", desc: "Chains, oils, plugs and essentials", href: "/shop/consumables", image: 5640636 },
];

export default function HomePage() {
  const products = useAllProducts();
  const newArrivals = products.filter((p) => p.isNew);
  const featured = products.filter((p) => p.featured).slice(0, 10);
  const clearance = products.filter((p) => p.clearance);
  const railRef = useRef<HTMLDivElement>(null);

  const scrollRail = (dir: number) => {
    railRef.current?.scrollBy({ left: dir * 320, behavior: "smooth" });
  };

  return (
    <>
      {/* 1 — Hero */}
      <Hero />

      {/* 2 — Benefits bar */}
      <section className="border-b border-fcr-line bg-white">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-6 px-4 py-8 sm:grid-cols-2 sm:px-6 lg:grid-cols-4 lg:px-8">
          {BENEFITS.map((b) => (
            <div key={b.title} className="flex items-start gap-3">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center border border-fcr-line text-fcr-orange">
                <b.icon className="h-5 w-5" />
              </span>
              <div>
                <h3 className="font-display text-base font-bold uppercase tracking-wide">{b.title}</h3>
                <p className="mt-0.5 text-sm text-fcr-coal/70">{b.text}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 3 — Shop by category */}
      <section className="bg-fcr-mist">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
          <Reveal>
            <SectionHeading
              kicker="Browse the Store"
              title="Shop by Category"
              link={{ label: "View all products", href: "/shop/kart" }}
            />
          </Reveal>
          <div className="grid grid-cols-2 gap-3 md:grid-cols-4 md:gap-4">
            {CATEGORY_TILES.map((t, i) => (
              <Reveal key={t.name} delay={i * 60}>
                <Link
                  href={t.href}
                  className="group relative block overflow-hidden bg-fcr-ink"
                >
                  <div className="relative aspect-[4/3]">
                    <Image
                      src={px(t.image, 700)}
                      alt={t.name}
                      fill
                      sizes="(max-width: 768px) 50vw, 25vw"
                      className="object-cover opacity-80 transition-all duration-500 group-hover:scale-105 group-hover:opacity-100"
                    />
                  </div>
                  <div className="absolute inset-0 bg-gradient-to-t from-fcr-ink/90 via-fcr-ink/20 to-transparent" />
                  <div className="absolute inset-x-0 bottom-0 p-4">
                    <span className="mb-1 block h-[3px] w-8 bg-fcr-orange transition-all duration-300 group-hover:w-14" />
                    <h3 className="font-display text-lg font-bold uppercase leading-tight text-white md:text-xl">
                      {t.name}
                    </h3>
                    <p className="mt-0.5 hidden text-xs text-white/75 sm:block">{t.desc}</p>
                    <span className="mt-2 inline-flex items-center gap-1 font-display text-xs font-bold uppercase tracking-widest text-fcr-orange">
                      Shop Now
                      <ArrowRightIcon className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                    </span>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 4 — New arrivals carousel */}
      <section className="bg-white">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
          <Reveal>
            <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
              <SectionHeading kicker="Just Landed" title="New Arrivals" />
              <div className="flex gap-2">
                <button
                  onClick={() => scrollRail(-1)}
                  aria-label="Scroll new arrivals back"
                  className="flex h-10 w-10 items-center justify-center border border-fcr-line text-fcr-ink transition-colors hover:border-fcr-orange hover:bg-fcr-orange hover:text-white"
                >
                  <ChevronLeftIcon className="h-5 w-5" />
                </button>
                <button
                  onClick={() => scrollRail(1)}
                  aria-label="Scroll new arrivals forward"
                  className="flex h-10 w-10 items-center justify-center border border-fcr-line text-fcr-ink transition-colors hover:border-fcr-orange hover:bg-fcr-orange hover:text-white"
                >
                  <ChevronRightIcon className="h-5 w-5" />
                </button>
              </div>
            </div>
          </Reveal>
          <div
            ref={railRef}
            className="no-scrollbar -mx-4 flex snap-x snap-mandatory gap-4 overflow-x-auto px-4 pb-2 sm:-mx-6 sm:px-6 lg:-mx-8 lg:px-8"
          >
            {newArrivals.map((p) => (
              <div key={p.id} className="w-[240px] shrink-0 snap-start sm:w-[260px]">
                <ProductCard product={p} />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5 — Featured products */}
      <section className="bg-fcr-mist">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
          <Reveal>
            <SectionHeading
              kicker="Hand-Picked"
              title="Featured Products"
              link={{ label: "Shop all", href: "/shop/kart" }}
            />
          </Reveal>
          <div className="grid grid-cols-2 gap-3 md:grid-cols-3 md:gap-4 xl:grid-cols-5">
            {featured.map((p, i) => (
              <Reveal key={p.id} delay={(i % 5) * 50}>
                <ProductCard product={p} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 6 — Promotional campaigns */}
      <section className="bg-white">
        <div className="mx-auto grid max-w-7xl gap-4 px-4 py-14 sm:px-6 md:grid-cols-2 lg:px-8">
          <Reveal>
            <Link href="/shop/tools" className="group relative block overflow-hidden">
              <div className="relative aspect-[16/9]">
                <Image
                  src={px(9007061, 1200)}
                  alt="Karting performance equipment"
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </div>
              <div className="absolute inset-0 bg-gradient-to-r from-fcr-ink/85 via-fcr-ink/40 to-transparent" />
              <div className="absolute inset-0 flex flex-col justify-center p-6 md:p-10">
                <span className="mb-2 block h-[3px] w-10 bg-fcr-orange" />
                <h3 className="font-display text-3xl font-bold uppercase leading-none text-white md:text-4xl">
                  Built for Performance
                </h3>
                <p className="mt-2 max-w-sm text-sm text-white/80">
                  Data logging, setup equipment and pit gear that turns practice into podiums.
                </p>
                <span className="mt-4 inline-flex w-fit items-center gap-2 bg-fcr-orange px-5 py-2.5 font-display text-sm font-bold uppercase tracking-widest text-white transition-colors group-hover:bg-white group-hover:text-fcr-ink">
                  Explore Equipment <ArrowRightIcon className="h-4 w-4" />
                </span>
              </div>
            </Link>
          </Reveal>
          <Reveal delay={100}>
            <Link href="/shop/kart" className="group relative block overflow-hidden">
              <div className="relative aspect-[16/9]">
                <Image
                  src={px(13793257, 1200)}
                  alt="Kart racing at the circuit"
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </div>
              <div className="absolute inset-0 bg-gradient-to-r from-fcr-ink/85 via-fcr-ink/40 to-transparent" />
              <div className="absolute inset-0 flex flex-col justify-center p-6 md:p-10">
                <span className="mb-2 block h-[3px] w-10 bg-fcr-orange" />
                <h3 className="font-display text-3xl font-bold uppercase leading-none text-white md:text-4xl">
                  Ready for the Next Race?
                </h3>
                <p className="mt-2 max-w-sm text-sm text-white/80">
                  Complete karts, chassis parts and everything between the bumpers.
                </p>
                <span className="mt-4 inline-flex w-fit items-center gap-2 bg-fcr-orange px-5 py-2.5 font-display text-sm font-bold uppercase tracking-widest text-white transition-colors group-hover:bg-white group-hover:text-fcr-ink">
                  Shop Karting <ArrowRightIcon className="h-4 w-4" />
                </span>
              </div>
            </Link>
          </Reveal>
        </div>
      </section>

      {/* 7 — Shop by brand */}
      <section className="border-y border-fcr-line bg-white">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
          <Reveal>
            <SectionHeading kicker="Leading Manufacturers" title="Shop by Brand" />
          </Reveal>
          <div className="grid grid-cols-3 gap-px border border-fcr-line bg-fcr-line md:grid-cols-5">
            {BRANDS.map((b) => (
              <Link
                key={b}
                href={`/search?q=${encodeURIComponent(b)}`}
                className="flex items-center justify-center bg-white px-4 py-7 font-display text-lg font-bold uppercase tracking-wider text-fcr-coal transition-colors hover:bg-fcr-ink hover:text-fcr-orange md:text-xl"
              >
                {b}
              </Link>
            ))}
            <Link
              href="/shop/kart"
              className="flex items-center justify-center bg-fcr-mist px-4 py-7 font-display text-lg font-bold uppercase tracking-wider text-fcr-ink transition-colors hover:bg-fcr-orange hover:text-white md:text-xl"
            >
              + More
            </Link>
          </div>
          <p className="mt-3 text-xs text-fcr-coal/60">
            Brand names shown for navigation. Official logos are displayed only when authorised or supplied.
          </p>
        </div>
      </section>

      {/* 8 — Clearance */}
      <section className="bg-fcr-mist">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
          <Reveal>
            <SectionHeading
              kicker="Limited Stock"
              title="Clearance & Special Offers"
              link={{ label: "Shop all clearance", href: "/shop/clearance" }}
            />
          </Reveal>
          <div className="grid grid-cols-2 gap-3 md:grid-cols-3 md:gap-4 xl:grid-cols-4">
            {clearance.map((p, i) => (
              <Reveal key={p.id} delay={(i % 4) * 50}>
                <ProductCard product={p} />
              </Reveal>
            ))}
          </div>
          <p className="mt-4 text-xs text-fcr-coal/60">
            Clearance pricing shown is demonstration data. Real discounts will appear once actual pricing is supplied.
          </p>
        </div>
      </section>

      {/* 9 — Race team */}
      <section className="bg-fcr-ink text-white">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
          <div className="grid items-center gap-10 lg:grid-cols-2">
            <Reveal>
              <div className="relative aspect-[4/3] overflow-hidden">
                <Image
                  src={px(28773469, 1200)}
                  alt="Firstclass Racing karts prepared at the circuit"
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-fcr-ink/60 to-transparent" />
                <span className="absolute bottom-4 left-4 bg-fcr-orange px-3 py-1.5 font-display text-xs font-bold uppercase tracking-widest">
                  The Team Behind the Store
                </span>
              </div>
            </Reveal>
            <Reveal delay={100}>
              <p className="mb-2 flex items-center gap-2 font-display text-sm font-bold uppercase tracking-[0.25em] text-fcr-orange">
                <span className="inline-block h-[2px] w-8 bg-fcr-orange" /> Firstclass Racing Team
              </p>
              <h2 className="font-display text-3xl font-bold uppercase leading-tight md:text-4xl">
                More Than a Karting Store. Built Around Racing.
              </h2>
              <p className="mt-4 leading-relaxed text-white/75">
                Firstclass Racing brings together a passion for karting, competitive motorsport
                and performance. Explore our team, racing activities and specialist services.
              </p>
              <Link
                href="/race-team"
                className="mt-6 inline-flex items-center gap-2 bg-fcr-orange px-6 py-3 font-display text-sm font-bold uppercase tracking-widest text-white transition-colors hover:bg-white hover:text-fcr-ink"
              >
                Discover Our Race Team <ArrowRightIcon className="h-4 w-4" />
              </Link>
            </Reveal>
          </div>

          <div className="mt-12 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {SERVICES.map((s, i) => (
              <Reveal key={s.slug} delay={(i % 3) * 60}>
                <Link
                  href={`/race-team/${s.slug}`}
                  className="group block border border-white/15 bg-white/5 p-5 transition-colors hover:border-fcr-orange"
                >
                  <span className="mb-2 block h-[3px] w-8 bg-fcr-orange" />
                  <h3 className="font-display text-lg font-bold uppercase tracking-wide group-hover:text-fcr-orange">
                    {s.name}
                  </h3>
                  <p className="mt-1 text-sm text-white/65">{s.tagline}</p>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 10 — Why Firstclass Racing */}
      <section className="bg-white">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 py-16 sm:px-6 lg:grid-cols-2 lg:px-8">
          <Reveal>
            <p className="mb-2 flex items-center gap-2 font-display text-sm font-bold uppercase tracking-[0.25em] text-fcr-orange">
              <span className="inline-block h-[2px] w-8 bg-fcr-orange" /> Why Firstclass Racing
            </p>
            <h2 className="font-display text-3xl font-bold uppercase leading-tight md:text-4xl">
              Driven by Karting. Built on Knowledge.
            </h2>
            <p className="mt-4 leading-relaxed text-fcr-coal/80">
              Firstclass Racing exists because we live this sport. Every product in our store is
              chosen by people who prepare karts, tune engines and race at the circuit — so the
              advice you get is the same advice we use on our own karts.
            </p>
            <ul className="mt-6 space-y-3">
              {[
                "Motorsport passion in every recommendation",
                "Performance-focused equipment, tested at the track",
                "Deep karting knowledge across chassis and engines",
                "A racing culture that supports every level of competitor",
                "A customer experience built around racers, not transactions",
              ].map((point) => (
                <li key={point} className="flex items-start gap-3 text-sm text-fcr-coal/85">
                  <span className="mt-1.5 h-2 w-2 shrink-0 bg-fcr-orange" />
                  {point}
                </li>
              ))}
            </ul>
            <Link
              href="/about"
              className="mt-7 inline-flex items-center gap-2 border-2 border-fcr-ink px-6 py-3 font-display text-sm font-bold uppercase tracking-widest text-fcr-ink transition-colors hover:border-fcr-orange hover:bg-fcr-orange hover:text-white"
            >
              Our Story <ArrowRightIcon className="h-4 w-4" />
            </Link>
          </Reveal>
          <Reveal delay={100}>
            <div className="grid grid-cols-2 gap-3">
              <div className="relative aspect-[3/4] overflow-hidden">
                <Image src={px(5640614, 800)} alt="Racer in full gear" fill sizes="40vw" className="object-cover" />
              </div>
              <div className="relative mt-8 aspect-[3/4] overflow-hidden">
                <Image src={px(5640692, 800)} alt="Team preparing karts" fill sizes="40vw" className="object-cover" />
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 11 — Technical knowledge centre */}
      <section className="bg-fcr-mist">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
          <Reveal>
            <SectionHeading
              kicker="Technical Knowledge Centre"
              title="Set Up. Tune. Go Faster."
              link={{ label: "Explore technical resources", href: "/knowledge" }}
            />
          </Reveal>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {ARTICLES.map((a, i) => (
              <Reveal key={a.slug} delay={(i % 3) * 60}>
                <Link href={`/knowledge/${a.slug}`} className="group block h-full bg-white shadow-card">
                  <div className="relative aspect-[16/9] overflow-hidden">
                    <Image
                      src={px(a.image, 800)}
                      alt={a.title}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <span className="absolute left-3 top-3 bg-fcr-orange px-2 py-0.5 font-display text-[11px] font-bold uppercase tracking-wider text-white">
                      {a.category}
                    </span>
                  </div>
                  <div className="p-5">
                    <h3 className="font-display text-lg font-bold leading-tight group-hover:text-fcr-orange">
                      {a.title}
                    </h3>
                    <p className="mt-1.5 line-clamp-2 text-sm text-fcr-coal/70">{a.excerpt}</p>
                    <span className="mt-3 inline-flex items-center gap-1 font-display text-xs font-bold uppercase tracking-widest text-fcr-ink group-hover:text-fcr-orange">
                      Read guide <ArrowRightIcon className="h-3.5 w-3.5" />
                    </span>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 12 — Newsletter */}
      <section className="bg-fcr-ink">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
          <div className="grid items-center gap-8 lg:grid-cols-2">
            <Reveal>
              <h2 className="font-display text-3xl font-bold uppercase leading-tight text-white md:text-4xl">
                Stay Ahead of the Grid.
              </h2>
              <p className="mt-3 max-w-lg text-white/70">
                Get updates on new products, racing equipment, special offers and Firstclass
                Racing news.
              </p>
            </Reveal>
            <Reveal delay={100}>
              <NewsletterForm dark />
            </Reveal>
          </div>
        </div>
      </section>
    </>
  );
}
