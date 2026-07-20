import { generatePageMeta } from "@/lib/seo";
import ClientPortalContent from "./ClientPortalContent";

export const metadata = generatePageMeta({
  title: "Client Portal",
  description: "Access your Northwest Capital account, statements, reports, and resources through our secure client portal.",
  path: "/client-portal",
});

export default function ClientPortalPage() {
  return <ClientPortalContent />;
}
