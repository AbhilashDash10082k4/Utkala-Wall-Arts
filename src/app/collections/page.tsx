import { CatalogueGrid } from "@/components/site/catalogue-view";
import { collections, pageMeta } from "@/lib/site-data";

export const metadata = pageMeta(
  "Collections | Wall Art, 3D Panels & Decor",
  "Curated wall art, 3D wall panels, sculptural finishes and bespoke furniture collections by Utkala Wall Arts.",
  "/collections"
);

export default function CollectionsPage() {
  return (
    <CatalogueGrid
      kicker="Collections"
      title="Collected with care."
      lead="A visual catalogue preview for ready-stock and made-to-order wall art, panels and decor. Pricing is quotation-led."
      basePath="/collections"
      label="Collection piece"
      items={collections}
      ctaText="View piece ↗"
    />
  );
}
