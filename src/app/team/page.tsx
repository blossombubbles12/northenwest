import { generatePageMeta } from "@/lib/seo";
import TeamContent from "./TeamContent";

export const metadata = generatePageMeta({
  title: "Our Team",
  description:
    "Meet the leadership team at Northwest Capital — experienced professionals dedicated to providing exceptional private capital and financial services.",
  path: "/team",
});

export default function TeamPage() {
  return <TeamContent />;
}
