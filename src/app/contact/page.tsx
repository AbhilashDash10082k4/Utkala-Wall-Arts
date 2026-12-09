import { ConsultationView } from "@/components/site/consultation-view";
import { pageMeta } from "@/lib/site-data";

export const metadata = pageMeta(
  "Contact | Interior Design in Bhubaneswar",
  "Contact Utkala Wall Arts for interior design, custom wall art, murals and turnkey execution in Bhubaneswar, Odisha.",
  "/contact"
);

export default function ContactPage() {
  return <ConsultationView title="Tell us what you have in mind." />;
}
