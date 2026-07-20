import { notFound } from "next/navigation";
import { getService, getRelated, SERVICES } from "@/lib/services-data";
import { generatePageMeta } from "@/lib/seo";
import ServiceDetailContent from "./ServiceDetailContent";

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return SERVICES.map(s => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const service = getService(slug);
  if (!service) return {};

  return generatePageMeta({
    title: service.title,
    description: service.tagline,
    path: `/services/${slug}`,
  });
}

export default async function ServiceDetailPage({ params }: Props) {
  const { slug } = await params;
  const service = getService(slug);

  if (!service) return notFound();

  const related = getRelated(service.related);

  // Serialize icon-less service data for client component
  const serialService = {
    ...service,
    icon: undefined,
  };
  const serialRelated = related.map(r => ({
    ...r,
    icon: undefined,
  }));

  return (
    <ServiceDetailContent
      service={serialService}
      related={serialRelated}
      slug={slug}
    />
  );
}
