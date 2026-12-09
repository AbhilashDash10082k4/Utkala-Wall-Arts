import type { Metadata } from "next";

export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL ||
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : "https://utkalawallarts.vercel.app");

export interface SiteItem {
  slug: string;
  title: string;
  summary: string;
  image: string;
  kicker?: string;
}

export const services: SiteItem[] = [
  { slug: "interior-design", title: "Interior design", summary: "Bespoke residential and commercial interior design in Bhubaneswar shaped around light, circulation and daily living.", image: "1600210492486-724fe5c67fb0" },
  { slug: "interior-execution", title: "Interior execution", summary: "Turnkey interior execution in Bhubaneswar—from material specification and carpentry to final handover.", image: "1600607687939-ce8a6c25118c" },
  { slug: "wall-art", title: "Wall art", summary: "Curated artworks that bring scale, colour and quiet permanence to residential and workplace walls.", image: "1579783902614-a3fb3927b6a5" },
  { slug: "wall-murals", title: "Wall murals", summary: "Custom hand-crafted wall murals developed for a room, hospitality space or brand point of view.", image: "1577083552431-6e5fd01aa342" },
  { slug: "3d-wall-panels", title: "3D wall panels & textures", summary: "Dimensional surfaces and tactile plaster finishes that add depth without visual noise.", image: "1600607687939-ce8a6c25118c" },
  { slug: "furniture", title: "Furniture & decor", summary: "Finishing pieces and functional objects selected or made to order to complete a room.", image: "1616486338812-3dadae4b4ace" },
];

export const projects: SiteItem[] = [
  { slug: "quiet-geometry-residential-interior", title: "Quiet Geometry — Residential interior", summary: "Editorial living-space direction balancing warm timber, limewash walls and restrained brass.", image: "1600210492486-724fe5c67fb0" },
  { slug: "study-in-texture-wall-finish-concept", title: "A Study in Texture — Wall finish concept", summary: "Tactile 3D wall relief and mineral plaster study calibrated for natural eastern daylight.", image: "1600607687939-ce8a6c25118c" },
  { slug: "living-in-layers-living-room-concept", title: "Living in Layers — Living room concept", summary: "Layered seating, sculptural wall art and soft neutral textiles for a calm Bhubaneswar home.", image: "1616486338812-3dadae4b4ace" },
];

export const collections: SiteItem[] = [
  { slug: "sculptural-wall-panel", title: "Sculptural wall panel", summary: "Made-to-order relief panel study in matte mineral finish for feature walls.", image: "1600607687939-ce8a6c25118c" },
  { slug: "hand-finished-art-canvas", title: "Hand-finished art canvas", summary: "Large-format textured canvas artwork scaled for living rooms and double-height foyers.", image: "1579783902614-a3fb3927b6a5" },
  { slug: "accent-chair-study", title: "Accent chair study", summary: "Low-slung timber and boucle lounge seating crafted for quiet reading corners.", image: "1616486338812-3dadae4b4ace" },
  { slug: "textured-wall-finish-sample", title: "Textured wall finish sample", summary: "Curated lime, stone and micro-cement surface swatches for material consultation.", image: "1600210492486-724fe5c67fb0" },
];

export const articles: SiteItem[] = [
  { slug: "interior-design-in-bhubaneswar-planning-guide", title: "Interior design in Bhubaneswar: a practical planning guide", summary: "Climate-ready materials, natural ventilation, lighting and budgeting steps for Odisha homes.", image: "1600210492486-724fe5c67fb0", kicker: "Local Guide" },
  { slug: "how-to-choose-wall-art-for-a-modern-home", title: "How to choose wall art for a modern home", summary: "A practical guide to scale, placement, palette and proportion.", image: "1579783902614-a3fb3927b6a5", kicker: "Guide" },
  { slug: "how-to-select-wall-textures", title: "How to select wall textures", summary: "A room-by-room look at finish, light, maintenance and material.", image: "1600607687939-ce8a6c25118c", kicker: "Guide" },
  { slug: "3d-wall-panels-vs-traditional-wall-finishes", title: "3D wall panels vs traditional wall finishes", summary: "A comparison of depth, installation, upkeep and design flexibility.", image: "1600607687939-ce8a6c25118c", kicker: "Comparison" },
  { slug: "how-to-plan-a-living-room-interior", title: "How to plan a living room interior", summary: "Start with circulation, furniture layout, lighting and the focal point.", image: "1616486338812-3dadae4b4ace", kicker: "Guide" },
  { slug: "interior-design-budgeting-guide", title: "Interior design budgeting guide", summary: "Understand scope, priorities, contingencies and quotation stages.", image: "1600210492486-724fe5c67fb0", kicker: "Guide" },
];

export const processSteps = [
  ["01", "Discover", "Understand your space, lifestyle, site conditions and priorities in Bhubaneswar."],
  ["02", "Imagine", "Develop spatial layouts, wall art concepts, 3D textures and material palettes."],
  ["03", "Propose", "Confirm scope, timeline and a transparent itemised quotation before execution."],
  ["04", "Create", "Deliver the approved interior design, custom wall treatments and final styling."],
] as const;

export const faqs = [
  ["Do you offer complete interior design in Bhubaneswar?", "Yes. Utkala Wall Arts provides end-to-end interior design and execution across Bhubaneswar, Odisha, covering homes, offices and hospitality spaces."],
  ["Can I commission custom wall art or murals separately?", "Yes. You can engage us for a single feature wall, custom mural, 3D wall panel or curated artwork without a full-home renovation."],
  ["How is interior design pricing decided?", "Pricing is quotation-led and depends on room dimensions, scope, material specifications, carpentry complexity and execution timelines."],
  ["Do you work with commercial and B2B clients?", "Yes. We collaborate with architects, offices, retail showrooms and hospitality teams on turnkey interiors and bespoke wall installations."],
  ["How do I share floor plans or room photos?", "Submit the consultation form on our site to open a pre-filled WhatsApp brief, where you can attach floor plans and reference images directly."],
] as const;

export const unsplash = (id: string, w = 1400, q = 88) =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=${q}`;

export function pageMeta(title: string, description: string, path: string): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: { title, description, url: path, type: "website", locale: "en_IN" },
  };
}
