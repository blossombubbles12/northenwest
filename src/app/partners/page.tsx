import { generatePageMeta } from "@/lib/seo";
import PartnersContent from "./PartnersContent";

export const metadata = generatePageMeta({
  title: "Partner Network",
  description: "Northwest Capital's strategic partner ecosystem — banks, family offices, institutional investors, and advisory firms.",
  path: "/partners",
});

export default function PartnersPage() {
  return <PartnersContent />;
}
