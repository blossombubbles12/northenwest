import ContactContent from "./ContactContent";
import { generatePageMeta } from "@/lib/seo";

export const metadata = generatePageMeta({
  title: "Contact Us",
  description:
    "Get in touch with Northwest Capital. Contact our team for private lending, wealth management, and investment advisory services.",
  path: "/contact",
});

export default function ContactPage() {
  return <ContactContent />;
}
