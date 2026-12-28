import Link from "next/link";
import { ArrowRightIcon } from "./Icons";

export default function SectionHeading({
  kicker,
  title,
  link,
  dark = false,
}: {
  kicker: string;
  title: string;
  link?: { label: string; href: string };
  dark?: boolean;
}) {
  return (
    <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
      <div>
        <p className="mb-1 flex items-center gap-2 font-display text-sm font-bold uppercase tracking-[0.25em] text-fcr-orange">
          <span className="inline-block h-[2px] w-8 bg-fcr-orange" />
          {kicker}
        </p>
        <h2
          className={`font-display text-3xl font-bold uppercase leading-none tracking-tight md:text-4xl ${
            dark ? "text-white" : "text-fcr-ink"
          }`}
        >
          {title}
        </h2>
      </div>
      {link && (
        <Link
          href={link.href}
          className={`group inline-flex items-center gap-2 font-display text-sm font-bold uppercase tracking-widest ${
            dark ? "text-white hover:text-fcr-orange" : "text-fcr-ink hover:text-fcr-orange"
          }`}
        >
          {link.label}
          <ArrowRightIcon className="h-4 w-4 transition-transform group-hover:translate-x-1" />
        </Link>
      )}
    </div>
  );
}
