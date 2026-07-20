"use client";

import { motion, useScroll, useTransform, AnimatePresence } from "framer-motion";
import { ArrowRight, ChevronLeft, ChevronRight, ShieldCheck } from "lucide-react";
import Link from "next/link";
import { useRef, useState, useEffect } from "react";

interface SlideData {
  src: string;
  alt: string;
  headline: string;
  subheadline: string;
  primaryCta: string;
  primaryHref: string;
  secondaryCta: string;
  secondaryHref: string;
}

const SLIDES: SlideData[] = [
  {
    src: "/sliders/c-dustin-91AQt9p4Mo8.jpg",
    alt: "Modern city skyline — Premium financial atmosphere and growth",
    headline: "Flexible Funding For Growth & Opportunity",
    subheadline: "Customized lending solutions designed to help businesses and individuals achieve their financial goals with confidence.",
    primaryCta: "Apply Now",
    primaryHref: "/apply",
    secondaryCta: "Speak With An Advisor",
    secondaryHref: "/consultation",
  },
  {
    src: "/sliders/memento-media-2pPw5Glro5I.jpg",
    alt: "Corporate offices and commercial real estate — Business growth visuals",
    headline: "Business Capital When You Need It Most",
    subheadline: "Access competitive financing solutions that support expansion, operations, equipment purchases, and long-term growth.",
    primaryCta: "Explore Loan Products",
    primaryHref: "/services",
    secondaryCta: "Get Pre-Qualified",
    secondaryHref: "/apply",
  },
  {
    src: "/sliders/vitaly-gariev-g-kAqqIRM78-unsplash.jpg",
    alt: "Premium client meetings and financial advisors — Trust and partnership",
    headline: "Trusted Financial Solutions Backed By Experience",
    subheadline: "Northwest Capital provides reliable funding solutions with transparency, speed, and personalized service.",
    primaryCta: "Start Your Application",
    primaryHref: "/apply",
    secondaryCta: "Contact Us",
    secondaryHref: "/consultation",
  },
];

export default function Hero() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "35%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  const [current, setCurrent] = useState(0);

  useEffect(() => {
    if (SLIDES.length <= 1) return;
    const t = setInterval(() => setCurrent(p => (p + 1) % SLIDES.length), 7000);
    return () => clearInterval(t);
  }, []);

  const prev = () => setCurrent(p => (p - 1 + SLIDES.length) % SLIDES.length);
  const next = () => setCurrent(p => (p + 1) % SLIDES.length);

  const slide = SLIDES[current];

  return (
    <section ref={ref} className="relative min-h-screen w-full overflow-hidden flex items-center justify-center">
      {/* Parallax background slider */}
      <motion.div style={{ y }} className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-hero-overlay z-10" />
        <div className="absolute inset-0 bg-noise z-20 opacity-30" />
        <AnimatePresence mode="sync">
          <motion.div
            key={current}
            initial={{ opacity: 0, scale: 1.08 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 1.05 }}
            transition={{ duration: 1.2, ease: [0.45, 0, 0.25, 1] }}
            className="absolute inset-0 bg-cover bg-center"
            style={{ backgroundImage: `url(${slide.src})` }}
            role="img"
            aria-label={slide?.alt || "Northwest Capital"}
          />
        </AnimatePresence>
      </motion.div>

      {/* Left-to-right dark overlay for text readability */}
      <div className="absolute inset-0 bg-hero-side z-10" />

      {/* Content */}
      <motion.div style={{ opacity }} className="relative z-30 w-full py-20 md:py-0">
        <div className="container mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: [0.25, 0.1, 0.25, 1] }}
            className="relative max-w-3xl"
          >
            {/* Decorative gold vertical line on the left edge */}
            <div className="absolute -left-4 md:-left-6 top-0 w-[1px] h-32 bg-gradient-to-b from-[#C9A227]/60 to-transparent" />

            {/* Eyebrow */}
            <div className="flex items-center gap-4 mb-8">
              <div className="eyebrow-line" />
              <span className="text-[#C9A227] text-sm font-semibold tracking-[0.3em] uppercase">
                Private Capital &amp; Financial Services
              </span>
            </div>

            {/* Main Headline */}
            <h1
              className="font-heading font-extrabold text-white mb-6"
              style={{
                fontSize: "clamp(2.5rem, 6vw, 4.8rem)",
                lineHeight: 1.05,
              }}
            >
              {slide.headline}
            </h1>

            {/* Subheadline / Body */}
            <p className="text-white/90 text-lg md:text-xl max-w-[580px] leading-relaxed mb-12">
              {slide.subheadline}
            </p>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row items-start gap-6">
              <Link
                href={slide.primaryHref}
                className="btn-gold inline-flex items-center gap-3 shadow-gold-lg group"
              >
                {slide.primaryCta}
                <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform duration-300" />
              </Link>
              <Link
                href={slide.secondaryHref}
                className="inline-flex items-center gap-2 text-white hover:text-[#C9A227] text-sm font-medium tracking-wider uppercase border-b border-white/20 hover:border-[#C9A227] pb-1 transition-all duration-300 mt-1"
              >
                {slide.secondaryCta}
              </Link>
            </div>
          </motion.div>
        </div>
      </motion.div>

      {/* Slider controls */}
      {SLIDES.length > 1 && (
        <>
          <button
            onClick={prev}
            aria-label="Previous slide"
            className="absolute left-6 top-1/2 -translate-y-1/2 z-30 w-12 h-12 bg-[#1B4332]/30 hover:bg-[#C9A227] flex items-center justify-center transition-all duration-300 backdrop-blur-sm"
          >
            <ChevronLeft size={20} className="text-white" />
          </button>
          <button
            onClick={next}
            aria-label="Next slide"
            className="absolute right-6 top-1/2 -translate-y-1/2 z-30 w-12 h-12 bg-[#1B4332]/30 hover:bg-[#C9A227] flex items-center justify-center transition-all duration-300 backdrop-blur-sm"
          >
            <ChevronRight size={20} className="text-white" />
          </button>

          {/* Slider dots */}
          <div className="absolute bottom-20 left-1/2 -translate-x-1/2 z-30 flex gap-3">
            {SLIDES.map((_, i) => (
              <button
                key={i}
                onClick={() => setCurrent(i)}
                aria-label={`Slide ${i + 1}`}
                className={`transition-all duration-500 rounded-full ${
                  i === current
                    ? "w-10 h-2 bg-[#C9A227] shadow-lg shadow-[#C9A227]/40"
                    : "w-2.5 h-2.5 bg-white/30 hover:bg-white/60"
                }`}
              />
            ))}
          </div>
        </>
      )}

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2.5, duration: 1 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-3 z-30"
      >
        <span className="text-[9px] tracking-[0.4em] text-white/25 uppercase">Scroll</span>
        <div className="w-[1px] h-10 bg-gradient-to-b from-[#C9A227]/50 to-transparent" />
      </motion.div>

      {/* Trust indicator */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.5, duration: 0.8 }}
        className="absolute bottom-20 right-8 md:right-16 z-30 hidden md:block"
      >
        <div className="flex items-center gap-2 px-3 py-2 bg-[#081A10]/40 backdrop-blur-sm border border-white/5">
          <ShieldCheck size={12} className="text-[#C9A227]" />
          <span className="text-white text-[10px] uppercase tracking-widest font-medium">Fiduciary Standard</span>
        </div>
      </motion.div>
    </section>
  );
}
