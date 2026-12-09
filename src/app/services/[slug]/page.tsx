import { notFound } from "next/navigation";
import { ItemDetail } from "@/components/site/catalogue-view";
import { pageMeta, services } from "@/lib/site-data";

export const generateStaticParams = () => services.map((s) => ({ slug: s.slug }));

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const s = services.find((x) => x.slug === slug);
  return s ? pageMeta(`${s.title} in Bhubaneswar`, s.summary, `/services/${s.slug}`) : {};
}

export default async function ServiceDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const s = services.find((x) => x.slug === slug);
  if (!s) notFound();

  return (
    <ItemDetail
      kicker="What we create"
      item={s}
      basePath="/services"
      parentLabel="Services"
      schemaType="Service"
      ctaLabel="Discuss this service ↗"
      body="Every project begins with the space, the people who use it and the outcome they want. We develop a clear design direction, confirm materials and share a tailored quotation before work begins in Bhubaneswar."
    />
  );
}
