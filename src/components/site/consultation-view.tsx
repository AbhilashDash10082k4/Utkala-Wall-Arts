import { PageFrame } from "@/components/site/page-frame";
import { EnquiryForm } from "@/components/site/enquiry-form";

export function ConsultationView({ title }: { title: string }) {
  return (
    <PageFrame
      kicker="Start a conversation"
      title={title}
      lead="Share the essentials for interior design in Bhubaneswar or custom wall art. Your enquiry opens as a pre-filled WhatsApp brief so you can review and send it."
    >
      <section className="page-content">
        <div className="container-shell grid gap-14 md:grid-cols-[.65fr_1.35fr]">
          <div>
            <p className="eyebrow section-kicker">A useful first brief</p>
            <h2 className="font-display mt-5 text-4xl">The more we understand, the better we can guide you.</h2>
            <p className="mt-6 text-sm leading-7 text-black/65">
              Share room dimensions, wall measurements, preferred materials, budget range and timeline. Attach reference photos and floor plans in WhatsApp after it opens.
            </p>
          </div>
          <EnquiryForm />
        </div>
      </section>
    </PageFrame>
  );
}
