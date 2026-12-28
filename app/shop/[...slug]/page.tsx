import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CATEGORIES } from "@/lib/data";
import CollectionClient, { Scope } from "./CollectionClient";

export function generateStaticParams() {
  const params: { slug: string[] }[] = [];
  for (const c of CATEGORIES) {
    params.push({ slug: [c.slug] });
    for (const s of c.subcategories) params.push({ slug: [c.slug, s.slug] });
  }
  params.push({ slug: ["new-arrivals"] });
  params.push({ slug: ["clearance"] });
  return params;
}

function resolveScope(slug: string[]): Scope | null {
  if (slug.length === 1) {
    if (slug[0] === "new-arrivals" || slug[0] === "clearance") {
      return { type: "special", special: slug[0] };
    }
    const cat = CATEGORIES.find((c) => c.slug === slug[0]);
    return cat ? { type: "category", category: cat.slug } : null;
  }
  if (slug.length === 2) {
    const cat = CATEGORIES.find((c) => c.slug === slug[0]);
    const sub = cat?.subcategories.find((s) => s.slug === slug[1]);
    return cat && sub
      ? { type: "subcategory", category: cat.slug, subcategory: sub.slug }
      : null;
  }
  return null;
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string[] }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const scope = resolveScope(slug);
  if (!scope) return { title: "Shop" };
  let title = "Shop";
  if (scope.type === "special") {
    title = scope.special === "new-arrivals" ? "New Arrivals" : "Clearance";
  } else if (scope.type === "category") {
    title = CATEGORIES.find((c) => c.slug === scope.category)?.name ?? "Shop";
  } else {
    title =
      CATEGORIES.find((c) => c.slug === scope.category)?.subcategories.find(
        (s) => s.slug === scope.subcategory
      )?.name ?? "Shop";
  }
  return {
    title,
    description: `Shop ${title} at Firstclass Racing — premium Australian karting parts and equipment.`,
  };
}

export default async function ShopPage({
  params,
}: {
  params: Promise<{ slug: string[] }>;
}) {
  const { slug } = await params;
  const scope = resolveScope(slug);
  if (!scope) notFound();
  return <CollectionClient scope={scope} />;
}
