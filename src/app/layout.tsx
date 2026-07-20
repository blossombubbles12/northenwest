import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Inter } from "next/font/google";
import "./globals.css";
import NavBar from "@/components/NavBar";
import Footer from "@/components/Footer";
import { organizationSchema, websiteSchema, JsonLd } from "@/lib/seo";

const cormorant = Cormorant_Garamond({
  variable: "--font-heading",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  display: "swap",
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#1B4332",
};

export const metadata: Metadata = {
  title: {
    default: "Northwest Capital | Private Capital & Financial Services",
    template: "%s | Northwest Capital",
  },
  description:
    "Northwest Capital is a premier private capital and financial services firm. We provide strategic lending, investment advisory, and wealth management solutions to businesses and individuals. Capital for visionaries. Trust for a lifetime.",
  keywords: [
    "Private Capital",
    "Financial Services",
    "Investment Management",
    "Wealth Management",
    "Commercial Lending",
    "Private Lending",
    "Asset-Based Lending",
    "Business Capital",
    "Northwest Capital",
    "Investment Advisory",
    "Bridge Financing",
    "Real Estate Financing",
  ],
  authors: [{ name: "Northwest Capital", url: "https://northwestcapital.com" }],
  creator: "Northwest Capital",
  publisher: "Northwest Capital",
  metadataBase: new URL("https://northwestcapital.com"),
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://northwestcapital.com",
    siteName: "Northwest Capital",
    title: "Northwest Capital | Private Capital & Financial Services",
    description:
      "Premier private capital and financial services firm providing strategic lending, investment advisory, and wealth management solutions.",
    images: [
      {
        url: "/sliders/vitaly-gariev-g-kAqqIRM78-unsplash.jpg",
        width: 1200,
        height: 630,
        alt: "Northwest Capital — Private Capital & Financial Services",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    site: "@northwestcap",
    creator: "@northwestcap",
    title: "Northwest Capital | Private Capital & Financial Services",
    description:
      "Premier private capital and financial services firm providing strategic lending, investment advisory, and wealth management solutions.",
    images: ["/sliders/c-dustin-91AQt9p4Mo8.jpg"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  icons: {
    icon: "/favicon.png",
    shortcut: "/favicon.png",
    apple: "/favicon.png",
    other: [
      {
        rel: "icon",
        url: "/favicon.png",
        type: "image/png",
      },
    ],
  },
  verification: {
    google: process.env.GOOGLE_SITE_VERIFICATION,
    yandex: process.env.YANDEX_VERIFICATION,
    yahoo: process.env.YAHOO_SITE_VERIFICATION,
    other: {
      me: [],
    },
  },
  category: "Finance",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body
        className={`${cormorant.variable} ${inter.variable} antialiased bg-background text-text`}
      >
        <JsonLd data={organizationSchema()} />
        <JsonLd data={websiteSchema()} />
        <NavBar />
        <main className="min-h-screen w-full overflow-x-hidden pt-20">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
