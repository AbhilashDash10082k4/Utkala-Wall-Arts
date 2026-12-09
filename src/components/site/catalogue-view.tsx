import Link from "next/link";
import { PageFrame } from "@/components/site/page-frame";
import { JsonLd } from "@/components/site/json-ld";
import { SITE_URL, unsplash, type SiteItem } from "@/lib/site-data";

export function CatalogueGrid({
  kicker,
  title,
  lead,
  basePath,
  label,
  items,
  ctaText = "Explore ↗",
}: {
  kicker: string;
  title: string;
  lead: string;
  basePath: string;
  label: string;
  items: SiteItem[];
  ctaText?: string;
}) {
  return (
    <PageFrame kicker={kicker} title={title} lead={lead}>
      <section className="page-content">
        <div className="container-shell content-grid" data-stagger-grid>
          {items.map((item) => (
            <Link href={`${basePath}/${item.slug}`} className="content-card" key={item.slug}>
              <div className="content-card-image" style={{ backgroundImage: `url('${unsplash(item.image, 1000, 85)}')` }} />
              <div className="content-card-body">
                <p className="eyebrow section-kicker">{item.kicker ?? label}</p>
                <h2 className="mt-3 font-display text-[1.65rem] leading-tight">{item.title}</h2>
                <p className="mt-3 text-xs leading-6 text-black/60">{item.summary}</p>
                <span className="text-link mt-5">{ctaText}</span>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </PageFrame>
  );
}

export function ItemDetail({
  kicker,
  item,
  basePath,
  parentLabel,
  body,
  ctaHref = "/request-consultation",
  ctaLabel = "Discuss this project ↗",
  schemaType = "CreativeWork",
}: {
  kicker: string;
  item: SiteItem;
  basePath: string;
  parentLabel: string;
  body: string;
  ctaHref?: string;
  ctaLabel?: string;
  schemaType?: "Service" | "CreativeWork";
}) {
  return (
    <PageFrame kicker={kicker} title={item.title} lead={item.summary}>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
            { "@type": "ListItem", position: 2, name: parentLabel, item: `${SITE_URL}${basePath}` },
            { "@type": "ListItem", position: 3, name: item.title, item: `${SITE_URL}${basePath}/${item.slug}` },
          ],
        }}
      />
      {schemaType === "Service" && (
        <JsonLd
          data={{
            "@context": "https://schema.org",
            "@type": "Service",
            name: item.title,
            description: item.summary,
            areaServed: { "@type": "City", name: "Bhubaneswar" },
            provider: { "@type": "Organization", name: "Utkala Wall Arts", url: SITE_URL },
          }}
        />
      )}
      <section className="page-content">
        <div className="container-shell grid gap-14 md:grid-cols-2 md:items-center">
          <div className="aspect-[1.05] bg-cover bg-center reveal" data-reveal-image style={{ backgroundImage: `url('${unsplash(item.image, 1400, 90)}')` }} />
          <div className="reveal">
            <p className="eyebrow section-kicker">A considered approach</p>
            <h2 className="font-display mt-5 text-5xl">Designed around the <em>details.</em></h2>
            <p className="mt-6 text-sm leading-7 text-black/65">{body}</p>
            <Link className="text-link mt-8" href={ctaHref}>{ctaLabel}</Link>
          </div>
        </div>
      </section>
    </PageFrame>
  );
}
