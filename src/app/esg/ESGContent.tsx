"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowRight, Leaf, Heart, Scale, TrendingUp, Globe, Users, ShieldCheck as ShieldCheckIcon } from "lucide-react";
import PageHero from "@/components/PageHero";

const pillars = [
  {
    icon: Leaf,
    title: "Environmental",
    color: "border-l-[#C9A227]",
    items: [
      "Carbon-neutral operations by 2030",
      "Sustainable investment framework integration",
      "Green financing and renewable energy deployment",
      "Climate risk assessment in all lending decisions",
      "Paperless operations and digital transformation",
    ],
  },
  {
    icon: Heart,
    title: "Social",
    color: "border-l-[#C9A227]",
    items: [
      "Diversity, equity & inclusion across all levels",
      "Community reinvestment and financial literacy programs",
      "Employee volunteer initiatives (2,000+ hours annually)",
      "Supplier diversity program",
      "Affordable housing and community development financing",
    ],
  },
  {
    icon: Scale,
    title: "Governance",
    color: "border-l-[#C9A227]",
    items: [
      "Independent board with diverse expertise",
      "Robust compliance and risk management framework",
      "Transparent reporting and client communication",
      "Anti-money laundering and know-your-client excellence",
      "Executive compensation tied to ESG metrics",
    ],
  },
];

const initiatives = [
  { year: "2026", title: "Carbon Neutrality Roadmap", desc: "Published comprehensive plan to achieve carbon-neutral operations by 2030, including renewable energy procurement and offset programs." },
  { year: "2025", title: "ESG-Linked Lending Framework", desc: "Launched innovative lending products with pricing incentives tied to borrower ESG performance improvements." },
  { year: "2024", title: "DEI Commitment", desc: "Achieved 40% diverse representation in management roles and launched employee resource groups across all offices." },
  { year: "2023", title: "Sustainable Investment Policy", desc: "Formalized ESG integration across all investment and lending decision-making processes." },
];

export default function ESGContent() {
  return (
    <main className="min-h-screen bg-white pb-24">
      <PageHero
        title="ESG & Impact"
        subtitle="Our commitment to responsible capitalism — integrating environmental stewardship, social responsibility, and governance excellence into everything we do."
        page="default"
        image="/sliders/vitaly-gariev-g-kAqqIRM78-unsplash.jpg"
      />

      {/* Overview */}
      <section className="py-28 lg:py-40">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-24 items-center mb-28">
            <div>
              <div className="flex items-center gap-4 mb-6">
                <div className="w-12 h-[2px] bg-[#C9A227]" />
                <span className="text-[#C9A227] text-xs font-semibold tracking-[0.25em] uppercase">Our Commitment</span>
              </div>
              <h2 className="text-[clamp(2.25rem,4.5vw,3.75rem)] font-heading font-bold text-[#1B4332] leading-[1.1] mb-8">
                Responsible Capital <span className="text-[#C9A227]">for a Better Future</span>
              </h2>
              <p className="text-base lg:text-lg text-[#1B4332]/60 leading-relaxed mb-6">
                At Northwest Capital, we believe that financial success and positive impact are not mutually exclusive. We are committed to deploying capital responsibly, operating sustainably, and contributing meaningfully to the communities we serve.
              </p>
              <p className="text-base lg:text-lg text-[#1B4332]/60 leading-relaxed">
                Our ESG framework guides every aspect of our business — from investment decisions and lending practices to our own operations and culture.
              </p>
            </div>
            <div className="grid grid-cols-2 gap-6">
              {[
                { value: "2030", label: "Carbon Neutral Target" },
                { value: "40%", label: "Diverse Mgmt Representation" },
                { value: "2,000+", label: "Volunteer Hours/Year" },
                { value: "100%", label: "ESG-Integrated Deals" },
              ].map((s, i) => (
                <motion.div
                  key={s.label}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.08 }}
                  className="bg-[#F8F5F0] p-10 text-center rounded-sm shadow-premium"
                >
                  <p className="text-4xl md:text-5xl font-heading font-bold text-[#C9A227] mb-3">{s.value}</p>
                  <p className="text-[#1B4332]/60 text-sm uppercase tracking-[0.15em] font-medium">{s.label}</p>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Three Pillars */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-28">
            {pillars.map((pillar, i) => (
              <motion.div
                key={pillar.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
                className="bg-white border border-[#C9A227]/10 hover:border-[#C9A227]/30 hover:shadow-premium transition-all duration-500 p-10 lg:p-12 rounded-sm"
              >
                <div className="w-14 h-14 bg-[#C9A227]/8 border border-[#C9A227]/10 flex items-center justify-center mb-8">
                  <pillar.icon size={28} className="text-[#C9A227]" strokeWidth={1.5} />
                </div>
                <h3 className="text-xl font-heading font-bold text-[#1B4332] mb-6">{pillar.title}</h3>
                <ul className="space-y-4">
                  {pillar.items.map((item, j) => (
                    <li key={j} className="flex items-start gap-3 text-base text-[#1B4332]/60 leading-relaxed">
                      <ShieldCheckIcon size={16} className="text-[#C9A227] shrink-0 mt-1" />
                      {item}
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>

          {/* Milestones */}
          <div>
            <div className="flex items-center gap-4 mb-6">
              <div className="w-12 h-[2px] bg-[#C9A227]" />
              <span className="text-[#C9A227] text-xs font-semibold tracking-[0.25em] uppercase">Timeline</span>
            </div>
            <h2 className="text-[clamp(2.25rem,4.5vw,3.75rem)] font-heading font-bold text-[#1B4332] leading-[1.1] mb-12">Our ESG Journey</h2>
            <div className="space-y-0 divide-y divide-[#C9A227]/10">
              {initiatives.map((item, i) => (
                <motion.div
                  key={item.year}
                  initial={{ opacity: 0, x: -10 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="py-8 grid grid-cols-12 gap-6 items-start"
                >
                  <div className="col-span-2">
                    <span className="text-[#C9A227] font-heading font-bold text-2xl">{item.year}</span>
                  </div>
                  <div className="col-span-10">
                    <h3 className="font-heading font-bold text-[#1B4332] text-lg mb-2">{item.title}</h3>
                    <p className="text-base text-[#1B4332]/60 leading-relaxed">{item.desc}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-28 lg:py-40 bg-[#1B4332]">
        <div className="container mx-auto px-6 text-center">
          <Globe size={48} className="text-[#C9A227]/40 mx-auto mb-8" />
          <h2 className="text-[clamp(2.25rem,4.5vw,3.75rem)] font-heading font-bold text-white leading-[1.1] mb-6">Learn More About Our Impact</h2>
          <p className="text-base lg:text-lg text-white leading-relaxed mb-10 max-w-2xl mx-auto">
            Download our latest ESG report and learn how we&apos;re making a difference.
          </p>
          <Link href="#" className="inline-flex items-center gap-3 bg-[#C9A227] text-[#1B4332] px-12 py-5 font-heading font-semibold text-base tracking-wide hover:bg-white transition-all duration-300 rounded-sm shadow-lg shadow-[#C9A227]/20">
            Download ESG Report <ArrowRight size={18} />
          </Link>
        </div>
      </section>
    </main>
  );
}
