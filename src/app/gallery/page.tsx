import { generatePageMeta } from "@/lib/seo";
import GalleryContent from "./GalleryContent";

export const metadata = generatePageMeta({
  title: "Gallery",
  description:
    "A visual showcase of the people, places, and partnerships that define Northwest Capital.",
  path: "/gallery",
});

export default function GalleryPage() {
  return <GalleryContent />;
}
