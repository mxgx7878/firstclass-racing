import type { Metadata } from "next";
import Link from "next/link";
import { ARTICLES } from "@/lib/data";

export const metadata: Metadata = {
  title: "Technical Knowledge Centre",
  description: "Kart setup guides, engine tuning resources, reference charts, and downloadable manuals.",
};

export default function KnowledgeCentrePage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="border-l-4 border-fcr-orange pl-4">
        <p className="font-display text-xs font-bold uppercase tracking-[0.2em] text-fcr-orange">
          Technical Support
        </p>
        <h1 className="font-display text-4xl font-bold uppercase tracking-tight md:text-5xl">
          Technical Knowledge Centre
        </h1>
        <p className="mt-2 max-w-2xl text-sm text-fcr-coal/75">
          Placeholder structure for kart setup guides, engine maintenance, gear ratio charts, fuel and oil information, and manufacturer manuals. Verified technical specifications will be published once supplied.
        </p>
      </div>

      <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {ARTICLES.map((article) => (
          <article
            key={article.slug}
            className="flex flex-col border border-fcr-line bg-white p-6 transition-colors hover:border-fcr-orange"
          >
            <span className="font-display text-[11px] font-bold uppercase tracking-[0.2em] text-fcr-orange">
              {article.category}
            </span>
            <h2 className="mt-2 font-display text-2xl font-bold uppercase leading-tight">
              {article.title}
            </h2>
            <p className="mt-2 flex-1 text-sm leading-relaxed text-fcr-coal/75">
              {article.excerpt}
            </p>
            <div className="mt-5 flex items-center justify-between border-t border-fcr-line pt-3 text-xs uppercase tracking-wider text-fcr-coal/60">
              <span>Guide</span>
              <Link href="/contact" className="font-bold text-fcr-orange hover:underline">
                Request Info
              </Link>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
