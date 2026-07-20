import ConsultationContent from "./ConsultationContent";
import { generatePageMeta } from "@/lib/seo";

export const metadata = generatePageMeta({
  title: "Schedule a Consultation",
  description:
    "Schedule a confidential consultation with Northwest Capital. Tell us about your financial objectives and we'll help you find the right solution.",
  path: "/consultation",
});

export default function ConsultationPage() {
  return <ConsultationContent />;
}
