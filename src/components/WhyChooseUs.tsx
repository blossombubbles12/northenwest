"use client";

import { motion } from "framer-motion";
import Image from "next/image";

const differentiators = [
  {
    image: "/gallery/krakenimages-376KN_ISplE.jpg",
    title: "Fiduciary Commitment",
    description:
      "We operate under the highest standard of fiduciary care. Every recommendation is made with your best interests as our sole guide — no conflicts, no proprietary products, no hidden incentives.",
  },
  {
    image: "/gallery/sebastian-herrmann-O2o1hzDA7iE.jpg",
    title: "Institutional Expertise",
    description:
      "Our team brings decades of experience from top-tier financial institutions, providing sophisticated analysis and execution typically reserved for the largest endowments and family offices.",
  },
  {
    image: "/sliders/vitaly-gariev-g-kAqqIRM78-unsplash.jpg",
    title: "Direct Capital Deployment",
    description:
      "We lend and invest from our own balance sheet. No committees, no brokers, no syndication delays. Decisions are made quickly and commitments are honored with certainty.",
  },
  {
    image: "/gallery/christina-wocintechchat-com-m-bPVM4nOy0Rg.jpg",
    title: "Enduring Partnerships",
    description:
      "We build relationships, not transactions. Our clients return to us across multiple deals and generations because we deliver consistency, transparency, and genuine partnership.",
  },
];

export default function WhyChooseUs() {
  return (
    <section
      className="py-28 lg:py-40 relative overflow-hidden"
      style={{
        background: "linear-gradient(180deg, #F8F5F0 0%, #f3efe8 100%)",
      }}
    >
      <div className="absolute inset-0 opacity-[0.03] pointer-events-none">
        <div
          className="absolute top-0 right-0 w-[600px] h-[600px] rounded-full"
          style={{
            background:
              "radial-gradient(circle at center, #C9A227 0%, transparent 70%)",
          }}
        />
        <div
          className="absolute bottom-0 left-0 w-[500px] h-[500px] rounded-full"
          style={{
            background:
              "radial-gradient(circle at center, #1B4332 0%, transparent 70%)",
          }}
        />
      </div>

      <div className="container mx-auto relative z-10">
        <div className="max-w-2xl mb-16 lg:mb-24">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="flex items-center gap-4 mb-6"
          >
            <div
              className="w-12 h-[2px]"
              style={{
                background:
                  "linear-gradient(90deg, #C9A227 0%, #D4B44A 100%)",
              }}
            />
            <span className="text-[#C9A227] text-xs font-semibold tracking-[0.25em] uppercase">
              Why Northwest Capital
            </span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-[clamp(2.25rem,4.5vw,3.75rem)] font-heading font-bold text-[#1B4332] leading-[1.15]"
          >
            Built on Trust.{" "}
            <span className="text-[#C9A227]">Driven by Results.</span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-base lg:text-lg text-[#1B4332]/60 leading-relaxed mt-6 max-w-xl"
          >
            Four principles that define every relationship we build and every
            transaction we execute.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
          {differentiators.map((item, index) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.12, duration: 0.6 }}
              className="group relative bg-white p-10 lg:p-12 border-l-[3px] border-[#C9A227]/40 hover:border-[#C9A227] transition-all duration-500"
              style={{
                boxShadow:
                  "0 1px 3px rgba(27,67,50,0.04), 0 4px 16px rgba(27,67,50,0.03)",
              }}
              onMouseEnter={(e) => {
                const el = e.currentTarget;
                el.style.boxShadow =
                  "0 4px 12px rgba(27,67,50,0.06), 0 16px 48px rgba(27,67,50,0.06)";
              }}
              onMouseLeave={(e) => {
                const el = e.currentTarget;
                el.style.boxShadow =
                  "0 1px 3px rgba(27,67,50,0.04), 0 4px 16px rgba(27,67,50,0.03)";
              }}
            >
              <div className="relative w-full h-52 overflow-hidden mb-8 group-hover:brightness-110 transition-all duration-500">
                <Image
                  src={item.image}
                  alt={item.title}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                  sizes="(max-width: 640px) 100vw, 50vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#1B4332]/60 to-transparent" />
              </div>

              <h3 className="text-xl lg:text-2xl font-heading font-bold text-[#1B4332] mb-4 leading-tight">
                {item.title}
              </h3>
              <p className="text-base lg:text-lg text-[#1B4332]/60 leading-relaxed">
                {item.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
