import AboutContent from "./AboutContent";
import { generatePageMeta } from "@/lib/seo";

export const metadata = generatePageMeta({
  title: "About",
  description:
    "Learn about Northwest Capital — our mission, values, leadership, and commitment to delivering sophisticated private capital and financial services. Capital for visionaries. Trust for a lifetime.",
  path: "/about",
  ogImage: "/sliders/vitaly-gariev-g-kAqqIRM78-unsplash.jpg",
});

export default function AboutPage() {
  return <AboutContent />;
}
