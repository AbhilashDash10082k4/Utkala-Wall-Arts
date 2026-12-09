import Link from "next/link";
import { PageFrame } from "@/components/site/page-frame";
import { pageMeta, processSteps } from "@/lib/site-data";

export const metadata = pageMeta(
  "Design Process | Utkala Wall Arts",
  "From brief and spatial planning to quotation and final execution in Bhubaneswar.",
  "/process"
);

export default function ProcessPage() {
  return (
    <PageFrame
      kicker="Process"
      title="From first thought to final detail."
      lead="Every interior design and custom wall art project follows four transparent milestones."
    >
      <section className="page-content">
        <div className="container-shell">
          <div data-process-line className="process-line" />
          <div className="grid gap-10 pt-10 sm:grid-cols-2 lg:grid-cols-4">
            {processSteps.map(([n, t, c]) => (
              <div key={n} data-process-step>
                <p className="eyebrow text-mocha">{n}</p>
                <h2 className="font-display mt-4 text-3xl">{t}</h2>
                <p className="mt-3 text-sm leading-6 text-black/65">{c}</p>
              </div>
            ))}
          </div>
          <Link href="/request-consultation" className="text-link mt-12">Start step 01 ↗</Link>
        </div>
      </section>
    </PageFrame>
  );
}
