"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowRight, Handshake, Building2, Users, Globe, ShieldCheck, Briefcase } from "lucide-react";
import PageHero from "@/components/PageHero";

const partnerCategories = [
  {
    icon: Building2,
    title: "Institutional Investors",
    description: "Pension funds, insurance companies, endowments, and foundations who partner with Northwest Capital for private credit and real estate investment opportunities.",
    partners: ["Global Pension Alliance", "Meridian Insurance Group", "Commonwealth Endowment", "Pacific Foundation Trust"],
  },
  {
    icon: Users,
    title: "Family Offices",
    description: "Single and multi-family offices who leverage our lending and investment platforms for direct deal access and co-investment opportunities.",
    partners: ["Stonebridge Family Office", "Heritage Capital Group", "Apex Family Advisors", "Crown Point Management"],
  },
  {
    icon: Globe,
    title: "International Banks",
    description: "Correspondent banking relationships that enable cross-border capital deployment and trade finance across our global office network.",
    partners: ["Atlantic International Bank", "Commonwealth Banking Corp", "Pacific Merchant Bank", "Nordic Financial Group"],
  },
  {
    icon: ShieldCheck,
    title: "Advisory Firms",
    description: "Legal, accounting, and advisory firms who refer clients and collaborate on complex transactions requiring our private capital expertise.",
    partners: ["Sterling & Associates LLP", "Crestview Advisors", "Pinnacle Consulting Group", "Oakwood Partners"],
  },
  {
    icon: Briefcase,
    title: "Intermediaries & Brokers",
    description: "Mortgage brokers, investment bankers, and placement agents who connect us with qualified borrowers and investment opportunities.",
    partners: ["Capital Markets Partners", "BridgePoint Securities", "Enterprise Capital Advisors", "Summit Financial Group"],
  },
  {
    icon: Handshake,
    title: "Strategic Alliances",
    description: "Strategic partners in adjacent industries — property managers, developers, technology providers — who enhance our service capabilities.",
    partners: ["Urban Development Corp", "GreenTech Solutions", "Premier Property Group", "DataStream Analytics"],
  },
];

export default function PartnersContent() {
  return (
    <main className="min-h-screen bg-white">
      <PageHero
        title="Partner Network"
        subtitle="Our ecosystem of trusted partners enables us to deliver superior outcomes for our clients."
        page="default"
        image="/sliders/vitaly-gariev-y7xUr3aDLX.jpg"
      />

      <section className="py-28 lg:py-40">
        <div className="container mx-auto px-6 lg:px-12">
          {/* Overview */}
          <div className="max-w-3xl mb-20 border-l-[3px] border-[#C9A227] pl-8">
            <p className="text-base lg:text-lg text-[#1B4332]/60 leading-relaxed">
              Northwest Capital maintains a carefully curated network of institutional partners who share our commitment to excellence, integrity, and client success. Together, we deliver a broader range of capabilities, deeper market access, and better outcomes for the clients we serve.
            </p>
          </div>

          {/* Partner Categories */}
          <div className="space-y-10">
            {partnerCategories.map((cat, index) => {
              const Icon = cat.icon;
              return (
                <motion.div
                  key={cat.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.06 }}
                  className="card-premium bg-[#F8F5F0] border border-[#C9A227]/10 hover:border-[#C9A227]/40 shadow-sm hover:shadow-md transition-all duration-300 p-8 lg:p-10 group"
                >
                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                    <div className="lg:col-span-4">
                      <div className="flex items-center gap-4 mb-4">
                        <div className="w-14 h-14 bg-[#C9A227]/8 flex items-center justify-center rounded-sm shrink-0 group-hover:bg-[#C9A227]/15 transition-colors">
                          <Icon size={22} className="text-[#C9A227]" strokeWidth={1.5} />
                        </div>
                        <h2 className="text-xl lg:text-2xl font-heading font-bold text-[#1B4332]">{cat.title}</h2>
                      </div>
                      <p className="text-[#1B4332]/60 text-base leading-relaxed mt-4">{cat.description}</p>
                    </div>
                    <div className="lg:col-span-8">
                      <p className="text-xs uppercase tracking-[0.25em] text-[#C9A227] font-semibold mb-4">Featured Partners</p>
                      <div className="grid grid-cols-2 gap-4">
                        {cat.partners.map((partner, j) => (
                          <div key={j} className="bg-white px-5 py-4 border border-[#C9A227]/10 hover:border-[#C9A227]/30 transition-colors flex items-center gap-4">
                            <div className="w-10 h-10 bg-[#F8F5F0] flex items-center justify-center text-sm font-heading font-bold text-[#1B4332] rounded-sm shrink-0">
                              {partner.split(" ").map(w => w[0]).slice(0, 2).join("")}
                            </div>
                            <span className="text-base text-[#1B4332]/70 font-medium">{partner}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Become a Partner CTA */}
      <section className="py-28 lg:py-40 bg-[#1B4332]">
        <div className="container mx-auto px-6 lg:px-12 text-center">
          <div className="w-14 h-14 bg-[#C9A227]/15 flex items-center justify-center mx-auto mb-8 rounded-sm">
            <Handshake size={28} className="text-[#C9A227]" />
          </div>
          <h2 className="text-[clamp(2rem,4vw,2.75rem)] font-heading font-bold text-white mb-5">Become a Partner</h2>
          <p className="text-white text-base lg:text-lg max-w-xl mx-auto mb-10 leading-relaxed">
            Interested in partnering with Northwest Capital? We&apos;re always looking to expand our network with best-in-class organizations.
          </p>
          <Link
            href="/consultation"
            className="btn-gold inline-flex items-center gap-3 bg-[#C9A227] text-[#1B4332] px-10 py-4 font-heading font-bold text-base tracking-wide hover:bg-[#D4B44A] transition-all duration-300 rounded-sm"
          >
            Partner With Us <ArrowRight size={18} />
          </Link>
        </div>
      </section>
    </main>
  );
}
