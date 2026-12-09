import type { CSSProperties } from "react";
import Link from "next/link";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { Header } from "@/components/site/header";
import { Footer } from "@/components/site/footer";
import { JsonLd } from "@/components/site/json-ld";
import { SITE_URL, processSteps, services, unsplash } from "@/lib/site-data";

const tiles = [
  { n: "01", title: "Interiors with intention", type: "Interior design", href: "/services/interior-design", img: unsplash("1600210492486-724fe5c67fb0", 1600, 90) },
  { n: "02", title: "Walls that speak", type: "Art & murals", href: "/services/wall-murals", img: unsplash("1579783902614-a3fb3927b6a5", 1400, 90) },
  { n: "03", title: "The beauty of texture", type: "3D panels & finishes", href: "/services/3d-wall-panels", img: unsplash("1600607687939-ce8a6c25118c", 1400, 90) },
  { n: "04", title: "Objects that belong", type: "Furniture & decor", href: "/services/furniture", img: unsplash("1616486338812-3dadae4b4ace", 1600, 90) },
];

export default function Home() {
  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "ProfessionalService",
          name: "Utkala Wall Arts",
          url: SITE_URL,
          description: "Interior design in Bhubaneswar, Odisha — residential and commercial interiors, custom wall art, murals, 3D wall panels and turnkey execution.",
          areaServed: { "@type": "City", name: "Bhubaneswar" },
          address: { "@type": "PostalAddress", addressLocality: "Bhubaneswar", addressRegion: "Odisha", addressCountry: "IN" },
        }}
      />
      <Header />
      <main>
        <section className="hero">
          <div className="hero-bg" style={{ backgroundImage: `url('${unsplash("1600210492486-724fe5c67fb0", 2400, 95)}')` }} />
          <div className="hero-shade" />
          <div className="container-shell hero-content">
            <p data-hero-kicker className="eyebrow mb-7" style={{ color: "var(--linen)" }}>
              Interior Design in Bhubaneswar, Odisha · Utkala Wall Arts
            </p>
            <h1 data-hero-title className="font-display hero-title">
              <span className="hero-line">A quieter kind</span>
              <br />
              <span className="hero-line">of <em style={{ color: "var(--champagne)" }}>luxury.</em></span>
            </h1>
            <div data-hero-foot className="hero-bottom">
              <p>Thoughtful interior design, expressive walls and crafted details for homes and workspaces across Bhubaneswar.</p>
              <Link className="text-link" href="/projects">Explore selected projects <ArrowDown size={14} /></Link>
            </div>
          </div>
        </section>

        <section id="about" className="section-pad">
          <div className="container-shell split-heading">
            <div data-about-left>
              <p className="eyebrow section-kicker">The Utkala point of view</p>
              <p className="mt-5 text-xs uppercase tracking-[.16em] text-mocha">Material · Art · Atmosphere</p>
            </div>
            <div data-about-right>
              <h2 className="font-display">Good spaces don&apos;t ask for attention. They <em style={{ color: "var(--mocha)" }}>hold it.</em></h2>
              <p className="mt-8 max-w-xl text-sm leading-7 text-black/65">
                From a single considered feature wall to complete interior design in Bhubaneswar, we bring spatial planning, bespoke art and material craft into one experience.
              </p>
              <Link href="/interior-design-bhubaneswar" className="text-link mt-8">Interior design in Bhubaneswar <ArrowUpRight size={14} /></Link>
            </div>
          </div>
        </section>

        <section id="projects" className="container-shell pb-28">
          <div className="mb-12 flex items-end justify-between gap-8 reveal">
            <div>
              <p className="eyebrow section-kicker">Selected directions</p>
              <h2 className="font-display mt-4 text-5xl md:text-7xl">Selected <em>projects.</em></h2>
            </div>
            <Link className="text-link hidden sm:inline-flex" href="/projects">View all projects ↗</Link>
          </div>
          <div className="project-stack">
            {tiles.map((t, i) => (
              <Link key={t.n} href={t.href} className="project-card" style={{ "--stack-i": i } as CSSProperties}>
                <div className="card-image" style={{ backgroundImage: `url('${t.img}')` }} />
                <div className="project-card-copy">
                  <p className="eyebrow mb-4 text-white/75">{t.n} / {t.type}</p>
                  <h3>{t.title}</h3>
                </div>
              </Link>
            ))}
          </div>
          <p className="mt-5 text-[10px] text-black/45">Editorial inspiration imagery — not verified Utkala client projects.</p>
        </section>

        <section id="services" className="section-pad" style={{ background: "var(--paper)" }}>
          <div className="container-shell split-heading reveal">
            <div>
              <p className="eyebrow section-kicker">What we do</p>
              <p className="mt-5 text-xs uppercase tracking-widest text-mocha">From concept to completion</p>
            </div>
            <div>
              <h2 className="font-display">One vision. Every <em>detail.</em></h2>
              <div className="mt-10 grid gap-0 sm:grid-cols-2">
                {services.map((s) => (
                  <Link key={s.slug} href={`/services/${s.slug}`} className="group flex items-center justify-between border-t border-black/15 py-5 text-sm transition hover:text-mocha">
                    <span>{s.title}</span>
                    <ArrowUpRight size={16} className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </Link>
                ))}
              </div>
              <Link className="text-link mt-8" href="/services">Explore all services ↗</Link>
            </div>
          </div>
        </section>

        <section className="section-pad">
          <div className="container-shell grid gap-14 md:grid-cols-2 md:items-center">
            <div data-reveal-image className="aspect-[.9] bg-cover bg-center" style={{ backgroundImage: `url('${unsplash("1616486338812-3dadae4b4ace", 1400, 90)}')` }} />
            <div className="reveal">
              <p className="eyebrow section-kicker">Objects &amp; collections</p>
              <h2 className="font-display mt-6 text-6xl leading-none md:text-8xl">Found. Made. <em>Beloved.</em></h2>
              <p className="mt-8 max-w-md text-sm leading-7 text-black/65">Ready-stock pieces and made-to-order creations, selected for the way they live in a space.</p>
              <Link href="/collections" className="text-link mt-9">Explore collections ↗</Link>
            </div>
          </div>
        </section>

        <section className="section-pad" style={{ background: "var(--paper)" }}>
          <div className="container-shell">
            <div className="mb-12 reveal">
              <p className="eyebrow section-kicker">A clear, collaborative process</p>
              <h2 className="font-display mt-4 text-5xl md:text-7xl">From first thought <em>to final detail.</em></h2>
            </div>
            <div data-process-line className="process-line" />
            <div className="grid gap-8 pt-8 sm:grid-cols-2 lg:grid-cols-4">
              {processSteps.map(([n, t, c]) => (
                <div key={n} data-process-step>
                  <p className="eyebrow text-mocha">{n}</p>
                  <h3 className="font-display mt-5 text-3xl">{t}</h3>
                  <p className="mt-3 text-sm leading-6 text-black/65">{c}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="py-28" style={{ background: "var(--champagne)" }}>
          <div data-cta className="container-shell flex flex-col justify-between gap-10 md:flex-row md:items-end">
            <div>
              <p className="eyebrow text-espresso">Begin with a conversation</p>
              <h2 className="font-display mt-5 max-w-4xl text-6xl leading-none md:text-8xl">Your space,<br /><em>reimagined.</em></h2>
            </div>
            <Link href="/request-consultation" className="text-link">Request a consultation <ArrowUpRight size={15} /></Link>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
