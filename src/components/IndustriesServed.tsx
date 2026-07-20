"use client";

import { motion } from "framer-motion";
import { Building2, Heart, Microscope, Factory, Building, Hotel } from "lucide-react";

const industries = [
  {
    icon: Building2,
    title: "Real Estate",
    description:
      "Comprehensive financing for commercial, residential, and mixed-use developments across all asset classes and markets.",
  },
  {
    icon: Heart,
    title: "Healthcare",
    description:
      "Growth capital, acquisition financing, and facility funding for healthcare services, technology, and life sciences companies.",
  },
  {
    icon: Microscope,
    title: "Technology",
    description:
      "Growth equity, venture debt, and strategic capital for technology companies at every stage of their lifecycle.",
  },
  {
    icon: Factory,
    title: "Manufacturing",
    description:
      "Asset-based lending, equipment financing, and acquisition capital for industrial and manufacturing businesses.",
  },
  {
    icon: Building,
    title: "Energy & Infrastructure",
    description:
      "Project finance, development capital, and structured credit for energy, infrastructure, and sustainability initiatives.",
  },
  {
    icon: Hotel,
    title: "Hospitality & Leisure",
    description:
      "Construction financing, acquisition loans, and recapitalization solutions for hotels, resorts, and hospitality assets.",
  },
];

export default function IndustriesServed() {
  return (
    <section
      className="py-28 lg:py-40"
      style={{ background: "linear-gradient(180deg, #F8F5F0 0%, #F3EDE3 100%)" }}
    >
      <div className="container mx-auto">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-16">
          <div>
            <div className="flex items-center gap-4 mb-6">
              <div className="w-12 h-[2px] bg-[#C9A227]" />
              <span className="text-[#C9A227] text-xs font-semibold tracking-[0.25em] uppercase">
                Sectors We Serve
              </span>
            </div>
            <h2
              className="font-heading font-bold text-[#1B4332] leading-[1.1]"
              style={{ fontSize: "clamp(2.25rem, 4.5vw, 3.75rem)" }}
            >
              Industries We Finance
            </h2>
          </div>
          <p className="text-base lg:text-lg text-[#1B4332]/60 leading-relaxed max-w-sm md:text-right">
            Northwest Capital brings deep sector expertise and flexible capital solutions across a broad range of industries.
          </p>
        </div>

        {/* Grid — 3x2 */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {industries.map(({ icon: Icon, title, description }, index) => (
            <motion.div
              key={title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.08, duration: 0.6, ease: [0.25, 0.1, 0.25, 1] }}
              className="bg-white p-8 lg:p-10 border border-[#C9A227]/10 hover:border-[#C9A227]/30 hover:shadow-lg hover:shadow-[#081A10]/5 transition-all duration-400 group"
            >
              {/* Icon row */}
              <div className="flex items-center gap-4 mb-5">
                <div className="w-10 h-10 bg-[#C9A227]/10 flex items-center justify-center group-hover:bg-[#C9A227]/20 transition-colors duration-300">
                  <Icon size={20} className="text-[#C9A227]" strokeWidth={1.5} />
                </div>
                <h3 className="text-sm font-heading font-semibold text-[#1B4332] uppercase tracking-widest">
                  {title}
                </h3>
              </div>

              {/* Description */}
              <p className="text-base lg:text-lg text-[#1B4332]/60 leading-relaxed">
                {description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
