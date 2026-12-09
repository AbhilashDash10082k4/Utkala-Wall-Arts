import Link from "next/link";
import { PageFrame } from "@/components/site/page-frame";
import { JsonLd } from "@/components/site/json-ld";
import { SITE_URL, pageMeta, services, unsplash } from "@/lib/site-data";

export const metadata = pageMeta(
  "Interior Design in Bhubaneswar, Odisha",
  "Residential and commercial interior design in Bhubaneswar by Utkala Wall Arts — bespoke space planning, custom wall art, 3D panels and turnkey execution.",
  "/interior-design-bhubaneswar"
);

export default function BhubaneswarPage() {
  return (
    <PageFrame
      kicker="Bhubaneswar, Odisha"
      title="Interior design in Bhubaneswar."
      lead="Thoughtful residential and commercial interior design in Bhubaneswar—combining climate-conscious materials, custom wall art, 3D wall panels and end-to-end execution."
    >
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Service",
          name: "Interior design in Bhubaneswar",
          serviceType: "Interior Design",
          areaServed: { "@type": "City", name: "Bhubaneswar" },
          provider: { "@type": "Organization", name: "Utkala Wall Arts", url: SITE_URL },
        }}
      />
      <section className="page-content">
        <div className="container-shell grid gap-14 md:grid-cols-2 md:items-center">
          <div data-reveal-image className="aspect-[1.05] bg-cover bg-center" style={{ backgroundImage: `url('${unsplash("1600210492486-724fe5c67fb0", 1400, 90)}')` }} />
          <div className="reveal">
            <p className="eyebrow section-kicker">Local studio</p>
            <h2 className="font-display mt-5 text-5xl">Crafted for Odisha homes &amp; workplaces.</h2>
            <p className="mt-6 text-sm leading-7 text-black/65">
              Every project begins with site measurements, daylight study, ventilation and durable local-ready finishes. We share clear scope and itemised quotations before site work starts.
            </p>
            <div className="mt-8 grid gap-3 sm:grid-cols-2">
              {services.map((s) => (
                <Link key={s.slug} href={`/services/${s.slug}`} className="border-t border-black/15 pt-3 text-sm transition hover:text-mocha">
                  {s.title} ↗
                </Link>
              ))}
            </div>
            <Link className="text-link mt-9" href="/request-consultation">Book a Bhubaneswar consultation ↗</Link>
          </div>
        </div>
      </section>
    </PageFrame>
  );
}
