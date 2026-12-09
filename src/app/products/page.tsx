import { CatalogueGrid } from "@/components/site/catalogue-view";
import { collections, pageMeta } from "@/lib/site-data";

export const metadata = pageMeta(
  "Products | Wall Panels, Art & Custom Decor",
  "Ready-stock and made-to-order wall panels, canvases, finish samples and accent furniture.",
  "/products"
);

export default function ProductsPage() {
  return (
    <CatalogueGrid
      kicker="Products"
      title="Objects for considered spaces."
      lead="Visual product studies across wall panels, textured art and furniture. Request a tailored quotation for dimensions and finishes."
      basePath="/collections"
      label="Product study"
      items={collections}
      ctaText="View details ↗"
    />
  );
}
