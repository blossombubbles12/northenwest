import { Metadata } from "next";

/* ============================================================
   NORTHWEST CAPITAL — SEO Utility
   Central metadata & structured data generation
   ============================================================ */

const BASE_URL = "https://northwestcapital.com";
const SITE_NAME = "Northwest Capital";
const DEFAULT_DESCRIPTION =
  "Northwest Capital delivers sophisticated private lending, investment advisory, and wealth management solutions. Capital for visionaries. Trust for a lifetime.";
const DEFAULT_OG_IMAGE = "/sliders/vitaly-gariev-g-kAqqIRM78-unsplash.jpg";
const DEFAULT_TWITTER_IMAGE = "/sliders/c-dustin-91AQt9p4Mo8.jpg";

// ── Shared Metadata Generator ──────────────────────────────────

interface PageMetaInput {
  title: string;
  description: string;
  path?: string;
  ogImage?: string;
  noIndex?: boolean;
}

export function generatePageMeta({
  title,
  description,
  path = "",
  ogImage = DEFAULT_OG_IMAGE,
  noIndex = false,
}: PageMetaInput): Metadata {
  const url = `${BASE_URL}${path}`;
  return {
    title,
    description,
    metadataBase: new URL(BASE_URL),
    alternates: { canonical: url },
    openGraph: {
      title,
      description,
      url,
      siteName: SITE_NAME,
      locale: "en_US",
      type: "website",
      images: [
        {
          url: ogImage,
          width: 1200,
          height: 630,
          alt: title,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [DEFAULT_TWITTER_IMAGE],
    },
    robots: noIndex
      ? { index: false, follow: false }
      : { index: true, follow: true },
  };
}

// ── Structured Data (JSON-LD) Generators ───────────────────────

export function organizationSchema(): Record<string, unknown> {
  return {
    "@context": "https://schema.org",
    "@type": "FinancialService",
    "@id": `${BASE_URL}/#organization`,
    name: SITE_NAME,
    url: BASE_URL,
    logo: `${BASE_URL}/logo.png`,
    description: DEFAULT_DESCRIPTION,
    email: "info@northwestcapital.com",
    telephone: "(021) 02512533",
    address: {
      "@type": "PostalAddress",
      streetAddress: "Jl.Raden Patah No.120, Baloi Indah, Kec. Lubuk Baja",
      addressLocality: "Kota Batam",
      addressRegion: "FZE 29444",
      addressCountry: "ID",
    },
    foundingDate: "2015",
    founder: {
      "@type": "Person",
      name: "Majeed Kabbara",
      jobTitle: "Co-Founder & Chief Executive Officer",
    },
    sameAs: [
      "https://www.linkedin.com/company/northwest-capital",
      "https://twitter.com/northwestcap",
      "https://www.youtube.com/@northwestcapital",
    ],
  };
}

export function localBusinessSchema(
  location: string,
  address: string,
  phone: string
): Record<string, unknown> {
  return {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    "@id": `${BASE_URL}/locations/#${location.toLowerCase().replace(/\s+/g, "-")}`,
    name: `${SITE_NAME} — ${location}`,
    parentOrganization: { "@id": `${BASE_URL}/#organization` },
    address: {
      "@type": "PostalAddress",
      streetAddress: address,
    },
    telephone: phone,
    url: `${BASE_URL}/locations/`,
  };
}

export function breadcrumbSchema(
  items: { name: string; url: string }[]
): Record<string, unknown> {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.name,
      item: `${BASE_URL}${item.url}`,
    })),
  };
}

export function webpageSchema(title: string, description: string, path: string): Record<string, unknown> {
  return {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "@id": `${BASE_URL}${path}#webpage`,
    url: `${BASE_URL}${path}`,
    name: title,
    description,
    isPartOf: { "@id": `${BASE_URL}/#website` },
    about: { "@id": `${BASE_URL}/#organization` },
    breadcrumb: { "@id": `${BASE_URL}${path}#breadcrumb` },
  };
}

export function websiteSchema(): Record<string, unknown> {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${BASE_URL}/#website`,
    url: BASE_URL,
    name: SITE_NAME,
    publisher: { "@id": `${BASE_URL}/#organization` },
  };
}

export function faqSchema(
  questions: { q: string; a: string }[]
): Record<string, unknown> {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: questions.map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.a,
      },
    })),
  };
}

export function serviceSchema(
  name: string,
  description: string,
  slug: string
): Record<string, unknown> {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name,
    description,
    provider: { "@id": `${BASE_URL}/#organization` },
    url: `${BASE_URL}/services/${slug}`,
  };
}

export function articleSchema(
  title: string,
  description: string,
  publishedAt: string,
  imageUrl: string,
  path: string
): Record<string, unknown> {
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: title,
    description,
    image: imageUrl,
    datePublished: publishedAt,
    author: {
      "@type": "Organization",
      name: SITE_NAME,
      url: BASE_URL,
    },
    publisher: {
      "@type": "Organization",
      name: SITE_NAME,
      logo: { "@type": "ImageObject", url: `${BASE_URL}/logo.png` },
    },
    mainEntityOfPage: { "@id": `${BASE_URL}${path}#webpage` },
  };
}

export function contactSchema(): Record<string, unknown> {
  return {
    "@context": "https://schema.org",
    "@type": "ContactPage",
    "@id": `${BASE_URL}/contact#contactpage`,
    url: `${BASE_URL}/contact`,
    name: "Contact Northwest Capital",
    description: "Get in touch with Northwest Capital for private lending, investment advisory, and wealth management.",
    mainEntity: { "@id": `${BASE_URL}/#organization` },
  };
}

// ── JSON-LD Script Helper ──────────────────────────────────────

import { ReactNode } from "react";

export function JsonLd({ data }: { data: Record<string, unknown> }): ReactNode {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}

export function combineSchemas(...schemas: Record<string, unknown>[]): ReactNode[] {
  return schemas.map((schema, i) => <JsonLd key={i} data={schema} />);
}

// ── Build Breadcrumb Items ─────────────────────────────────────

export function buildBreadcrumbs(
  ...items: { name: string; path: string }[]
): { name: string; url: string }[] {
  const result = [{ name: "Home", url: "/" }];
  for (const item of items) {
    result.push({ name: item.name, url: item.path });
  }
  return result;
}

// ── Sitemap Helper ─────────────────────────────────────────────

export const SITE_PAGES: {
  url: string;
  priority: number;
  changeFrequency: "always" | "hourly" | "daily" | "weekly" | "monthly" | "yearly" | "never";
}[] = [
  { url: "/", priority: 1.0, changeFrequency: "weekly" },
  { url: "/about", priority: 0.9, changeFrequency: "monthly" },
  { url: "/services", priority: 0.9, changeFrequency: "weekly" },
  { url: "/contact", priority: 0.8, changeFrequency: "monthly" },
  { url: "/industries", priority: 0.8, changeFrequency: "monthly" },
  { url: "/projects", priority: 0.8, changeFrequency: "weekly" },
  { url: "/team", priority: 0.7, changeFrequency: "monthly" },
  { url: "/locations", priority: 0.7, changeFrequency: "monthly" },
  { url: "/blog", priority: 0.7, changeFrequency: "daily" },
  { url: "/resources", priority: 0.7, changeFrequency: "monthly" },
  { url: "/gallery", priority: 0.6, changeFrequency: "monthly" },
  { url: "/press", priority: 0.6, changeFrequency: "monthly" },
  { url: "/careers", priority: 0.6, changeFrequency: "weekly" },
  { url: "/esg", priority: 0.6, changeFrequency: "monthly" },
  { url: "/partners", priority: 0.5, changeFrequency: "monthly" },
  { url: "/client-portal", priority: 0.5, changeFrequency: "monthly" },
  { url: "/privacy", priority: 0.3, changeFrequency: "yearly" },
  { url: "/terms", priority: 0.3, changeFrequency: "yearly" },
];
