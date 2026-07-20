import { generatePageMeta } from "@/lib/seo";
import ESGContent from "./ESGContent";

export const metadata = generatePageMeta({
  title: "ESG & Impact",
  description: "Northwest Capital's commitment to environmental stewardship, social responsibility, and governance excellence.",
  path: "/esg",
});

export default function ESGPage() {
  return <ESGContent />;
}
