import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { products } from "@/lib/content";
import { ScaffoldPage } from "@/components/ScaffoldPage";

/**
 * FUTURE ROUTE — architected, not yet built.
 *
 * Individual product pages for Netram and Build Brain, keyed by the same slug
 * used in lib/content.ts. The route, params, and metadata are wired now; the
 * full product narrative (modules, screenshots, pricing, pilot details) slots
 * in here later. Until then it renders an honest, in-development scaffold.
 */

export function generateStaticParams() {
  return products.map((product) => ({ slug: product.slug }));
}

export function generateMetadata({
  params,
}: {
  params: { slug: string };
}): Metadata {
  const product = products.find((p) => p.slug === params.slug);
  if (!product) return {};
  return {
    title: product.name,
    description: product.summary,
  };
}

export default function ProductPage({ params }: { params: { slug: string } }) {
  const product = products.find((p) => p.slug === params.slug);
  if (!product) notFound();

  return (
    <ScaffoldPage
      eyebrow={`${product.kind} · ${product.statusLabel}`}
      title={`${product.name} — a closer look is coming.`}
      blurb={`${product.summary} This dedicated page is in preparation alongside the product itself. Register your interest and we'll bring you in as pilot access opens.`}
    />
  );
}
