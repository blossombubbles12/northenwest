import { generatePageMeta } from "@/lib/seo";
import PortfolioContent from "./PortfolioContent";

export const metadata = generatePageMeta({
  title: "Portfolio",
  description:
    "Explore Northwest Capital's deal portfolio — private lending, commercial real estate financing, business capital, and asset-based lending transactions.",
  path: "/projects",
});

export default function PortfolioPage() {
  return <PortfolioContent />;
}
