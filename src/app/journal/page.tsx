import Link from "next/link";
import { PageFrame } from "@/components/site/page-frame";
import { articles, pageMeta } from "@/lib/site-data";

export const metadata = pageMeta(
  "Journal | Interior Design & Wall Art Guides",
  "Practical planning guides for interior design in Bhubaneswar, wall textures, 3D wall panels and room layouts.",
  "/journal"
);

export default function JournalPage() {
  return (
    <PageFrame
      kicker="Journal"
      title="Ideas for thoughtful spaces."
      lead="Guides on interior design in Bhubaneswar, wall art proportions, surface textures and budgeting."
    >
      <section className="page-content">
        <div className="container-shell content-grid" data-stagger-grid>
          {articles.map((a) => (
            <Link href={`/journal/${a.slug}`} key={a.slug} className="content-card">
              <div className="content-card-body">
                <p className="eyebrow section-kicker">{a.kicker ?? "Guide"}</p>
                <h2 className="mt-4 font-display text-[1.65rem] leading-tight">{a.title}</h2>
                <p className="mt-3 text-xs leading-6 text-black/60">{a.summary}</p>
                <span className="text-link mt-5">Read article ↗</span>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </PageFrame>
  );
}
