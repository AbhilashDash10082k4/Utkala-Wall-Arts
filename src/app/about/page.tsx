import Link from "next/link";
import { PageFrame } from "@/components/site/page-frame";
import { pageMeta, processSteps, unsplash } from "@/lib/site-data";

export const metadata = pageMeta(
  "About | Interior Design Studio in Bhubaneswar",
  "Utkala Wall Arts unites interior design, wall art, murals, 3D panels and execution for homes and commercial spaces in Bhubaneswar, Odisha.",
  "/about"
);

export default function AboutPage() {
  return (
    <PageFrame
      kicker="About Utkala Wall Arts"
      title="Spaces shaped around you."
      lead="Utkala Wall Arts brings interior design, wall art, murals, textured panels and decor together for residential and commercial spaces in Bhubaneswar."
    >
      <section className="page-content">
        <div className="container-shell grid gap-12 md:grid-cols-2 md:items-center">
          <div data-reveal-image className="aspect-[1.1] bg-cover bg-center" style={{ backgroundImage: `url('${unsplash("1600210492486-724fe5c67fb0", 1400, 90)}')` }} />
          <div className="reveal">
            <p className="eyebrow section-kicker">Our approach</p>
            <div className="mt-7 grid gap-7">
              {processSteps.map(([n, t, c]) => (
                <div key={n} className="grid grid-cols-[44px_1fr] gap-4 border-t border-black/15 pt-5">
                  <span className="eyebrow text-mocha">{n}</span>
                  <div>
                    <h2 className="font-display text-3xl">{t}</h2>
                    <p className="mt-2 text-sm text-black/65">{c}</p>
                  </div>
                </div>
              ))}
            </div>
            <Link href="/request-consultation" className="text-link mt-10">Start a project ↗</Link>
          </div>
        </div>
      </section>
    </PageFrame>
  );
}
