"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { SERVICES } from "@/lib/services-data";

export default function Services() {
  return (
    <section className="py-28 lg:py-40 bg-white relative overflow-hidden">
      <div className="absolute inset-0 pointer-events-none">
        <div
          className="absolute top-1/3 right-0 w-[500px] h-[500px] rounded-full opacity-[0.025]"
          style={{
            background:
              "radial-gradient(circle at center, #C9A227 0%, transparent 70%)",
          }}
        />
        <div
          className="absolute bottom-0 left-1/4 w-[400px] h-[400px] rounded-full opacity-[0.02]"
          style={{
            background:
              "radial-gradient(circle at center, #1B4332 0%, transparent 70%)",
          }}
        />
      </div>

      <div className="container mx-auto relative z-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-16 lg:mb-20">
          <div>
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
                Our Solutions
              </span>
            </motion.div>

            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="text-[clamp(2.25rem,4.5vw,3.75rem)] font-heading font-bold text-[#1B4332] leading-[1.15]"
            >
              Comprehensive Financial Solutions
            </motion.h2>
          </div>

          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-base lg:text-lg text-[#1B4332]/50 leading-relaxed max-w-sm md:text-right"
          >
            From private lending to wealth management, we provide the capital and
            counsel you need to achieve your financial objectives.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {SERVICES.map((service, index) => (
            <motion.div
              key={service.slug}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.08, duration: 0.5 }}
              viewport={{ once: true }}
            >
              <Link
                href={`/services/${service.slug}`}
                className="group flex flex-col h-full bg-white p-10 border border-[#1B4332]/6 hover:border-[#C9A227]/30 transition-all duration-500"
                style={{
                  boxShadow:
                    "0 1px 3px rgba(27,67,50,0.03), 0 2px 12px rgba(27,67,50,0.02)",
                }}
                onMouseEnter={(e) => {
                  const el = e.currentTarget;
                  el.style.boxShadow =
                    "0 8px 24px rgba(27,67,50,0.06), 0 24px 64px rgba(27,67,50,0.04)";
                  el.style.transform = "translateY(-4px)";
                }}
                onMouseLeave={(e) => {
                  const el = e.currentTarget;
                  el.style.boxShadow =
                    "0 1px 3px rgba(27,67,50,0.03), 0 2px 12px rgba(27,67,50,0.02)";
                  el.style.transform = "translateY(0)";
                }}
              >
                <div className="relative w-full h-48 overflow-hidden mb-8">
                  <Image
                    src={service.image}
                    alt={service.title}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                    sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#1B4332]/50 to-transparent" />
                </div>

                <h3 className="text-xl font-heading font-bold text-[#1B4332] mb-3 group-hover:text-[#C9A227] transition-colors duration-300 leading-tight">
                  {service.title}
                </h3>

                <p className="text-base lg:text-lg text-[#1B4332]/55 leading-relaxed flex-1 mb-6">
                  {service.tagline}
                </p>

                <div className="flex items-center gap-2 text-[#C9A227] text-xs font-semibold uppercase tracking-[0.2em] opacity-0 group-hover:opacity-100 transition-all duration-300 translate-y-2 group-hover:translate-y-0">
                  Learn More
                  <ArrowUpRight
                    size={14}
                    className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  />
                </div>
              </Link>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5 }}
          className="mt-16 text-center"
        >
          <Link
            href="/services"
            className="group inline-flex items-center gap-2 text-sm font-semibold text-[#1B4332]/50 hover:text-[#C9A227] transition-colors uppercase tracking-[0.25em] pb-1 border-b border-transparent hover:border-[#C9A227]"
          >
            View All Solutions
            <ArrowUpRight
              size={14}
              className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform"
            />
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
