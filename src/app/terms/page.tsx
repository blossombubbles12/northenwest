import { generatePageMeta } from "@/lib/seo";
import TermsContent from "./TermsContent";

export const metadata = generatePageMeta({
    title: "Terms of Service",
    description: "Read the terms and conditions for engaging with Northwest Capital's financial services.",
    path: "/terms",
});

export default function TermsPage() {
    return <TermsContent />;
}
