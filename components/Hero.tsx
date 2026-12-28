"use client";

import Image from "next/image";
import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import { px } from "@/lib/data";
import { useStore } from "@/lib/store";
import { ArrowRightIcon, ChevronLeftIcon, ChevronRightIcon } from "./Icons";
import ShatterGlass from "./ShatterGlass";

interface Slide {
  image: string;
  kicker: string;
  headline?: string; // falls back to admin-editable headline for slide 0
  copy: string;
  primary: { label: string; href: string };
  secondary: { label: string; href: string };
}

const SLIDES: Slide[] = [
  {
    image: px(5640592, 1920),
    kicker: "Firstclass Racing — Australia",
    copy: "Explore premium karting parts, engines, racing equipment and everything you need to perform on track.",
    primary: { label: "Shop Now", href: "/shop/kart" },
    secondary: { label: "Explore Firstclass Racing", href: "/race-team" },
  },
  {
    image: px(28862206, 1920),
    kicker: "Engines & Performance",
    headline: "PERFORMANCE WITHOUT COMPROMISE.",
    copy: "Complete race engines and engine components from the brands that power Australian karting.",
    primary: { label: "Shop Engines", href: "/shop/engines" },
    secondary: { label: "Technical Support", href: "/knowledge" },
  },
  {
    image: px(12797366, 1920),
    kicker: "Racewear & Driver Gear",
    headline: "BUILT FOR RACERS. DRIVEN BY PERFORMANCE.",
    copy: "CIK-FIA approved suits, helmets, gloves and protection — gear up for your next race.",
    primary: { label: "Shop Racewear", href: "/shop/racewear" },
    secondary: { label: "New Arrivals", href: "/shop/new-arrivals" },
  },
];

export default function Hero() {
  const { content } = useStore();
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const timer = useRef<ReturnType<typeof setInterval> | null>(null);

  const go = useCallback((i: number) => {
    setIndex((prev) => (i + SLIDES.length) % SLIDES.length);
  }, []);

  useEffect(() => {
    if (paused) return;
    timer.current = setInterval(() => setIndex((i) => (i + 1) % SLIDES.length), 7000);
    return () => {
      if (timer.current) clearInterval(timer.current);
    };
  }, [paused]);

  return (
    <section
      className="relative h-[520px] overflow-hidden bg-fcr-ink md:h-[640px]"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      aria-roledescription="carousel"
      aria-label="Featured promotions"
    >
      {/* Slides */}
      {SLIDES.map((slide, i) => (
        <div
          key={slide.image}
          className={`absolute inset-0 transition-opacity duration-1000 ${
            i === index ? "z-10 opacity-100" : "z-0 opacity-0"
          }`}
          aria-hidden={i !== index}
        >
          <div className={i === index ? "animate-kenburns h-full w-full" : "h-full w-full"}>
            <Image
              src={slide.image}
              alt=""
              fill
              priority={i === 0}
              sizes="100vw"
              className="object-cover"
            />
          </div>
          <div className="absolute inset-0 bg-gradient-to-r from-fcr-ink/90 via-fcr-ink/55 to-fcr-ink/10" />
          <div className="absolute inset-0 bg-gradient-to-t from-fcr-ink/70 via-transparent to-transparent" />
        </div>
      ))}

      {/* Signature shattered-glass effect (first load) */}
      <div className="absolute inset-0 z-20">
        <ShatterGlass />
      </div>

      {/* Content */}
      <div className="relative z-30 mx-auto flex h-full max-w-7xl flex-col justify-center px-4 sm:px-6 lg:px-8">
        <div key={index} className="max-w-2xl animate-fade-up">
          <p className="mb-3 flex items-center gap-3 font-display text-sm font-bold uppercase tracking-[0.25em] text-fcr-orange">
            <span className="inline-block h-[2px] w-10 bg-fcr-orange" />
            {SLIDES[index].kicker}
          </p>
          <h1 className="font-display text-5xl font-bold uppercase leading-[0.95] tracking-tight text-white md:text-7xl">
            {SLIDES[index].headline ?? content.heroHeadline}
          </h1>
          <p className="mt-4 max-w-xl text-base leading-relaxed text-white/85 md:text-lg">
            {SLIDES[index].copy}
          </p>
          <div className="mt-7 flex flex-wrap gap-3">
            <Link
              href={SLIDES[index].primary.href}
              className="group inline-flex items-center gap-2 bg-fcr-orange px-7 py-3.5 font-display text-base font-bold uppercase tracking-widest text-white transition-colors hover:bg-white hover:text-fcr-ink"
            >
              {SLIDES[index].primary.label}
              <ArrowRightIcon className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>
            <Link
              href={SLIDES[index].secondary.href}
              className="inline-flex items-center gap-2 border-2 border-white/70 px-7 py-3.5 font-display text-base font-bold uppercase tracking-widest text-white transition-colors hover:border-fcr-orange hover:text-fcr-orange"
            >
              {SLIDES[index].secondary.label}
            </Link>
          </div>
        </div>
      </div>

      {/* Controls */}
      <div className="absolute bottom-6 right-4 z-30 flex items-center gap-2 sm:right-6 lg:right-8">
        <button
          onClick={() => go(index - 1)}
          aria-label="Previous slide"
          className="flex h-10 w-10 items-center justify-center border border-white/40 text-white transition-colors hover:border-fcr-orange hover:bg-fcr-orange"
        >
          <ChevronLeftIcon className="h-5 w-5" />
        </button>
        <button
          onClick={() => go(index + 1)}
          aria-label="Next slide"
          className="flex h-10 w-10 items-center justify-center border border-white/40 text-white transition-colors hover:border-fcr-orange hover:bg-fcr-orange"
        >
          <ChevronRightIcon className="h-5 w-5" />
        </button>
      </div>
      <div className="absolute bottom-8 left-1/2 z-30 flex -translate-x-1/2 gap-2">
        {SLIDES.map((_, i) => (
          <button
            key={i}
            onClick={() => go(i)}
            aria-label={`Go to slide ${i + 1}`}
            className={`h-1.5 transition-all ${
              i === index ? "w-10 bg-fcr-orange" : "w-5 bg-white/50 hover:bg-white"
            }`}
          />
        ))}
      </div>
    </section>
  );
}
