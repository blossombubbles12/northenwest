"use client";

import { motion } from "framer-motion";
import { Search, FileSearch, CheckSquare, Briefcase, Handshake } from "lucide-react";

const steps = [
  {
    number: "01",
    icon: Search,
    title: "Discovery & Assessment",
    description:
      "We begin by understanding your financial objectives, risk tolerance, timeline, and the full context of your situation — building a foundation of clarity before any strategy is proposed.",
  },
  {
    number: "02",
    icon: FileSearch,
    title: "Analysis & Strategy",
    description:
      "Our team conducts rigorous analysis of the opportunity or challenge, developing tailored strategies supported by deep market knowledge and quantitative modeling.",
  },
  {
    number: "03",
    icon: CheckSquare,
    title: "Structuring & Approval",
    description:
      "We structure the optimal solution with transparent terms, competitive pricing, and clear documentation — ensuring complete alignment before proceeding to execution.",
  },
  {
    number: "04",
    icon: Briefcase,
    title: "Execution & Deployment",
    description:
      "Capital is deployed efficiently with dedicated project management. We coordinate all parties and milestones to ensure seamless execution from start to finish.",
  },
  {
    number: "05",
    icon: Handshake,
    title: "Ongoing Partnership",
    description:
      "Our relationship continues beyond closing. We provide ongoing support, regular reviews, and remain available as your financial needs evolve — a true long-term partnership.",
  },
];

export default function ProcessSection() {
  return (
    <section className="py-28 lg:py-40 bg-white">
      <div className="container mx-auto">
        {/* Header — two column */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 mb-24">
          <div className="lg:col-span-5">
            <div className="flex items-center gap-4 mb-6">
              <div className="w-12 h-[2px] bg-[#C9A227]" />
              <span className="text-[#C9A227] text-xs font-semibold tracking-[0.25em] uppercase">
                How We Work
              </span>
            </div>
            <h2
              className="font-heading font-bold text-[#1B4332] leading-[1.1]"
              style={{ fontSize: "clamp(2.25rem, 4.5vw, 3.75rem)" }}
            >
              Our Engagement Process
            </h2>
          </div>
          <div className="lg:col-span-7 flex items-end">
            <p className="text-base lg:text-lg text-[#1B4332]/60 leading-relaxed max-w-xl">
              Every client engagement follows a proven five-step process designed to deliver
              clarity, confidence, and exceptional outcomes — from initial conversation to
              long-term partnership.
            </p>
          </div>
        </div>

        {/* Steps */}
        <div className="grid grid-cols-1 md:grid-cols-5 gap-0 relative">
          {/* Connector line — desktop only */}
          <div className="hidden md:block absolute top-8 left-[10%] right-[10%] h-[1px] bg-[#C9A227]/15 z-0" />

          {steps.map((step, i) => (
            <motion.div
              key={step.number}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.12, duration: 0.6, ease: [0.25, 0.1, 0.25, 1] }}
              className="relative z-10 flex flex-col items-center text-center px-5 group"
            >
              {/* Icon circle — larger, gold border default, solid gold on hover */}
              <div className="w-16 h-16 bg-white border border-[#C9A227] flex items-center justify-center mb-7 group-hover:bg-[#C9A227] group-hover:border-[#C9A227] transition-all duration-300 shadow-sm group-hover:shadow-lg group-hover:shadow-[#C9A227]/20">
                <step.icon
                  size={22}
                  className="text-[#C9A227] group-hover:text-white transition-colors duration-300"
                  strokeWidth={1.5}
                />
              </div>

              {/* Phase badge — tag-premium style */}
              <span className="inline-block bg-[#C9A227]/10 text-[#C9A227] px-3 py-1 text-[10px] font-semibold tracking-[0.25em] uppercase mb-3">
                Phase {step.number}
              </span>

              {/* Title */}
              <h3 className="font-heading font-bold text-[#1B4332] text-sm mb-3 leading-snug">
                {step.title}
              </h3>

              {/* Description */}
              <p className="text-sm text-[#1B4332]/50 leading-relaxed max-w-[220px]">
                {step.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
