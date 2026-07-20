"use client";

import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import { useState, useEffect } from "react";
import { ArrowRight, Quote } from "lucide-react";

const testimonials = [
  {
    quote:
      "Northwest Capital structured a bridge facility that no other lender could execute within our timeline. Their team underwrote the deal in two weeks and funded in under 30 days — a level of speed and certainty that was critical to our acquisition.",
    author: "Michael Harrison",
    role: "CEO, Harrison Street Properties",
    deal: "Midtown Tower Refinance — $24M",
  },
  {
    quote:
      "What sets Northwest apart is their genuine partnership approach. They didn't just provide capital; they helped us think through the optimal capital structure and introduced us to key relationships that accelerated our growth.",
    author: "Sarah Chen",
    role: "Founder & Managing Partner, Summit Healthcare Partners",
    deal: "Healthcare Platform Acquisition — $15M",
  },
  {
    quote:
      "As a family-owned business, we needed a lender who understood our values and long-term perspective. Northwest Capital delivered a facility that grew with us and supported our government contract expansion. They've been a true partner.",
    author: "Robert Torres",
    role: "President, Southeast Distribution Group",
    deal: "National Distributor ABL Facility — $8M",
  },
];

export default function Testimonials() {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const t = setInterval(
      () => setCurrent((p) => (p + 1) % testimonials.length),
      7000
    );
    return () => clearInterval(t);
  }, []);

  return (
    <>
      {/* Testimonials — emerald radial bg */}
      <section
        className="py-28 lg:py-40"
        style={{
          background:
            "radial-gradient(ellipse at 50% 50%, #1B4332 0%, #0F2D1F 60%, #081A10 100%)",
        }}
      >
        <div className="container mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-24 items-center">
            {/* Left — heading + dot nav */}
            <div className="lg:col-span-5">
              <div className="flex items-center gap-4 mb-8">
                <div className="w-12 h-[2px] bg-[#C9A227]" />
                <span className="text-[#C9A227] text-xs font-semibold tracking-[0.25em] uppercase">
                  Client Success Stories
                </span>
              </div>
              <h2
                className="font-heading font-bold text-white leading-[1.1] mb-6"
                style={{ fontSize: "clamp(2.25rem, 4.5vw, 3.75rem)" }}
              >
                What Our Clients Say
              </h2>
              <p className="text-white text-base lg:text-lg leading-relaxed max-w-sm mb-10">
                Our relationships speak for themselves. Here&apos;s what our clients have to say about working with Northwest Capital.
              </p>

              {/* Dot navigation */}
              <div className="flex items-center gap-3">
                {testimonials.map((_, i) => (
                  <button
                    key={i}
                    onClick={() => setCurrent(i)}
                    aria-label={`Testimonial ${i + 1}`}
                    className={`transition-all duration-500 ${
                      i === current
                        ? "w-10 h-[3px] bg-[#C9A227]"
                        : "w-[3px] h-[3px] bg-white/20 hover:bg-white/40"
                    }`}
                  />
                ))}
              </div>
            </div>

            {/* Right — rotating quote */}
            <div className="lg:col-span-7 relative min-h-[360px] flex items-center">
              <AnimatePresence mode="wait">
                <motion.div
                  key={current}
                  initial={{ opacity: 0, y: 32 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -32 }}
                  transition={{ duration: 0.7, ease: [0.25, 0.1, 0.25, 1] }}
                  className="w-full"
                >
                  {/* Large gold quote icon */}
                  <div className="mb-8">
                    <Quote size={64} className="text-[#C9A227]" strokeWidth={1} />
                  </div>

                  {/* Quote text — MUCH larger */}
                  <p className="text-2xl md:text-3xl font-heading italic leading-relaxed text-white font-light mb-10">
                    &ldquo;{testimonials[current].quote}&rdquo;
                  </p>

                  {/* Author */}
                  <div className="flex items-center gap-4">
                    <div className="w-14 h-14 rounded-full bg-[#C9A227] flex items-center justify-center flex-shrink-0">
                      <span className="text-[#081A10] font-heading font-bold text-sm">
                        {testimonials[current].author
                          .split(" ")
                          .map((n) => n[0])
                          .join("")}
                      </span>
                    </div>
                    <div>
                      <p className="text-[#C9A227] font-heading font-semibold text-base leading-snug">
                        {testimonials[current].author}
                      </p>
                      <p className="text-white text-sm mt-0.5">
                        {testimonials[current].role}
                      </p>
                      <p className="text-white text-xs uppercase tracking-[0.25em] mt-1">
                        {testimonials[current].deal}
                      </p>
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Banner — parallax bg + forest green overlay + noise */}
      <section className="relative py-28 lg:py-40 overflow-hidden">
        {/* Parallax background image */}
        <div
          className="absolute inset-0 bg-cover bg-center bg-fixed"
          style={{
            backgroundImage:
              "url('/ceo-about-us.jpeg')",
          }}
        />

        {/* Forest green overlay */}
        <div
          className="absolute inset-0"
          style={{ background: "rgba(15, 45, 31, 0.92)" }}
        />

        {/* Noise texture overlay */}
        <div
          className="absolute inset-0 opacity-[0.04]"
          style={{
            backgroundImage:
              "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)' opacity='1'/%3E%3C/svg%3E\")",
          }}
        />

        <div className="relative z-10 container mx-auto">
          <div className="max-w-2xl">
            <div className="flex items-center gap-4 mb-7">
              <div className="w-12 h-[2px] bg-[#C9A227]" />
              <span className="text-[#C9A227] text-xs font-semibold tracking-[0.25em] uppercase">
                Start Your Journey
              </span>
            </div>
            <h2
              className="font-heading font-bold text-white leading-[1.1] mb-6"
              style={{ fontSize: "clamp(2.25rem, 4.5vw, 3.75rem)" }}
            >
              Let&apos;s Build Something<br />
              Extraordinary Together
            </h2>
            <p className="text-lg text-white leading-relaxed max-w-xl mb-10">
              Tell us about your financial objectives and let&apos;s explore how Northwest Capital can help you achieve them. Schedule a confidential consultation today.
            </p>
            <div className="flex flex-col sm:flex-row gap-5 items-start">
              <Link
                href="/consultation"
                className="group inline-flex items-center gap-3 bg-[#C9A227] text-[#081A10] px-8 py-4 font-heading font-semibold text-sm tracking-wide hover:bg-[#D4B44A] transition-all duration-300 shadow-lg shadow-[#C9A227]/25"
              >
                Schedule a Consultation
                <ArrowRight
                  size={16}
                  className="group-hover:translate-x-1 transition-transform duration-300"
                />
              </Link>
              <Link
                href="/projects"
                className="inline-flex items-center gap-2 text-white hover:text-[#C9A227] text-sm font-medium tracking-wider uppercase border-b border-white/20 hover:border-[#C9A227] pb-1 transition-all duration-300 mt-1"
              >
                View Our Portfolio
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
