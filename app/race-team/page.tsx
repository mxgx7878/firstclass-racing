import type { Metadata } from "next";
import Link from "next/link";
import { SERVICES } from "@/lib/data";

export const metadata: Metadata = {
  title: "Race Team & Motorsport Services",
  description: "Explore Firstclass Racing arrive and drive, driver coaching, kart preparation, trackside support, and transport services.",
};

export default function RaceTeamPage() {
  return (
    <div>
      <section className="bg-fcr-ink py-16 text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="font-display text-xs font-bold uppercase tracking-[0.25em] text-fcr-orange">
            Firstclass Racing Team
          </p>
          <h1 className="mt-2 font-display text-4xl font-bold uppercase tracking-tight md:text-6xl">
            More Than a Karting Store.
            <br />
            Built Around Racing.
          </h1>
          <p className="mt-4 max-w-2xl text-sm leading-relaxed text-white/75 md:text-base">
            Firstclass Racing brings together a passion for karting, competitive motorsport, and performance. Explore our team services and send an enquiry for availability and pricing.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link
              href="/contact"
              className="bg-fcr-orange px-6 py-3 font-display text-sm font-bold uppercase tracking-widest text-white hover:bg-white hover:text-fcr-ink"
            >
              Enquire Now
            </Link>
            <Link
              href="/shop/kart"
              className="border border-white/40 px-6 py-3 font-display text-sm font-bold uppercase tracking-widest text-white hover:border-fcr-orange hover:text-fcr-orange"
            >
              Shop Karting
            </Link>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((svc) => (
            <div key={svc.slug} className="flex flex-col border border-fcr-line bg-white p-6 hover:border-fcr-orange">
              <h2 className="font-display text-2xl font-bold uppercase">{svc.name}</h2>
              <p className="mt-2 flex-1 text-sm leading-relaxed text-fcr-coal/75">{svc.description}</p>
              <Link
                href={`/contact?type=${encodeURIComponent(svc.name)}`}
                className="mt-5 inline-flex items-center font-display text-xs font-bold uppercase tracking-widest text-fcr-orange hover:text-fcr-ink"
              >
                Enquire about {svc.name} →
              </Link>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
