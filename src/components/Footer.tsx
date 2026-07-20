import Link from "next/link";
import Image from "next/image";
import { Mail, Phone, MapPin, ArrowUpRight } from "lucide-react";
import { PROJECTS } from "@/lib/projects-data";

const solutionsLinks = [
  { label: "Private Lending", href: "/services/private-lending" },
  { label: "Commercial Real Estate Financing", href: "/services/commercial-real-estate-financing" },
  { label: "Business Capital & Growth", href: "/services/business-capital-growth" },
  { label: "Wealth Management", href: "/services/wealth-management" },
  { label: "Investment Advisory", href: "/services/investment-advisory" },
  { label: "Asset-Based Lending", href: "/services/asset-based-lending" },
];

const companyLinks = [
  { label: "About Us", href: "/about" },
  { label: "Our Team", href: "/team" },
  { label: "Global Offices", href: "/locations" },
  { label: "Industries", href: "/industries" },
  { label: "Portfolio", href: "/projects" },
  { label: "Resource Center", href: "/resources" },
];

const moreLinks = [
  { label: "Press & News", href: "/press" },
  { label: "Careers", href: "/careers" },
  { label: "ESG & Impact", href: "/esg" },
  { label: "Client Portal", href: "/client-portal" },
  { label: "Gallery", href: "/gallery" },
  { label: "Insights", href: "/blog" },
  { label: "Contact", href: "/contact" },
];

const legalLinks = [
  { label: "Privacy Policy", href: "/privacy" },
  { label: "Terms of Service", href: "/terms" },
];

export default function Footer() {
  return (
    <footer className="bg-[#0F2D1F]">
      {/* Gold accent top line */}
      <div className="h-[3px] w-full bg-gradient-to-r from-transparent via-[#C9A227] to-transparent opacity-50" />

      <div className="container mx-auto pt-20 pb-14 lg:pt-28 lg:pb-20 px-4 sm:px-6">
        {/* Main grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-16 mb-16 lg:mb-24">

          {/* Brand — 3 cols */}
          <div className="sm:col-span-2 lg:col-span-3">
            <Link href="/" className="inline-block mb-8">
              <Image src="/logo.png" alt="Northwest Capital" width={220} height={66} className="object-contain h-14 w-auto brightness-0 invert" />
            </Link>
            <p className="text-white text-sm leading-relaxed max-w-sm mb-10">
              Capital for visionaries. Trust for a lifetime. Northwest Capital delivers strategic private lending, investment advisory, and wealth management solutions to businesses and individuals seeking a sophisticated financial partner.
            </p>
            <div className="flex gap-3">
              {[
                { label: "LinkedIn", href: "#" },
                { label: "Twitter", href: "#" },
                { label: "YouTube", href: "#" },
              ].map((s, i) => (
                <a
                  key={i}
                  href={s.href}
                  className="w-10 h-10 border border-white/10 flex items-center justify-center text-white hover:bg-[#C9A227] hover:border-[#C9A227] hover:text-[#1B4332] transition-all duration-300 text-[10px] uppercase tracking-widest font-medium"
                  aria-label={s.label}
                >
                  {s.label.slice(0, 2)}
                </a>
              ))}
            </div>
          </div>

          {/* Solutions — 2 cols */}
          <div className="lg:col-span-2">
            <h4 className="text-base font-bold tracking-[0.25em] !text-white uppercase mb-8">
              Solutions
            </h4>
            <ul className="space-y-1">
              {solutionsLinks.map(link => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-sm text-white hover:text-[#C9A227] transition-colors duration-200 py-1.5 inline-block"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company — 2 cols */}
          <div className="lg:col-span-2">
            <h4 className="text-base font-bold tracking-[0.25em] !text-white uppercase mb-8">
              Company
            </h4>
            <ul className="space-y-1">
              {companyLinks.map(link => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-sm text-white hover:text-[#C9A227] transition-colors duration-200 py-1.5 inline-block"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* More + Legal — 2 cols */}
          <div className="lg:col-span-2">
            <h4 className="text-base font-bold tracking-[0.25em] !text-white uppercase mb-8">
              More
            </h4>
            <ul className="space-y-1">
              {moreLinks.map(link => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-sm text-white hover:text-[#C9A227] transition-colors duration-200 py-1.5 inline-block"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>

            <h4 className="text-sm font-bold tracking-[0.25em] text-white uppercase mb-6 mt-10">
              Legal
            </h4>
            <ul className="space-y-1">
              {legalLinks.map(link => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-sm text-white hover:text-[#C9A227] transition-colors duration-200 py-1.5 inline-block"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact + Deals — 3 cols */}
          <div className="sm:col-span-2 lg:col-span-3">
            <h4 className="text-base font-bold tracking-[0.25em] !text-white uppercase mb-8">
              Get In Touch
            </h4>
            <ul className="space-y-5">
              <li>
                <a
                  href="mailto:info@northwestcapital.com"
                  className="flex items-center gap-3 text-sm text-white hover:text-[#C9A227] transition-colors group"
                >
                  <Mail size={15} className="text-[#C9A227]/60 group-hover:text-[#C9A227] shrink-0 transition-colors" />
                  info@northwestcapital.com
                </a>
              </li>
              <li>
                <a
                  href="tel:+622102512533"
                  className="flex items-center gap-3 text-sm text-white hover:text-[#C9A227] transition-colors group"
                >
                  <Phone size={15} className="text-[#C9A227]/60 group-hover:text-[#C9A227] shrink-0 transition-colors" />
                  (021) 02512533
                </a>
              </li>
              <li className="flex items-start gap-3 text-sm text-white">
                <MapPin size={15} className="text-[#C9A227]/50 shrink-0 mt-0.5" />
                <span>
                  Jl.Raden Patah No.120, Baloi Indah, Kec. Lubuk Baja
                  <br />
                  Kota Batam FZE 29444, Indonesia
                </span>
              </li>
            </ul>

            {/* Featured deals */}
            <div className="mt-10">
              <h4 className="text-sm font-bold tracking-[0.25em] text-white uppercase mb-6">
                Featured Deals
              </h4>
              <ul className="space-y-2.5">
                {PROJECTS.slice(0, 3).map(p => (
                  <li key={p.slug}>
                    <Link
                      href={`/projects/${p.slug}`}
                      className="group flex items-center justify-between text-xs text-white hover:text-[#C9A227] transition-colors py-1"
                    >
                      <span className="truncate mr-2">{p.title}</span>
                      <ArrowUpRight
                        size={11}
                        className="opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300 shrink-0"
                      />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="pt-8 border-t border-white/5 flex flex-col items-center gap-4 md:flex-row md:justify-between">
          <p className="text-xs text-white text-center md:text-left">
            &copy; {new Date().getFullYear()} Northwest Capital. All rights reserved.
          </p>
          <div className="flex items-center gap-4 text-[10px] text-white">
            <span>Capital for Visionaries.</span>
            <span className="text-[#C9A227]/30">&middot;</span>
            <span>Trust for a Lifetime.</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
