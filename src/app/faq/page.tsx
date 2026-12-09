import { PageFrame } from "@/components/site/page-frame";
import { JsonLd } from "@/components/site/json-ld";
import { faqs, pageMeta } from "@/lib/site-data";

export const metadata = pageMeta(
  "FAQ | Interior Design in Bhubaneswar",
  "Answers on custom wall art, turnkey interior design in Bhubaneswar, commercial projects and quotation process.",
  "/faq"
);

export default function FaqPage() {
  return (
    <PageFrame kicker="Helpful answers" title="Questions, answered." lead="Direct answers about our interior design process, wall art commissions and quotations in Bhubaneswar.">
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: faqs.map(([q, a]) => ({
            "@type": "Question",
            name: q,
            acceptedAnswer: { "@type": "Answer", text: a },
          })),
        }}
      />
      <section className="page-content">
        <div className="container-shell max-w-3xl">
          {faqs.map(([q, a]) => (
            <details key={q} className="border-t border-black/20 py-6">
              <summary className="cursor-pointer font-display text-2xl">{q}</summary>
              <p className="mt-4 text-sm leading-7 text-black/65">{a}</p>
            </details>
          ))}
        </div>
      </section>
    </PageFrame>
  );
}
