"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowRight, MapPin, Globe, Phone, Building2 } from "lucide-react";
import PageHero from "@/components/PageHero";

const regions = [
  {
    slug: "north-america",
    name: "North America",
    tagline: "Headquarters & Primary Markets",
    cities: "New York · San Francisco · Chicago · Toronto",
    image: "/sliders/vitaly-gariev-g-kAqqIRM78-unsplash.jpg",
    offices: [
      { city: "New York", address: "60 East 42nd Street, Suite 2800, New York, NY 10165", phone: "+1 (212) 555-0180" },
      { city: "San Francisco", address: "One Market Plaza, Suite 1800, San Francisco, CA 94105", phone: "+1 (415) 555-0190" },
    ],
  },
  {
    slug: "europe",
    name: "Europe",
    tagline: "London Hub & Continental Coverage",
    cities: "London · Zurich · Frankfurt · Geneva",
    image: "/sliders/c-dustin-91AQt9p4Mo8.jpg",
    offices: [
      { city: "London", address: "One Canada Square, Canary Wharf, London E14 5AB", phone: "+44 20 7002 8000" },
      { city: "Zurich", address: "Bahnhofstrasse 52, 8001 Zurich, Switzerland", phone: "+41 44 555 0200" },
    ],
  },
  {
    slug: "middle-east",
    name: "Middle East",
    tagline: "Regional Gateway to Capital Markets",
    cities: "Dubai · Abu Dhabi · Doha · Riyadh",
    image: "/gallery/christina-wocintechchat-com-m-bPVM4nOy0Rg.jpg",
    offices: [
      { city: "Dubai", address: "Burj Khalifa, Level 39, Downtown Dubai, UAE", phone: "+971 4 555 0300" },
      { city: "Abu Dhabi", address: "Al Maryah Island, Abu Dhabi Global Market, UAE", phone: "+971 2 555 0310" },
    ],
  },
  {
    slug: "asia-pacific",
    name: "Asia Pacific",
    tagline: "Strategic Access to Asian Markets",
    cities: "Singapore · Hong Kong · Tokyo · Sydney",
    image: "/gallery/krakenimages-376KN_ISplE.jpg",
    offices: [
      { city: "Singapore", address: "Marina Bay Financial Centre, Tower 3, Singapore 018982", phone: "+65 6557 0400" },
      { city: "Hong Kong", address: "Two International Finance Centre, 8 Finance Street, Central, Hong Kong", phone: "+852 3555 0500" },
    ],
  },
  {
    slug: "latin-america",
    name: "Latin America",
    tagline: "Connecting Emerging Market Opportunities",
    cities: "São Paulo · Mexico City · Bogotá · Santiago",
    image: "/gallery/sebastian-herrmann-O2o1hzDA7iE.jpg",
    offices: [
      { city: "São Paulo", address: "Av. Brigadeiro Faria Lima, 3400, São Paulo, SP 04538-132, Brazil", phone: "+55 11 5555 0600" },
      { city: "Mexico City", address: "Paseo de la Reforma 300, Colonia Juárez, 06600, Mexico City", phone: "+52 55 5555 0610" },
    ],
  },
];

export default function LocationsContent() {
  return (
    <main className="min-h-screen bg-white">
      <PageHero
        title="Global Offices"
        subtitle="Northwest Capital serves clients worldwide from strategically located offices across five continents."
        page="default"
        image="/ceo-about-us.jpeg"
      />

      {/* Overview */}
      <section className="py-28 lg:py-40 bg-[#F8F5F0]">
        <div className="container mx-auto px-6 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
            <div>
              <div className="flex items-center gap-4 mb-6">
                <div className="w-10 h-[3px] bg-[#C9A227]" />
                <span className="text-[#C9A227] text-sm font-semibold tracking-[0.2em] uppercase">Worldwide Presence</span>
              </div>
              <h2 className="text-[clamp(2rem,4vw,2.75rem)] font-heading font-bold text-[#1B4332] mb-8 leading-tight">
                Wherever You Are, <span className="text-[#C9A227]">We Are There</span>
              </h2>
              <p className="text-base lg:text-lg text-[#1B4332]/60 leading-relaxed mb-6">
                With offices in 10 cities across 5 regions, Northwest Capital provides local expertise with global reach. Our international presence allows us to serve clients across time zones, cultures, and markets with the same commitment to excellence.
              </p>
              <p className="text-base lg:text-lg text-[#1B4332]/60 leading-relaxed">
                Each office is staffed with experienced professionals who understand local market dynamics while drawing on the firm&apos;s global resources and institutional knowledge.
              </p>
            </div>
            <div className="relative">
              <div className="relative h-[480px] overflow-hidden bg-[#0F2D1F] rounded-sm">
                <div className="absolute inset-0 flex items-center justify-center">
                  <Globe size={140} className="text-[#C9A227]/10" />
                </div>
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="text-center">
                    <p className="text-7xl lg:text-8xl font-heading font-bold text-[#C9A227]">10</p>
                    <p className="text-white text-sm uppercase tracking-[0.3em] mt-3 font-medium">Global Offices</p>
                    <p className="text-white text-sm uppercase tracking-[0.3em] mt-1 font-medium">5 Continents</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Regions Grid */}
      <section className="py-28 lg:py-40">
        <div className="container mx-auto px-6 lg:px-12">
          <div className="text-center mb-20">
            <div className="flex items-center justify-center gap-4 mb-5">
              <div className="w-10 h-[3px] bg-[#C9A227]" />
              <span className="text-[#C9A227] text-sm font-semibold tracking-[0.25em] uppercase">Our Locations</span>
            </div>
            <h2 className="text-[clamp(2rem,4vw,2.75rem)] font-heading font-bold text-[#1B4332]">Find Your Nearest Office</h2>
          </div>

          <div className="space-y-12">
            {regions.map((region, index) => (
              <motion.div
                key={region.slug}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.08 }}
                className="bg-[#F8F5F0] border border-[#C9A227]/10 hover:border-[#C9A227]/40 shadow-sm hover:shadow-md transition-all duration-300 overflow-hidden group rounded-sm"
              >
                <div className="grid grid-cols-1 lg:grid-cols-3">
                  {/* Image */}
                  <div className="relative h-72 lg:h-auto overflow-hidden">
                    <div
                      className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-105"
                      style={{ backgroundImage: `url(${region.image})` }}
                    />
                    <div className="absolute inset-0 bg-gradient-to-r from-[#1B4332]/60 to-transparent" />
                    <div className="absolute bottom-0 left-0 right-0 p-8 lg:hidden">
                      <h3 className="text-2xl font-heading font-bold text-white">{region.name}</h3>
                      <p className="text-white text-base mt-1">{region.tagline}</p>
                    </div>
                  </div>

                  {/* Info */}
                  <div className="lg:col-span-2 p-8 lg:p-10">
                    <div className="hidden lg:flex items-center gap-4 mb-5">
                      <div className="w-10 h-10 bg-[#C9A227]/8 flex items-center justify-center rounded-sm">
                        <MapPin size={18} className="text-[#C9A227]" />
                      </div>
                      <h3 className="text-2xl font-heading font-bold text-[#1B4332]">{region.name}</h3>
                      <span className="text-[#1B4332]/30 text-base">·</span>
                      <span className="text-[#1B4332]/50 text-base">{region.tagline}</span>
                    </div>
                    <p className="text-[#C9A227]/80 text-xs uppercase tracking-[0.25em] font-semibold mb-2 lg:block hidden">Cities</p>
                    <p className="text-[#1B4332]/60 text-base mb-8">{region.cities}</p>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 mb-8">
                      {region.offices.map((office) => (
                        <div key={office.city} className="bg-white p-6 border border-[#C9A227]/10 hover:border-[#C9A227]/30 transition-colors rounded-sm">
                          <p className="font-heading font-bold text-[#1B4332] text-base mb-3">{office.city}</p>
                          <p className="text-[#1B4332]/50 text-sm mb-3 leading-relaxed">{office.address}</p>
                          <a href={`tel:${office.phone.replace(/\s/g, "")}`} className="text-[#C9A227] text-sm font-medium hover:underline decoration-[#C9A227]/40 underline-offset-4">{office.phone}</a>
                        </div>
                      ))}
                    </div>

                    <Link
                      href={`/locations/${region.slug}`}
                      className="inline-flex items-center gap-2 text-[#C9A227] text-sm uppercase tracking-[0.2em] font-semibold hover:gap-3 transition-all group/link"
                    >
                      View Regional Details <ArrowRight size={14} className="group-hover/link:translate-x-1 transition-transform" />
                    </Link>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Global Coverage CTA */}
      <section className="py-28 lg:py-40 bg-[#1B4332]">
        <div className="container mx-auto px-6 lg:px-12 text-center">
          <div className="w-14 h-14 bg-[#C9A227]/15 flex items-center justify-center mx-auto mb-8 rounded-sm">
            <Globe size={28} className="text-[#C9A227]" />
          </div>
          <h2 className="text-[clamp(2rem,4vw,2.75rem)] font-heading font-bold text-white mb-5">Global Reach, Local Expertise</h2>
          <p className="text-white text-base lg:text-lg max-w-xl mx-auto mb-10 leading-relaxed">
            No matter where your financial needs take you, Northwest Capital has the global infrastructure and local knowledge to serve you.
          </p>
          <Link
            href="/consultation"
            className="btn-gold inline-flex items-center gap-3 bg-[#C9A227] text-[#1B4332] px-10 py-4 font-heading font-bold text-base tracking-wide hover:bg-[#D4B44A] transition-all duration-300 rounded-sm"
          >
            Contact Your Nearest Office <ArrowRight size={18} />
          </Link>
        </div>
      </section>
    </main>
  );
}
