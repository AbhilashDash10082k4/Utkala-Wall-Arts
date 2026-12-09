import { ArrowDown, ArrowUpRight, MoveUpRight } from "lucide-react";
import { Header } from "@/components/site/header";
import { Footer } from "@/components/site/footer";
import { ProjectStack } from "@/components/site/project-stack";

const services = [
  { no: "01", title: "Interior design", copy: "Considered spaces shaped around the way you live and work.", image: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1000&q=85" },
  { no: "02", title: "Wall art & murals", copy: "Artistic details that give your walls a point of view.", image: "https://images.unsplash.com/photo-1579783902614-a3fb3927b6a5?auto=format&fit=crop&w=1000&q=85" },
  { no: "03", title: "3D panels & textures", copy: "Tactile finishes, depth and material-led character.", image: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1000&q=85" },
  { no: "04", title: "Furniture & decor", copy: "The finishing pieces that make a room come together.", image: "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=1000&q=85" },
];

export default function Home() {
  return (
    <main>
      <section className="relative min-h-[760px] h-[100svh] max-h-[1040px] overflow-hidden bg-charcoal text-white">
        <div className="hero-reveal absolute inset-0 image-cover" style={{ backgroundImage: "linear-gradient(90deg,rgba(25,27,23,.72),rgba(25,27,23,.18)),url('https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=2400&q=90')" }} />
        <div className="absolute inset-0 bg-gradient-to-t from-charcoal/35 via-transparent to-charcoal/15" />
        <Header />
        <div className="container-shell relative z-10 flex h-full items-end pb-20 pt-32 md:pb-28">
          <div className="hero-copy max-w-5xl">
            <p className="eyebrow mb-7 text-sand">Interior design · Wall art · Custom spaces</p>
            <h1 className="font-display max-w-5xl text-[clamp(3.8rem,9.2vw,9rem)] leading-[.86] tracking-[-.065em]">A more <em className="text-sand">personal</em><br/>kind of beautiful.</h1>
            <div className="mt-9 flex flex-col gap-8 sm:flex-row sm:items-end sm:justify-between">
              <p className="max-w-md text-sm leading-7 text-white/75 md:text-base">Thoughtful interiors and distinctive wall expressions, designed to make every space feel unmistakably yours.</p>
              <a href="#contact" className="inline-flex w-fit items-center gap-4 border-b border-white/60 pb-3 text-xs uppercase tracking-[.16em]">Discuss your space <ArrowUpRight size={16}/></a>
            </div>
          </div>
        </div>
        <div className="absolute bottom-8 right-8 hidden items-center gap-3 text-[9px] uppercase tracking-[.2em] text-white/65 md:flex"><ArrowDown size={13}/> Scroll to explore</div>
      </section>

      <section id="about" className="section-pad">
        <div className="container-shell grid gap-12 md:grid-cols-[.7fr_1.3fr] md:gap-24">
          <div><p className="eyebrow text-olive">The Utkala approach</p><p className="mt-5 text-xs uppercase tracking-[.16em] text-earth">Rooted in detail. Made for living.</p></div>
          <div>
            <h2 className="font-display max-w-4xl text-4xl leading-[1.08] md:text-6xl">A space is more than what fills it. It is how it <em className="text-earth">makes you feel.</em></h2>
            <p className="mt-7 max-w-2xl text-sm leading-7 text-charcoal/65">From a single expressive wall to a complete interior, Utkala Wall Arts brings design, art and material together. We work with you to shape a clear idea into a space with warmth, character and purpose.</p>
          </div>
        </div>
      </section>

      <section id="projects" className="bg-[#e9e3d8] py-20 md:py-28">
        <div className="container-shell">
          <div className="mb-12 flex flex-col justify-between gap-5 md:mb-16 md:flex-row md:items-end">
            <div><p className="eyebrow text-olive">A world of possibilities</p><h2 className="font-display mt-4 text-5xl md:text-7xl">Made to <em className="text-earth">move you.</em></h2></div>
            <p className="max-w-sm text-sm leading-6 text-charcoal/60">Explore a few visual directions across interiors, art and materials. Replace these inspiration images with approved Utkala project photography before launch.</p>
          </div>
          <ProjectStack />
        </div>
      </section>

      <section id="services" className="section-pad">
        <div className="container-shell">
          <div className="mb-12 flex flex-col justify-between gap-5 md:flex-row md:items-end">
            <div><p className="eyebrow text-olive">What we create</p><h2 className="font-display mt-4 text-5xl md:text-7xl">Thoughtfully <em className="text-earth">made.</em></h2></div>
            <p className="max-w-sm text-sm leading-6 text-charcoal/60">From a considered corner to a complete transformation, bring us the idea and we’ll help shape what comes next.</p>
          </div>
          <div className="grid gap-x-6 gap-y-12 sm:grid-cols-2">
            {services.map((service) => <a href="#contact" key={service.no} className="service-card group block">
              <div className="relative aspect-[1.25] overflow-hidden bg-sand"><div className="service-image absolute inset-0 image-cover" style={{ backgroundImage: `url('${service.image}')` }}/><span className="absolute left-5 top-5 text-xs text-white">{service.no}</span><span className="absolute bottom-5 right-5 grid h-11 w-11 place-items-center rounded-full bg-ivory text-charcoal transition group-hover:bg-olive group-hover:text-white"><MoveUpRight size={18}/></span></div>
              <div className="mt-5 flex items-start justify-between gap-5"><div><h3 className="font-display text-3xl md:text-4xl">{service.title}</h3><p className="mt-2 max-w-sm text-sm leading-6 text-charcoal/60">{service.copy}</p></div></div>
            </a>)}
          </div>
          <div className="mt-14 border-t border-charcoal/15 pt-6 text-sm text-charcoal/65">Also: Custom artwork · Complete interior execution · Bespoke wall treatments</div>
        </div>
      </section>

      <section id="collections" className="bg-charcoal py-20 text-ivory md:py-28">
        <div className="container-shell grid gap-12 md:grid-cols-2 md:items-center">
          <div className="relative min-h-[430px] overflow-hidden">
            <div className="absolute inset-0 image-cover" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=1400&q=85')" }}/>
            <div className="absolute inset-0 bg-charcoal/10"/>
          </div>
          <div className="md:pl-10">
            <p className="eyebrow text-sand">The collections</p>
            <h2 className="font-display mt-5 text-5xl leading-[1.02] md:text-7xl">Found, refined <em className="text-sand">& made.</em></h2>
            <p className="mt-7 max-w-md text-sm leading-7 text-white/60">Discover ready-to-place pieces or commission something made around your space. Every product enquiry is shaped into a considered quotation.</p>
            <div className="mt-10 grid gap-5 border-t border-white/20 pt-6 sm:grid-cols-2">
              <div><p className="eyebrow text-sand">01 / Ready stock</p><p className="mt-3 text-sm text-white/75">Explore available pieces and finishes.</p></div>
              <div><p className="eyebrow text-sand">02 / Made to order</p><p className="mt-3 text-sm text-white/75">Personalize dimensions, materials and details.</p></div>
            </div>
            <a href="#contact" className="mt-10 inline-flex items-center gap-4 border-b border-sand/60 pb-3 text-xs uppercase tracking-[.16em]">Enquire about a piece <ArrowUpRight size={16}/></a>
          </div>
        </div>
      </section>

      <section className="section-pad">
        <div className="container-shell">
          <div className="mb-14 text-center"><p className="eyebrow text-olive">A clear, collaborative process</p><h2 className="font-display mt-4 text-5xl md:text-7xl">From first thought <em className="text-earth">to final detail.</em></h2></div>
          <div className="grid gap-8 border-t border-charcoal/20 pt-7 sm:grid-cols-2 lg:grid-cols-4">
            {[["01","Listen","We understand your space, brief and priorities."],["02","Imagine","We explore ideas, materials and possibilities."],["03","Propose","You receive a tailored scope and quotation."],["04","Create","We bring the approved direction to life."]].map(([n,t,c])=><div key={n}><p className="eyebrow text-earth">{n}</p><h3 className="font-display mt-6 text-3xl">{t}</h3><p className="mt-3 max-w-xs text-sm leading-6 text-charcoal/60">{c}</p></div>)}
          </div>
        </div>
      </section>

      <section className="bg-[#ddd4c7] py-20 md:py-28">
        <div className="container-shell flex flex-col justify-between gap-10 md:flex-row md:items-end">
          <div><p className="eyebrow text-olive">Based in Bhubaneswar, Odisha</p><h2 className="font-display mt-5 max-w-3xl text-5xl leading-[1.02] md:text-7xl">Your space has a story. <em className="text-earth">Let’s tell it.</em></h2></div>
          <a href="#contact" className="inline-flex w-fit items-center gap-4 border-b border-charcoal/60 pb-3 text-xs uppercase tracking-[.16em]">Request a quotation <ArrowUpRight size={16}/></a>
        </div>
      </section>
      <Footer />
    </main>
  );
}
