"use client";

import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import { CheckCircle2, ArrowRight, ChevronDown, Landmark, Building2, TrendingUp, ShieldCheck, Scale, Handshake, LucideIcon } from "lucide-react";
import { useState } from "react";
import { ServiceData } from "@/lib/services-data";
import PageHero from "@/components/PageHero";
import { JsonLd, serviceSchema, buildBreadcrumbs, breadcrumbSchema } from "@/lib/seo";

const ICON_MAP: Record<string, LucideIcon> = {
  "private-lending": Landmark,
  "commercial-real-estate-financing": Building2,
  "business-capital-growth": TrendingUp,
  "wealth-management": ShieldCheck,
  "investment-advisory": TrendingUp,
  "asset-based-lending": Scale,
};

type SerialService = Omit<ServiceData, "icon">;

export default function ServiceDetailContent({
  service: s,
  related,
  slug,
}: {
  service: SerialService;
  related: SerialService[];
  slug: string;
}) {
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  return (
    <main className="min-h-screen bg-white">
      <JsonLd data={serviceSchema(s.title, s.tagline, slug)} />
      <JsonLd data={breadcrumbSchema(buildBreadcrumbs(
        { name: "Solutions", path: "/services" },
        { name: s.title, path: `/services/${slug}` }
      ))} />
      <PageHero
        title={s.title}
        subtitle={s.tagline}
        image={s.image}
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Solutions", href: "/services" },
          { label: s.title },
        ]}
      />

      {/* Overview */}
      <section className="py-28 lg:py-40">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
            <div className="lg:col-span-7">
              <Label text="Overview" />
              <h2 className="text-[clamp(2.25rem,4.5vw,3.75rem)] font-heading font-bold text-[#1B4332] mb-8 leading-[1.1]">
                What We Deliver
              </h2>
              <p className="text-base lg:text-lg text-[#1B4332]/60 leading-relaxed mb-12">
                {s.overview}
              </p>
              <Link
                href="/consultation"
                className="inline-flex items-center gap-3 bg-[#C9A227] text-[#1B4332] px-10 py-4 font-heading font-semibold text-base tracking-wide hover:bg-[#1B4332] hover:text-white transition-all duration-300 rounded-sm shadow-lg shadow-[#C9A227]/20"
              >
                Request a Consultation <ArrowRight size={16} />
              </Link>
            </div>

            {/* Features */}
            <div className="lg:col-span-5">
              <div className="bg-white border border-[#C9A227]/10 hover:border-[#C9A227]/40 p-8 lg:p-10 shadow-lg shadow-[#C9A227]/5 transition-all duration-500 border-l-[3px] border-l-[#C9A227]">
                <Label text="Key Features" />
                <h3 className="text-xl font-heading font-bold text-[#1B4332] mb-8">
                  What&apos;s Included
                </h3>
                <ul className="space-y-4">
                  {s.features.map(f => (
                    <li key={f} className="flex items-start gap-3 text-base text-[#1B4332]/65">
                      <CheckCircle2 size={16} className="text-[#C9A227] shrink-0 mt-0.5" />
                      {f}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section className="py-28 lg:py-40 bg-[#1B4332]">
        <div className="container mx-auto px-6">
          <Label text="Benefits" light />
          <h2 className="text-[clamp(2.25rem,4.5vw,3.75rem)] font-heading font-bold text-white leading-[1.1] mb-16">
            Why Choose Us for {s.title}
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {s.benefits.map((b, i) => (
              <motion.div
                key={b.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
                className="bg-white/5 border border-white/10 hover:border-[#C9A227]/50 p-8 lg:p-10 shadow-lg shadow-black/20 transition-all duration-500 border-l-[3px] border-l-[#C9A227]"
              >
                <div className="w-10 h-[2px] bg-[#C9A227] mb-6" />
                <h3 className="text-base font-heading font-semibold text-white mb-3">
                  {b.title}
                </h3>
                <p className="text-white text-sm leading-relaxed">{b.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="py-28 lg:py-40 bg-[#F8F5F0]">
        <div className="container mx-auto px-6">
          <Label text="Our Process" />
          <h2 className="text-[clamp(2.25rem,4.5vw,3.75rem)] font-heading font-bold text-[#1B4332] leading-[1.1] mb-18">
            How We Deliver
          </h2>
          <div className="relative grid grid-cols-1 md:grid-cols-5 gap-10">
            <div className="hidden md:block absolute top-8 left-[10%] right-[10%] h-[1px] bg-[#C9A227]/20" />
            {s.process.map((p, i) => (
              <motion.div
                key={p.step}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="relative z-10 flex flex-col items-center text-center group"
              >
                <div className="w-16 h-16 bg-white border border-[#C9A227]/20 flex items-center justify-center mb-6 text-[#C9A227] font-heading font-bold text-base group-hover:bg-[#C9A227] group-hover:text-white group-hover:border-[#C9A227] transition-all duration-300">
                  {p.step}
                </div>
                <h4 className="text-base font-heading font-semibold text-[#1B4332] mb-3">
                  {p.title}
                </h4>
                <p className="text-[#1B4332]/50 text-sm leading-relaxed">{p.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Gallery */}
      <section className="py-28 lg:py-40 bg-white">
        <div className="container mx-auto px-6">
          <Label text="Related Imagery" />
          <h2 className="text-[clamp(2.25rem,4.5vw,3.75rem)] font-heading font-bold text-[#1B4332] leading-[1.1] mb-14">
            Our Work
          </h2>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-5">
            {s.gallery.map((src, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.07 }}
                className="relative aspect-[4/3] overflow-hidden group"
              >
                <img
                  src={src}
                  alt={`${s.title} — image ${i + 1}`}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-[#1B4332]/0 group-hover:bg-[#1B4332]/20 transition-colors duration-300" />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-28 lg:py-40 bg-[#F8F5F0]">
        <div className="container mx-auto px-6 max-w-3xl">
          <Label text="FAQ" />
          <h2 className="text-[clamp(2.25rem,4.5vw,3.75rem)] font-heading font-bold text-[#1B4332] leading-[1.1] mb-14">
            Common Questions
          </h2>
          <div className="divide-y divide-[#1B4332]/8">
            {s.faqs.map((faq, i) => (
              <div key={i}>
                <button
                  onClick={() => setOpenFaq(openFaq === i ? null : i)}
                  aria-expanded={openFaq === i}
                  className="w-full flex items-center justify-between py-6 text-left group"
                >
                  <span className="font-heading font-medium text-[#1B4332] text-base pr-10 group-hover:text-[#C9A227] transition-colors">
                    {faq.q}
                  </span>
                  <ChevronDown
                    size={18}
                    className={`text-[#C9A227] shrink-0 transition-transform duration-300 ${
                      openFaq === i ? "rotate-180" : ""
                    }`}
                  />
                </button>
                <AnimatePresence initial={false}>
                  {openFaq === i && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.28 }}
                      className="overflow-hidden"
                    >
                      <p className="pb-6 text-base text-[#1B4332]/60 leading-relaxed">
                        {faq.a}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Related services */}
      {related.length > 0 && (
        <section className="py-28 lg:py-40 bg-white">
          <div className="container mx-auto px-6">
            <Label text="Explore More" />
            <h2 className="text-[clamp(2.25rem,4.5vw,3.75rem)] font-heading font-bold text-[#1B4332] leading-[1.1] mb-14">
              Related Solutions
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
              {related.map(r => {
                const RelIcon = ICON_MAP[r.slug];
                return (
                  <Link
                    key={r.slug}
                    href={`/services/${r.slug}`}
                    className="group flex items-center gap-6 bg-white border border-[#C9A227]/10 hover:border-[#C9A227]/40 p-8 shadow-lg shadow-[#C9A227]/5 transition-all duration-500 border-l-[3px] border-l-[#C9A227]"
                  >
                    <div className="w-14 h-14 bg-[#C9A227]/8 border border-[#C9A227]/10 flex items-center justify-center shrink-0 group-hover:bg-[#C9A227]/20 transition-colors">
                      {RelIcon && <RelIcon size={22} className="text-[#C9A227]" strokeWidth={1.5} />}
                    </div>
                    <div className="flex-1 min-w-0">
                      <h3 className="text-base font-heading font-semibold text-[#1B4332] group-hover:text-[#C9A227] transition-colors">
                        {r.title}
                      </h3>
                      <p className="text-[#1B4332]/50 text-sm mt-1.5 truncate">{r.tagline}</p>
                    </div>
                    <ArrowRight
                      size={18}
                      className="text-[#C9A227]/40 group-hover:text-[#C9A227] group-hover:translate-x-1 transition-all shrink-0"
                    />
                  </Link>
                );
              })}
            </div>
          </div>
        </section>
      )}

      {/* CTA Banner */}
      <section className="py-28 lg:py-40 bg-[#1B4332]">
        <div className="container mx-auto px-6 text-center">
          <h2 className="text-[clamp(2.25rem,4.5vw,3.75rem)] font-heading font-bold text-white leading-[1.1] mb-5">
            Ready to get started?
          </h2>
          <p className="text-white mb-10 max-w-xl mx-auto text-base leading-relaxed">
            Schedule a confidential consultation and let&apos;s discuss your {s.title.toLowerCase()} needs.
          </p>
          <Link
            href="/consultation"
            className="inline-flex items-center gap-3 bg-[#C9A227] text-[#1B4332] px-12 py-5 font-heading font-semibold text-base tracking-wide hover:bg-white transition-all duration-300 rounded-sm shadow-lg shadow-[#C9A227]/20"
          >
            Request a Consultation <ArrowRight size={16} />
          </Link>
        </div>
      </section>
    </main>
  );
}

function Label({ text, light }: { text: string; light?: boolean }) {
  return (
    <div className="flex items-center gap-3 mb-4">
      <div className="w-10 h-[2px] bg-[#C9A227]" />
      <span
        className={`text-[#C9A227] text-sm font-medium tracking-[0.2em] uppercase ${
          light ? "opacity-80" : ""
        }`}
      >
        {text}
      </span>
    </div>
  );
}
