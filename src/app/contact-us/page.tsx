import { generatePageMeta } from "@/lib/seo";
import ContactUsContent from "./ContactUsContent";

export const metadata = generatePageMeta({
  title: "Contact Us",
  description:
    "Get in touch with Northwest Capital. We're ready to discuss your capital needs and financial objectives.",
  path: "/contact-us",
});

export default function ContactUsPage() {
  return <ContactUsContent />;
}
