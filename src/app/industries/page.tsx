import { generatePageMeta } from "@/lib/seo";
import IndustriesContent from "./IndustriesContent";

export const metadata = generatePageMeta({
  title: "Industries",
  description: "Northwest Capital serves clients across real estate, healthcare, technology, manufacturing, energy, hospitality, and more. Explore our industry expertise.",
  path: "/industries",
});

export default function IndustriesPage() {
  return <IndustriesContent />;
}
