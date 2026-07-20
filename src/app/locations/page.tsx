import { generatePageMeta } from "@/lib/seo";
import LocationsContent from "./LocationsContent";

export const metadata = generatePageMeta({
  title: "Global Offices",
  description:
    "Northwest Capital serves clients from offices across North America, Europe, the Middle East, Asia Pacific, and Latin America. Find your nearest office.",
  path: "/locations",
});

export default function LocationsPage() {
  return <LocationsContent />;
}
