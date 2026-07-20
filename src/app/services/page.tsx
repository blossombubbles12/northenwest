import { generatePageMeta } from "@/lib/seo";
import ServicesContent from "./ServicesContent";

export const metadata = generatePageMeta({
  title: "Solutions",
  description:
    "Explore Northwest Capital's comprehensive financial solutions — private lending, commercial real estate financing, business capital, wealth management, investment advisory, and asset-based lending.",
  path: "/services",
});

export default function ServicesPage() {
  return <ServicesContent />;
}
