import { generatePageMeta } from "@/lib/seo";
import BlogContent from "./BlogContent";

export const metadata = generatePageMeta({
  title: "Insights",
  description:
    "Market insights, financial perspectives, and industry knowledge from the Northwest Capital team.",
  path: "/blog",
});

export default function BlogPage() {
  return <BlogContent />;
}
