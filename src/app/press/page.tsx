import { generatePageMeta } from "@/lib/seo";
import PressContent from "./PressContent";

export const metadata = generatePageMeta({
  title: "Press & News",
  description: "Northwest Capital press releases, media coverage, executive news, and brand announcements.",
  path: "/press",
});

export default function PressPage() {
  return <PressContent />;
}
