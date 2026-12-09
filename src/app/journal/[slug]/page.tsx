import Link from "next/link";
import { notFound } from "next/navigation";
import { PageFrame } from "@/components/site/page-frame";
import { JsonLd } from "@/components/site/json-ld";
import { SITE_URL, articles, pageMeta } from "@/lib/site-data";

export const generateStaticParams = () => articles.map((a) => ({ slug: a.slug }));

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const a = articles.find((x) => x.slug === slug);
  return a ? pageMeta(a.title, a.summary, `/journal/${a.slug}`) : {};
}

export default async function ArticlePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const a = articles.find((x) => x.slug === slug);
  if (!a) notFound();

  return (
    <PageFrame kicker={`Journal / ${a.kicker ?? "Guide"}`} title={a.title} lead={a.summary}>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Article",
          headline: a.title,
          description: a.summary,
          publisher: { "@type": "Organization", name: "Utkala Wall Arts", url: SITE_URL },
        }}
      />
      <section className="page-content">
        <article className="container-shell max-w-3xl reveal">
          <p className="eyebrow section-kicker">Editorial preview</p>
          <p className="mt-6 text-sm leading-8 text-black/65">
            Start by understanding the room proportions, natural light and daily circulation before choosing finishes or artworks. In Bhubaneswar&apos;s climate, moisture-resistant wall substrates, breathable mineral plasters and durable joinery matter as much as colour palette.
          </p>
          <p className="mt-6 text-sm leading-8 text-black/65">
            Compare physical material samples in situ under both morning and evening lighting so textures, brass accents and timber tones feel coherent with the architecture.
          </p>
          <Link className="text-link mt-10" href="/request-consultation">Talk to the team ↗</Link>
        </article>
      </section>
    </PageFrame>
  );
}
