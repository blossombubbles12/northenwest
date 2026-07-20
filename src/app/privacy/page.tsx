import { generatePageMeta } from "@/lib/seo";
import PrivacyContent from "./PrivacyContent";

export const metadata = generatePageMeta({
    title: "Privacy Policy",
    description: "Learn how Northwest Capital handles and protects your personal and financial information.",
    path: "/privacy",
});

export default function PrivacyPolicyPage() {
    return <PrivacyContent />;
}
