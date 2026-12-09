import type { CSSProperties } from "react";
import Link from "next/link";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { Header } from "@/components/site/header";
import { Footer } from "@/components/site/footer";

const tiles = [
  { n: "01", title: "Interiors with intention", type: "Interior design", href: "/services/interior-design", img: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1600&q=90" },
  { n: "02", title: "Walls that speak", type: "Art & murals", href: "/services/wall-murals", img: "https://images.unsplash.com/photo-1579783902614-a3fb3927b6a5?auto=format&fit=crop&w=1400&q=90" },
  { n: "03", title: "The beauty of texture", type: "3D panels & finishes", href: "/services/3d-wall-panels", img: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1400&q=90" },
  { n: "04", title: "Objects that belong", type: "Furniture & decor", href: "/services/furniture", img: "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=1600&q=90" },
];

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <section className="hero">
          <div className="hero-bg" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=2400&q=95')" }} />
          <div className="hero-shade" />
          <div className="container-shell hero-content">
            <p data-hero-kicker className="eyebrow mb-7" style={{ color: "var(--linen)" }}>Utkala Wall Arts · Bhubaneswar, Odisha</p>
            <h1 data-hero-title className="font-display hero-title">A quieter kind<br />of <em style={{ color: "var(--champagne)" }}>luxury.</em></h1>
            <div data-hero-foot className="hero-bottom">
              <p>Thoughtful interiors, expressive walls and crafted details for spaces that feel entirely your own.</p>
              <Link className="text-link" href="/projects">Explore selected projects <ArrowDown size={14} /></Link>
            </div>
          </div>
        </section>

        <section className="section-pad">
          <div className="container-shell split-heading reveal">
            <div>
              <p className="eyebrow section-kicker">The Utkala point of view</p>
              <p className="mt-5 text-xs uppercase tracking-[.16em] text-mocha">Material · Art · Atmosphere</p>
            </div>
            <div>
              <h2 className="font-display">Good spaces don&apos;t ask for attention. They <em style={{ color: "var(--mocha)" }}>hold it.</em></h2>
              <p className="mt-8 max-w-xl text-sm leading-7 text-black/60">From a single considered wall to a complete interior, we bring design, art and material into one thoughtful experience.</p>
              <Link href="/about" className="text-link mt-8">Discover our approach <ArrowUpRight size={14} /></Link>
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

        <section className="section-pad" style={{ background: "var(--paper)" }}>
          <div className="container-shell split-heading reveal">
            <div>
              <p className="eyebrow section-kicker">What we do</p>
              <p className="mt-5 text-xs uppercase tracking-widest text-mocha">From concept to completion</p>
            </div>
            <div>
              <h2 className="font-display">One vision. Every <em>detail.</em></h2>
              <div className="mt-10 grid gap-0 sm:grid-cols-2">
                {[
                  ["Interior design", "/services/interior-design"],
                  ["Interior execution", "/services/interior-execution"],
                  ["Wall art & murals", "/services/wall-art"],
                  ["3D panels & textures", "/services/3d-wall-panels"],
                  ["Furniture & decor", "/services/furniture"],
                  ["Custom artwork", "/services/wall-murals"],
                ].map(([n, h]) => (
                  <Link key={h} href={h} className="flex items-center justify-between border-t border-black/15 py-5 text-sm">{n}<ArrowUpRight size={16} /></Link>
                ))}
              </div>
              <Link className="text-link mt-8" href="/services">Explore all services ↗</Link>
            </div>
          </div>
        </section>

        <section className="section-pad">
          <div className="container-shell grid gap-14 md:grid-cols-2 md:items-center">
            <div className="reveal aspect-[.9] bg-cover bg-center" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=1400&q=90')" }} />
            <div className="reveal">
              <p className="eyebrow section-kicker">Objects &amp; collections</p>
              <h2 className="font-display mt-6 text-6xl leading-none md:text-8xl">Found. Made. <em>Beloved.</em></h2>
              <p className="mt-8 max-w-md text-sm leading-7 text-black/60">Ready-stock pieces and made-to-order creations, selected for the way they live in a space.</p>
              <Link href="/collections" className="text-link mt-9">Explore collections ↗</Link>
            </div>
          </div>
        </section>

        <section className="py-28" style={{ background: "var(--champagne)" }}>
          <div className="container-shell flex flex-col justify-between gap-10 md:flex-row md:items-end reveal">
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
