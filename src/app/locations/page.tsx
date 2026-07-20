import { generatePageMeta } from "@/lib/seo";
import LocationsContent from "./LocationsContent";

export const metadata = generatePageMeta({
  title: "Our Offices",
  description:
    "Northwest Capital serves clients from our headquarters in Batam, Indonesia, and our Middle East office in Doha, Qatar.",
  path: "/locations",
});

export default function LocationsPage() {
  return <LocationsContent />;
}
