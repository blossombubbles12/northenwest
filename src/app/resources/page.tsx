import { generatePageMeta } from "@/lib/seo";
import ResourcesContent from "./ResourcesContent";

export const metadata = generatePageMeta({
  title: "Resource Center",
  description: "Access Northwest Capital's library of white papers, market reports, investment guides, and economic research.",
  path: "/resources",
});

export default function ResourcesPage() {
  return <ResourcesContent />;
}
