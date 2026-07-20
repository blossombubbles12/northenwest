import { generatePageMeta } from "@/lib/seo";
import CareersContent from "./CareersContent";

export const metadata = generatePageMeta({
  title: "Careers",
  description: "Join Northwest Capital. Explore career opportunities in private capital, lending, investment advisory, and wealth management across our global offices.",
  path: "/careers",
});

export default function CareersPage() {
  return <CareersContent />;
}
