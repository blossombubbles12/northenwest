"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowRight, Building2, Heart, Microscope, Factory, Building, Hotel, TrendingUp, ShieldCheck as ShieldCheckIcon } from "lucide-react";
import PageHero from "@/components/PageHero";

const industries = [
  {
    slug: "real-estate",
    title: "Real Estate",
    icon: Building2,
    description: "Comprehensive financing for commercial, residential, and mixed-use developments across all asset classes and markets.",
    capabilities: ["Acquisition & Development Financing", "Bridge & Transitional Loans", "Construction & Major Renovation Lending", "Stabilized Asset Permanent Financing", "Mezzanine & Preferred Equity", "Value-Add Repositioning Capital"],
    deals: "$340M+",
    image: "/sliders/vitaly-gariev-g-kAqqIRM78-unsplash.jpg",
  },
  {
    slug: "healthcare",
    title: "Healthcare",
    icon: Heart,
    description: "Growth capital, acquisition financing, and strategic advisory for healthcare services, technology, and life sciences companies.",
    capabilities: ["Growth Capital & Expansion Financing", "Acquisition & Platform Build Financing", "Facility & Equipment Lending", "Management Buyout Financing", "Revenue-Based Financing", "Project Finance & Development"],
    deals: "$180M+",
    image: "/sliders/memento-media-2pPw5Glro5I.jpg",
  },
  {
    slug: "technology",
    title: "Technology",
    icon: Microscope,
    description: "Strategic capital for technology companies at every stage — from growth-stage venture debt to later-stage buyout financing.",
    capabilities: ["Growth Equity & Venture Debt", "Acquisition & Buyout Financing", "Recapitalization Solutions", "SaaS Revenue-Based Financing", "IPO & Exit Planning Advisory", "ESOP & Ownership Transition"],
    deals: "$120M+",
    image: "/sliders/c-dustin-91AQt9p4Mo8.jpg",
  },
  {
    slug: "manufacturing",
    title: "Manufacturing & Industrial",
    icon: Factory,
    description: "Asset-based lending, equipment financing, and acquisition capital for industrial and manufacturing businesses.",
    capabilities: ["Asset-Based Lending Facilities", "Equipment & Machinery Financing", "Acquisition & Buyout Capital", "Working Capital & Revolvers", "Supply Chain Financing", "Special Situations & Turnaround"],
    deals: "$200M+",
    image: "/gallery/krakenimages-376KN_ISplE.jpg",
  },
  {
    slug: "energy-infrastructure",
    title: "Energy & Infrastructure",
    icon: Building,
    description: "Project finance, development capital, and structured credit for energy, infrastructure, and sustainability-focused initiatives.",
    capabilities: ["Project Finance & Development Capital", "Renewable Energy Financing", "Infrastructure Debt & Credit", "Energy Transition Capital", "Public-Private Partnership (P3) Advisory", "Sustainability-Linked Financing"],
    deals: "$260M+",
    image: "/gallery/sebastian-herrmann-O2o1hzDA7iE.jpg",
  },
  {
    slug: "hospitality-leisure",
    title: "Hospitality & Leisure",
    icon: Hotel,
    description: "Construction financing, acquisition loans, and recapitalization solutions for hotels, resorts, restaurants, and leisure assets.",
    capabilities: ["Construction & Development Financing", "Acquisition & Renovation Loans", "Brand & Franchise Financing", "Resort & Destination Capital", "Gaming & Entertainment Financing", "Restaurant & F&B Expansion Capital"],
    deals: "$150M+",
    image: "/sliders/vitaly-gariev-y7xUr3aDLX.jpg",
  },
];

export default function IndustriesContent() {
  return (
    <main className="min-h-screen bg-white pb-28 lg:pb-40">
      <PageHero
        title="Industries We Serve"
        subtitle="Deep sector expertise across the industries that drive the global economy."
        page="default"
        image="/sliders/vitaly-gariev-g-kAqqIRM78-unsplash.jpg"
      />

      {/* Overview */}
      <section className="py-24 lg:py-32">
        <div className="container mx-auto px-6">
          <div className="max-w-3xl">
            <p className="text-base lg:text-lg text-[#1B4332]/60 leading-relaxed">
              Northwest Capital brings deep domain expertise and flexible capital solutions across a wide range of industries. Our sector-specialized teams combine market knowledge with financial acumen to deliver tailored solutions for each client&apos;s unique circumstances.
            </p>
          </div>
        </div>
      </section>

      {/* Industry Cards */}
      <section className="pb-20 lg:pb-28">
        <div className="container mx-auto px-6 space-y-24 lg:space-y-32">
          {industries.map((industry, index) => {
            const Icon = industry.icon;
            return (
              <motion.div
                key={industry.slug}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.08 }}
                className={`flex flex-col lg:flex-row gap-14 lg:gap-20 items-center ${index % 2 !== 0 ? "lg:flex-row-reverse" : ""}`}
              >
                <div className="w-full lg:w-1/2">
                  <div className="relative h-96 overflow-hidden group">
                    <div
                      className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-105"
                      style={{ backgroundImage: `url(${industry.image})` }}
                    />
                    <div className="absolute inset-0 bg-[#1B4332]/10" />
                    <div className="absolute bottom-6 left-6 bg-[#C9A227] text-[#1B4332] text-base font-bold px-5 py-3 shadow-lg shadow-[#C9A227]/20">
                      {industry.deals} Deployed
                    </div>
                  </div>
                </div>
                <div className="w-full lg:w-1/2 space-y-7 border-l-[3px] border-[#C9A227] pl-8">
                  <div className="flex items-center gap-4">
                    <div className="w-14 h-14 bg-[#C9A227]/8 border border-[#C9A227]/10 flex items-center justify-center">
                      <Icon size={24} className="text-[#C9A227]" strokeWidth={1.5} />
                    </div>
                    <h2 className="text-[clamp(1.75rem,3.5vw,2.5rem)] font-heading font-bold text-[#1B4332] leading-[1.1]">{industry.title}</h2>
                  </div>
                  <div className="w-12 h-[2px] bg-[#C9A227]" />
                  <p className="text-base lg:text-lg text-[#1B4332]/60 leading-relaxed">{industry.description}</p>
                  <div className="grid grid-cols-2 gap-3">
                    {industry.capabilities.slice(0, 4).map(c => (
                      <div key={c} className="flex items-center gap-3 text-sm lg:text-base text-[#1B4332]/65">
                        <ShieldCheckIcon size={14} className="text-[#C9A227] shrink-0" />
                        {c}
                      </div>
                    ))}
                  </div>
                  <Link
                    href={`/industries/${industry.slug}`}
                    className="inline-flex items-center gap-3 text-[#C9A227] text-sm uppercase tracking-widest font-medium hover:gap-4 transition-all pt-1"
                  >
                    Learn More <ArrowRight size={14} />
                  </Link>
                </div>
              </motion.div>
            );
          })}
        </div>
      </section>

      {/* CTA */}
      <section className="py-28 lg:py-40 bg-[#1B4332]">
        <div className="container mx-auto px-6 text-center">
          <h2 className="text-[clamp(2.25rem,4.5vw,3.75rem)] font-heading font-bold text-white leading-[1.1] mb-5">Ready to Discuss Your Industry?</h2>
          <p className="text-white mb-10 max-w-xl mx-auto text-base lg:text-lg leading-relaxed">
            Our sector-specialized teams are ready to understand your unique needs and deliver tailored capital solutions.
          </p>
          <Link href="/consultation" className="inline-flex items-center gap-3 bg-[#C9A227] text-[#1B4332] px-12 py-5 font-heading font-semibold text-base tracking-wide hover:bg-white transition-all duration-300 rounded-sm shadow-lg shadow-[#C9A227]/20">
            Schedule a Consultation <ArrowRight size={16} />
          </Link>
        </div>
      </section>
    </main>
  );
}
