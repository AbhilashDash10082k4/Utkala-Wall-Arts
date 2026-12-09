import { ConsultationView } from "@/components/site/consultation-view";
import { pageMeta } from "@/lib/site-data";

export const metadata = pageMeta(
  "Request Consultation | Utkala Wall Arts",
  "Request an interior design consultation and tailored quotation in Bhubaneswar, Odisha.",
  "/request-consultation"
);

export default function RequestConsultationPage() {
  return <ConsultationView title="Let's shape your brief." />;
}
