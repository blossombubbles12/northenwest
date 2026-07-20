"use client";

import { motion } from "framer-motion";
import {
  MessageSquare,
  FileSearch,
  CheckSquare,
  Briefcase,
  Handshake,
  Landmark,
  Building2,
  TrendingUp,
  ShieldCheck,
  Scale,
  ArrowRight,
  CheckCircle2,
} from "lucide-react";
import Link from "next/link";
import PageHero from "@/components/PageHero";

const servicesList = [
  {
    id: "private-lending",
    title: "Private Lending",
    desc: "Bespoke lending solutions for discerning borrowers who require speed, flexibility, and certainty of execution. From bridge loans to structured credit, we deploy capital with discretion.",
    features: ["Bridge & Interim Financing", "Commercial Real Estate Loans", "Secured Term Lending", "Private Credit Facilities"],
    image: "/sliders/c-dustin-91AQt9p4Mo8.jpg",
    icon: Landmark,
  },
  {
    id: "commercial-real-estate-financing",
    title: "Commercial Real Estate Financing",
    desc: "Comprehensive financing across the CRE spectrum — acquisition, development, bridge, value-add repositioning, and permanent capital. Serving experienced sponsors and institutional investors.",
    features: ["Acquisition & Development Loans", "Bridge & Transitional Financing", "Value-Add Repositioning", "Construction & Permanent Lending"],
    image: "/gallery/christina-wocintechchat-com-m-bPVM4nOy0Rg.jpg",
    icon: Building2,
  },
  {
    id: "business-capital-growth",
    title: "Business Capital & Growth",
    desc: "Strategic growth capital, acquisition financing, and recapitalization solutions for established mid-market companies seeking to expand, transition, or optimize their capital structure.",
    features: ["Growth Capital & Expansion", "Mergers & Acquisitions", "Management Buyouts", "Recapitalization"],
    image: "/gallery/krakenimages-376KN_ISplE.jpg",
    icon: TrendingUp,
  },
  {
    id: "wealth-management",
    title: "Wealth Management",
    desc: "Comprehensive wealth management integrating investment strategy, tax planning, estate preservation, and family governance for high-net-worth individuals, families, and foundations.",
    features: ["Financial Planning", "Portfolio Management", "Estate & Legacy Planning", "Family Office Services"],
    image: "/gallery/sebastian-herrmann-O2o1hzDA7iE.jpg",
    icon: ShieldCheck,
  },
  {
    id: "investment-advisory",
    title: "Investment Advisory",
    desc: "Institutional-grade investment counsel for sophisticated clients. Globally diversified portfolios built on rigorous research, risk management, and a long-term investment philosophy.",
    features: ["OCIO Services", "Asset Allocation", "Manager Selection", "Alternative Investments"],
    image: "/ceo-about-us.jpeg",
    icon: TrendingUp,
  },
  {
    id: "asset-based-lending",
    title: "Asset-Based Lending",
    desc: "Flexible, scalable working capital facilities secured against receivables, inventory, equipment, and other tangible assets. Ideal for growth companies and special situations.",
    features: ["Receivables Financing", "Inventory & Equipment Lending", "Revolving Credit Facilities", "Special Situations"],
    image: "/mufid-majnun-ji0wcfoW7Zc-unsplash.jpg",
    icon: Scale,
  },
];

const processSteps = [
  { number: "01", icon: MessageSquare, title: "Discovery", desc: "We learn your story, understand your objectives, and assess how we can help." },
  { number: "02", icon: FileSearch, title: "Analysis & Strategy", desc: "Rigorous analysis and tailored strategy development." },
  { number: "03", icon: CheckSquare, title: "Structuring & Approval", desc: "Transparent terms, competitive pricing, streamlined approval." },
  { number: "04", icon: Briefcase, title: "Execution", desc: "Efficient deployment with dedicated project management." },
  { number: "05", icon: Handshake, title: "Ongoing Partnership", desc: "Long-term relationship with ongoing support and reviews." },
];

export default function ServicesContent() {
  return (
    <main className="min-h-screen bg-white overflow-x-hidden">
      <PageHero
        title="Our Solutions"
        subtitle="From private lending to wealth management — comprehensive financial solutions tailored to your objectives."
        page="services"
      />

      {/* Services list */}
      <section className="py-28 lg:py-40">
        <div className="container mx-auto px-6">
          <div className="space-y-28 lg:space-y-40">
            {servicesList.map((service, index) => (
              <div
                key={service.id}
                className={`flex flex-col lg:flex-row items-center gap-16 lg:gap-20 ${
                  index % 2 !== 0 ? "lg:flex-row-reverse" : ""
                }`}
              >
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  className="w-full lg:w-1/2 group relative aspect-[4/3] overflow-hidden"
                >
                  <div
                    className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-105"
                    style={{ backgroundImage: `url(${service.image})` }}
                  />
                  <div className="absolute inset-0 bg-[#1B4332]/10 group-hover:bg-transparent transition-colors duration-500" />
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, x: index % 2 === 0 ? 24 : -24 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  className="w-full lg:w-1/2 space-y-7 border-l-[3px] border-[#C9A227] pl-8"
                >
                  <div className="flex items-center gap-3">
                    <service.icon size={22} className="text-[#C9A227]" strokeWidth={1.5} />
                    <span className="text-[#C9A227] text-sm uppercase tracking-[0.2em] font-medium">Solution</span>
                  </div>
                  <h2 className="text-[clamp(2rem,4vw,3rem)] font-heading font-bold text-[#1B4332] leading-[1.1]">
                    {service.title}
                  </h2>
                  <div className="w-16 h-[2px] bg-[#C9A227]" />
                  <p className="text-base lg:text-lg text-[#1B4332]/60 leading-relaxed">{service.desc}</p>
                  <div className="grid grid-cols-2 gap-4">
                    {service.features.map(f => (
                      <div key={f} className="flex items-center gap-3 text-base text-[#1B4332]/65">
                        <CheckCircle2 size={16} className="text-[#C9A227] shrink-0" />
                        {f}
                      </div>
                    ))}
                  </div>
                  <Link
                    href={`/services/${service.id}`}
                    className="inline-flex items-center gap-3 text-[#C9A227] border-b border-[#C9A227]/30 pb-1.5 hover:border-[#C9A227] text-base font-medium uppercase tracking-widest transition-all hover:translate-x-1 pt-2"
                  >
                    Learn More <ArrowRight size={16} />
                  </Link>
                </motion.div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="py-28 lg:py-40 bg-[#F8F5F0]">
        <div className="container mx-auto px-6">
          <div className="text-center mb-20">
            <p className="text-[#C9A227] text-sm uppercase tracking-[0.25em] font-medium mb-4">
              How We Work
            </p>
            <h2 className="text-[clamp(2.25rem,4.5vw,3.75rem)] font-heading font-bold text-[#1B4332] leading-[1.1]">
              Our Engagement Process
            </h2>
          </div>
          <div className="relative grid grid-cols-1 md:grid-cols-5 gap-10">
            <div className="hidden md:block absolute top-8 left-[10%] right-[10%] h-[1px] bg-[#C9A227]/20" />
            {processSteps.map((step, i) => (
              <motion.div
                key={step.number}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="relative z-10 flex flex-col items-center text-center group"
              >
                <div className="w-16 h-16 bg-white border border-[#C9A227]/20 flex items-center justify-center mb-6 group-hover:bg-[#C9A227] group-hover:border-[#C9A227] transition-all duration-300">
                  <step.icon
                    size={22}
                    className="text-[#C9A227] group-hover:text-white transition-colors"
                    strokeWidth={1.5}
                  />
                </div>
                <span className="text-[#C9A227] text-xs font-bold uppercase tracking-[0.2em] mb-3">
                  Phase {step.number}
                </span>
                <h3 className="text-base font-heading font-semibold text-[#1B4332] mb-3">
                  {step.title}
                </h3>
                <p className="text-[#1B4332]/50 text-sm leading-relaxed">{step.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-28 lg:py-40 text-center">
        <div className="container mx-auto px-6">
          <h2 className="text-[clamp(2rem,4vw,3rem)] font-heading font-bold text-[#1B4332] leading-[1.1] mb-5">
            Ready to get started?
          </h2>
          <p className="text-base lg:text-lg text-[#1B4332]/55 mb-12 max-w-xl mx-auto leading-relaxed">
            Schedule a confidential consultation and discover how Northwest Capital can help you achieve your financial objectives.
          </p>
          <Link
            href="/consultation"
            className="inline-block bg-[#C9A227] text-[#1B4332] px-12 py-5 font-heading font-semibold text-base tracking-wide hover:bg-[#1B4332] hover:text-white transition-all duration-300 rounded-sm shadow-lg shadow-[#C9A227]/20"
          >
            Schedule a Consultation
          </Link>
        </div>
      </section>
    </main>
  );
}
