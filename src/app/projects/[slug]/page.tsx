import { notFound } from "next/navigation";
import { ItemDetail } from "@/components/site/catalogue-view";
import { pageMeta, projects } from "@/lib/site-data";

export const generateStaticParams = () => projects.map((p) => ({ slug: p.slug }));

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const p = projects.find((x) => x.slug === slug);
  return p ? pageMeta(p.title, p.summary, `/projects/${p.slug}`) : {};
}

export default async function ProjectDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const p = projects.find((x) => x.slug === slug);
  if (!p) notFound();

  return (
    <ItemDetail
      kicker="Selected projects"
      item={p}
      basePath="/projects"
      parentLabel="Projects"
      ctaLabel="Enquire about a similar project ↗"
      body="Editorial project concept showing material direction, lighting balance and spatial proportion. Verified specifications and project case notes will be published upon client sign-off."
    />
  );
}
