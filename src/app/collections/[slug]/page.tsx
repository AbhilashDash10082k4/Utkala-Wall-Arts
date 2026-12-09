import { notFound } from "next/navigation";
import { ItemDetail } from "@/components/site/catalogue-view";
import { collections, pageMeta } from "@/lib/site-data";

export const generateStaticParams = () => collections.map((c) => ({ slug: c.slug }));

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const c = collections.find((x) => x.slug === slug);
  return c ? pageMeta(c.title, c.summary, `/collections/${c.slug}`) : {};
}

export default async function CollectionDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const c = collections.find((x) => x.slug === slug);
  if (!c) notFound();

  return (
    <ItemDetail
      kicker="Collections"
      item={c}
      basePath="/collections"
      parentLabel="Collections"
      ctaLabel="Enquire about this piece ↗"
      body="Specifications, dimensions, material finishes and availability are shared per enquiry. Ready-stock and custom-sized orders are fulfilled for Bhubaneswar and Odisha."
    />
  );
}
