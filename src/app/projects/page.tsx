import { CatalogueGrid } from "@/components/site/catalogue-view";
import { pageMeta, projects } from "@/lib/site-data";

export const metadata = pageMeta(
  "Selected Interior Design Projects",
  "Editorial interior design, wall texture and living-space directions by Utkala Wall Arts in Bhubaneswar.",
  "/projects"
);

export default function ProjectsPage() {
  return (
    <CatalogueGrid
      kicker="Selected projects"
      title="Selected projects."
      lead="A visual portfolio preview. Current imagery is editorial inspiration—verified Utkala client photography will replace these placeholders."
      basePath="/projects"
      label="Project concept"
      items={projects}
      ctaText="View details ↗"
    />
  );
}
