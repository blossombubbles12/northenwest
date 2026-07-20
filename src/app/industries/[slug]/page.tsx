import { notFound } from "next/navigation";
import { generatePageMeta } from "@/lib/seo";
import IndustryDetailContent from "./IndustryDetailContent";

interface Props {
  params: Promise<{ slug: string }>;
}

const INDUSTRIES = [
  { slug: "real-estate", title: "Real Estate", tagline: "Comprehensive financing for commercial, residential, and mixed-use developments across all asset classes and markets." },
  { slug: "healthcare", title: "Healthcare", tagline: "Growth capital, acquisition financing, and strategic advisory for healthcare services, technology, and life sciences companies." },
  { slug: "technology", title: "Technology", tagline: "Strategic capital for technology companies at every stage — from growth-stage venture debt to later-stage buyout financing." },
  { slug: "manufacturing", title: "Manufacturing & Industrial", tagline: "Asset-based lending, equipment financing, and acquisition capital for industrial and manufacturing businesses." },
  { slug: "energy-infrastructure", title: "Energy & Infrastructure", tagline: "Project finance, development capital, and structured credit for energy, infrastructure, and sustainability-focused initiatives." },
  { slug: "hospitality-leisure", title: "Hospitality & Leisure", tagline: "Construction financing, acquisition loans, and recapitalization solutions for hotels, resorts, restaurants, and leisure assets." },
];

export async function generateStaticParams() {
  return INDUSTRIES.map(ind => ({ slug: ind.slug }));
}

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const industry = INDUSTRIES.find(i => i.slug === slug);
  if (!industry) return {};

  return generatePageMeta({
    title: industry.title,
    description: industry.tagline,
    path: `/industries/${slug}`,
  });
}

export default async function IndustryDetailPage({ params }: Props) {
  const { slug } = await params;
  const industry = INDUSTRIES.find(i => i.slug === slug);
  if (!industry) return notFound();

  return <IndustryDetailContent slug={slug} />;
}
