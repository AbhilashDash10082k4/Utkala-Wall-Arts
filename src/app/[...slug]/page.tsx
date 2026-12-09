import type { Metadata } from "next";
import Link from "next/link";
import { PageFrame } from "@/components/site/page-frame";
import { EnquiryForm } from "@/components/site/enquiry-form";
const services = [
  [
    "interior-design",
    "Interior design",
    "Spaces shaped around your routines, proportions and sense of home.",
    "1600210492486-724fe5c67fb0",
  ],
  [
    "interior-execution",
    "Interior execution",
    "A considered design, carried through with care—from material selection to final installation.",
    "1600607687939-ce8a6c25118c",
  ],
  [
    "wall-art",
    "Wall art",
    "Artworks that bring scale, colour and personality to the surfaces around you.",
    "1579783902614-a3fb3927b6a5",
  ],
  [
    "wall-murals",
    "Wall murals",
    "Custom wall stories developed for a room, a brand or a particular point of view.",
    "1577083552431-6e5fd01aa342",
  ],
  [
    "3d-wall-panels",
    "3D wall panels & textures",
    "Dimensional surfaces and tactile finishes that add depth without visual noise.",
    "1600607687939-ce8a6c25118c",
  ],
  [
    "furniture",
    "Furniture & decor",
    "Finishing pieces and functional objects that complete the atmosphere of a space.",
    "1616486338812-3dadae4b4ace",
  ],
];
const topics = [
  [
    "How to choose wall art for a modern home",
    "A practical guide to scale, placement, palette and proportion.",
  ],
  [
    "How to select wall textures",
    "A room-by-room look at finish, light, maintenance and material.",
  ],
  [
    "3D wall panels vs traditional wall finishes",
    "A comparison of depth, installation, upkeep and design flexibility.",
  ],
  [
    "How to plan a living room interior",
    "Start with circulation, furniture layout, lighting and the focal point.",
  ],
  [
    "How to choose artwork for commercial spaces",
    "A B2B guide to brand fit, durability, scale and visitor experience.",
  ],
  [
    "Interior design budgeting guide",
    "Understand scope, priorities, contingencies and quotation stages.",
  ],
  [
    "Custom murals: design to installation",
    "From first brief and artwork direction to site preparation and handover.",
  ],
  [
    "Furniture material selection",
    "Compare wood, engineered boards, upholstery and surface finishes.",
  ],
  [
    "Interior project case studies",
    "A mock editorial series—replace with verified Utkala projects.",
  ],
  [
    "Wall art maintenance guide",
    "Simple care considerations for different artwork materials.",
  ],
];
const names: Record<string, string> = {
  about: "Spaces shaped around you",
  services: "Design, art & execution",
  collections: "Objects with a point of view",
  products: "A considered collection",
  projects: "Selected projects",
  experience: "A material-led experience",
  process: "From first thought to final detail",
  journal: "Ideas for thoughtful spaces",
  faq: "Questions, answered",
  contact: "Tell us about your space",
  "request-consultation": "Let's begin with a conversation",
};
export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string[] }>;
}): Promise<Metadata> {
  const { slug } = await params;
  return {
    title: names[slug[0]] ?? slug.at(-1)?.replaceAll("-", " "),
    description:
      "Explore Utkala Wall Arts services, collections and ideas. Placeholder editorial content.",
  };
}
export default async function ContentPage({
  params,
}: {
  params: Promise<{ slug: string[] }>;
}) {
  const { slug } = await params;
  const root = slug[0],
    last = slug.at(-1) ?? "";
  if (root === "services") {
    if (slug.length === 2) {
      const s = services.find((x) => x[0] === last);
      if (s)
        return (
          <PageFrame kicker="What we create" title={s[1]} lead={s[2]}>
            <section className="page-content">
              <div className="container-shell grid gap-14 md:grid-cols-2 md:items-center">
                <div
                  className="aspect-[1.05] bg-cover bg-center"
                  style={{
                    backgroundImage:
                      "url('https://images.unsplash.com/photo-" +
                      s[3] +
                      "?auto=format&fit=crop&w=1400&q=90')",
                  }}
                />
                <div>
                  <p className="eyebrow section-kicker">
                    A considered approach
                  </p>
                  <h2 className="font-display mt-5 text-5xl">
                    Designed around the <em>details.</em>
                  </h2>
                  <p className="mt-6 text-sm leading-7 text-black/60">
                    Every project begins with the space, the people who use it
                    and the outcome they want. We develop a direction, define
                    the scope and share a tailored quotation before work begins.
                  </p>
                  <Link className="text-link mt-8" href="/request-consultation">
                    Discuss this service ↗
                  </Link>
                </div>
              </div>
            </section>
          </PageFrame>
        );
    }
    return (
      <PageFrame
        kicker="Our services"
        title="Design that comes together."
        lead="A connected range of services for homes, workplaces and hospitality spaces."
      >
        <section className="page-content">
          <div className="container-shell content-grid">
            {services.map((s) => (
              <Link
                href={"/services/" + s[0]}
                className="content-card"
                key={s[0]}
              >
                <div
                  className="content-card-image"
                  style={{
                    backgroundImage:
                      "url('https://images.unsplash.com/photo-" +
                      s[3] +
                      "?auto=format&fit=crop&w=1000&q=85')",
                  }}
                />
                <div className="content-card-body">
                  <p className="eyebrow section-kicker">Service</p>
                  <h3 className="mt-3">{s[1]}</h3>
                  <p className="mt-3 text-xs leading-6 text-black/60">{s[2]}</p>
                  <span className="text-link mt-5">Explore ↗</span>
                </div>
              </Link>
            ))}
          </div>
        </section>
      </PageFrame>
    );
  }
  if (["collections", "products", "projects"].includes(root)) {
    const projectItems = [
      "Quiet Geometry — Residential interior",
      "A Study in Texture — Wall finish concept",
      "Living in Layers — Living room concept",
    ];
    const productItems = [
      "Sculptural wall panel",
      "Hand-finished art canvas",
      "Accent chair study",
      "Textured wall finish sample",
    ];
    const items = root === "projects" ? projectItems : productItems;
    const title =
      root === "projects"
        ? "Selected projects"
        : root === "collections"
          ? "Collections"
          : "Products";
    if (slug.length === 2)
      return (
        <PageFrame
          kicker={title}
          title={last.replaceAll("-", " ")}
          lead="A sample detail page using placeholder copy and imagery."
        >
          <section className="page-content">
            <div className="container-shell grid gap-10 md:grid-cols-2">
              <div
                className="aspect-square bg-cover bg-center"
                style={{
                  backgroundImage:
                    "url('https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1400&q=90')",
                }}
              />
              <div>
                <p className="eyebrow section-kicker">Sample content</p>
                <h2 className="font-display mt-4 text-5xl">
                  Made with intention.
                </h2>
                <p className="mt-6 text-sm leading-7 text-black/60">
                  Specifications, materials, dimensions, availability and
                  pricing will be published after the catalogue is populated
                  with verified details. Pricing is currently enquiry-led.
                </p>
                <Link className="text-link mt-8" href="/request-consultation">
                  Enquire about this ↗
                </Link>
              </div>
            </div>
          </section>
        </PageFrame>
      );
    return (
      <PageFrame
        kicker={title}
        title={
          root === "projects"
            ? "Selected projects."
            : root === "collections"
              ? "Collected with care."
              : "Objects for considered spaces."
        }
        lead="A visual catalogue mock. Current imagery is editorial inspiration—not a record of completed Utkala client work."
      >
        <section className="page-content">
          <div className="container-shell content-grid">
            {items.map((item, i) => (
              <Link
                className="content-card"
                key={item}
                href={
                  "/" +
                  root +
                  "/" +
                  item.toLowerCase().replaceAll(" ", "-").replaceAll("—", "")
                }
              >
                <div
                  className="content-card-image"
                  style={{
                    backgroundImage:
                      "url('https://images.unsplash.com/photo-" +
                      [
                        "1600210492486-724fe5c67fb0",
                        "1600607687939-ce8a6c25118c",
                        "1616486338812-3dadae4b4ace",
                      ][i % 3] +
                      "?auto=format&fit=crop&w=900&q=85')",
                  }}
                />
                <div className="content-card-body">
                  <p className="eyebrow section-kicker">Mock catalogue</p>
                  <h3 className="mt-3">{item}</h3>
                  <p className="text-link mt-5">View details ↗</p>
                </div>
              </Link>
            ))}
          </div>
        </section>
      </PageFrame>
    );
  }
  if (root === "journal") {
    if (slug.length === 2) {
      const article =
        topics.find(
          (t) =>
            t[0].toLowerCase().replaceAll(" ", "-").replaceAll(":", "") ===
            last,
        ) || topics[0];
      return (
        <PageFrame
          kicker="Journal / Guide"
          title={article[0]}
          lead={article[1]}
        >
          <section className="page-content">
            <article className="container-shell max-w-3xl">
              <p className="eyebrow section-kicker">
                Editorial preview · Mock content
              </p>
              <p className="mt-6 text-sm leading-8 text-black/65">
                Start by understanding the space and how it is used. Consider
                natural light, existing materials, scale and maintenance before
                choosing a direction. Collect references, compare options and
                ask for samples wherever possible. A well-considered decision
                should feel coherent with the architecture rather than compete
                with it.
              </p>
              <p className="mt-6 text-sm leading-8 text-black/65">
                This is placeholder copy for the content model. It will be
                replaced with original, reviewed guidance and real project
                examples before publication.
              </p>
              <Link className="text-link mt-10" href="/request-consultation">
                Talk to the team ↗
              </Link>
            </article>
          </section>
        </PageFrame>
      );
    }
    return (
      <PageFrame
        kicker="Journal"
        title="Ideas for thoughtful spaces."
        lead="Useful guides on artwork, finishes, materials and planning. All article entries are mock content for now."
      >
        <section className="page-content">
          <div className="container-shell content-grid">
            {topics.map((t, i) => (
              <Link
                href={
                  "/journal/" +
                  t[0].toLowerCase().replaceAll(" ", "-").replaceAll(":", "")
                }
                key={t[0]}
                className="content-card"
              >
                <div className="content-card-body">
                  <p className="eyebrow section-kicker">
                    {i % 3 === 2 ? "Comparison" : "Guide"}
                  </p>
                  <h3 className="mt-4">{t[0]}</h3>
                  <p className="mt-3 text-xs leading-6 text-black/60">{t[1]}</p>
                  <span className="text-link mt-5">Read article ↗</span>
                </div>
              </Link>
            ))}
          </div>
        </section>
      </PageFrame>
    );
  }
  if (root === "contact" || root === "request-consultation")
    return (
      <PageFrame
        kicker="Start a conversation"
        title={
          root === "contact"
            ? "Tell us what you have in mind."
            : "Let's shape your brief."
        }
        lead="Share the essentials. Your enquiry will open as a pre-filled WhatsApp message so you can review and send it."
      >
        <section className="page-content">
          <div className="container-shell grid gap-14 md:grid-cols-[.65fr_1.35fr]">
            <div>
              <p className="eyebrow section-kicker">A useful first brief</p>
              <h2 className="font-display mt-5 text-4xl">
                The more we understand, the better we can guide you.
              </h2>
              <p className="mt-6 text-sm leading-7 text-black/60">
                Share room dimensions, wall measurements, preferred materials,
                budget range and timeline. Attach reference photos and floor
                plans in WhatsApp after it opens.
              </p>
            </div>
            <EnquiryForm />
          </div>
        </section>
      </PageFrame>
    );
  if (root === "faq")
    return (
      <PageFrame kicker="Helpful answers" title="Questions, answered.">
        <section className="page-content">
          <div className="container-shell max-w-3xl">
            {[
              [
                "Do you take custom projects?",
                "Yes. Custom artwork, murals and interior requirements can be discussed through a consultation.",
              ],
              [
                "How is pricing decided?",
                "Pricing is quotation-led and depends on scope, dimensions, materials and execution requirements.",
              ],
              [
                "Do you work with businesses?",
                "The service offering is intended for both residential and commercial briefs.",
              ],
              [
                "Can I share photos and floor plans?",
                "Yes. Attach reference images and floor plans in WhatsApp after submitting the enquiry form.",
              ],
            ].map(([q, a]) => (
              <details key={q} className="border-t border-black/20 py-6">
                <summary className="cursor-pointer font-display text-2xl">
                  {q}
                </summary>
                <p className="mt-4 text-sm leading-7 text-black/60">{a}</p>
              </details>
            ))}
          </div>
        </section>
      </PageFrame>
    );
  const copy: Record<string, string> = {
    about:
      "Utkala Wall Arts brings interior design, wall art, murals, textured panels and decor together for residential and commercial spaces. This is placeholder brand copy; verified story, people and credentials will be added when supplied.",
    experience:
      "Explore the interplay of light, surface, colour and form. This page is a placeholder for a future visual experience built from approved brand and project assets.",
    process:
      "From the first conversation to the final walkthrough, every stage is shaped around a clear brief, agreed scope and transparent quotation.",
  };
  const title = names[root] ?? "Utkala Wall Arts";
  return (
    <PageFrame
      kicker="Utkala Wall Arts"
      title={title}
      lead={
        copy[root] ?? "Placeholder content for the Utkala Wall Arts website."
      }
    >
      <section className="page-content">
        <div className="container-shell grid gap-12 md:grid-cols-2 md:items-center">
          <div
            className="aspect-[1.1] bg-cover bg-center"
            style={{
              backgroundImage:
                "url('https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1400&q=90')",
            }}
          />
          <div>
            <p className="eyebrow section-kicker">Our approach</p>
            <div className="mt-7 grid gap-7">
              {[
                [
                  "01",
                  "Discover",
                  "Understand the space, brief and priorities.",
                ],
                [
                  "02",
                  "Develop",
                  "Explore layouts, artwork, materials and finishes.",
                ],
                [
                  "03",
                  "Define",
                  "Confirm scope, timeline and tailored quotation.",
                ],
                [
                  "04",
                  "Deliver",
                  "Execute the approved direction and review the result.",
                ],
              ].map(([n, t, c]) => (
                <div
                  key={n}
                  className="grid grid-cols-[44px_1fr] gap-4 border-t border-black/15 pt-5"
                >
                  <span className="eyebrow text-mocha">{n}</span>
                  <div>
                    <h3 className="font-display text-3xl">{t}</h3>
                    <p className="mt-2 text-sm text-black/60">{c}</p>
                  </div>
                </div>
              ))}
            </div>
            <Link href="/request-consultation" className="text-link mt-10">
              Start a project ↗
            </Link>
          </div>
        </div>
      </section>
    </PageFrame>
  );
}
