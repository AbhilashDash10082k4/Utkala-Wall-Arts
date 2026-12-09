import { CatalogueGrid } from "@/components/site/catalogue-view";
import { pageMeta, services } from "@/lib/site-data";

export const metadata = pageMeta(
  "Interior Design Services in Bhubaneswar",
  "Interior design, execution, wall art, custom murals, 3D wall panels and bespoke furniture in Bhubaneswar, Odisha.",
  "/services"
);

export default function ServicesPage() {
  return (
    <CatalogueGrid
      kicker="Our services"
      title="Design that comes together."
      lead="Connected interior design and wall-expression services for homes, offices and hospitality spaces in Bhubaneswar."
      basePath="/services"
      label="Service"
      items={services}
    />
  );
}
