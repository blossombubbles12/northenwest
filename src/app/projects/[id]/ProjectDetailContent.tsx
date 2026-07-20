"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowRight, MapPin, Calendar, User, Layers, Tag, Building2 } from "lucide-react";
import { ProjectData } from "@/lib/projects-data";
import PageHero from "@/components/PageHero";
import { PROJECTS } from "@/lib/projects-data";

export default function ProjectDetailContent({ project: p }: { project: ProjectData }) {
  const related = PROJECTS.filter(r => r.slug !== p.slug && r.category === p.category).slice(0, 2);

  return (
    <main className="min-h-screen bg-white">
      <PageHero
        title={p.title}
        subtitle={`${p.category} · ${p.location} · ${p.year}`}
        image={p.coverImage}
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Portfolio", href: "/projects" },
          { label: p.title },
        ]}
      />

      {/* Project meta */}
      <section className="py-24 lg:py-32 bg-[#F8F5F0] border-b border-[#1B4332]/8">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-10">
            <MetaItem icon={User}     label="Client"   value={p.client} />
            <MetaItem icon={MapPin}   label="Location" value={p.location} />
            <MetaItem icon={Calendar} label="Year"     value={p.year} />
            <MetaItem icon={Layers}   label="Scope"    value={p.scope} />
          </div>
        </div>
      </section>

      {/* Summary + tags */}
      <section className="py-28 lg:py-40">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
            <div className="lg:col-span-8">
              <Label text="Transaction Overview" />
              <h2 className="text-[clamp(2.25rem,4.5vw,3.75rem)] font-heading font-bold text-[#1B4332] leading-[1.1] mb-8">
                About This Deal
              </h2>
              <p className="text-base lg:text-lg text-[#1B4332]/60 leading-relaxed">
                {p.summary}
              </p>
            </div>
            <div className="lg:col-span-4">
              <div className="bg-white border border-[#C9A227]/10 hover:border-[#C9A227]/40 p-8 lg:p-10 shadow-lg shadow-[#C9A227]/5 transition-all duration-500 border-l-[3px] border-l-[#C9A227]">
                <Label text="Tags" />
                <div className="flex flex-wrap gap-3 mt-3">
                  {p.tags.map(tag => (
                    <span
                      key={tag}
                      className="inline-flex items-center gap-2 bg-[#C9A227]/10 text-[#C9A227] text-sm font-medium px-4 py-2 tracking-wide"
                    >
                      <Tag size={12} /> {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Challenge / Solution / Result */}
      {(p.challenge || p.solution || p.result) && (
        <section className="py-28 lg:py-40 bg-[#1B4332]">
          <div className="container mx-auto px-6">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
              {[
                { label: "The Challenge", text: p.challenge },
                { label: "Our Solution",  text: p.solution },
                { label: "The Result",    text: p.result },
              ]
                .filter(b => b.text)
                .map((block, i) => (
                  <motion.div
                    key={block.label}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.1 }}
                    className="bg-white/5 border border-white/10 hover:border-[#C9A227]/50 p-10 shadow-lg shadow-black/20 transition-all duration-500 border-l-[3px] border-l-[#C9A227]"
                  >
                    <div className="w-10 h-[2px] bg-[#C9A227] mb-6" />
                    <h3 className="text-base font-heading font-semibold text-[#C9A227] uppercase tracking-widest mb-5">
                      {block.label}
                    </h3>
                    <p className="text-white text-base leading-relaxed">
                      {block.text}
                    </p>
                  </motion.div>
                ))}
            </div>
          </div>
        </section>
      )}

      {/* Gallery */}
      {p.gallery.length > 0 && (
        <section className="py-28 lg:py-40 bg-white">
          <div className="container mx-auto px-6">
            <Label text="Deal Gallery" />
            <h2 className="text-[clamp(2.25rem,4.5vw,3.75rem)] font-heading font-bold text-[#1B4332] leading-[1.1] mb-14">
              Photography
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {p.gallery.map((src, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.08 }}
                  className={`relative overflow-hidden group ${
                    i === 0 ? "md:col-span-2 aspect-[16/7]" : "aspect-[4/3]"
                  }`}
                >
                  <img
                    src={src}
                    alt={`${p.title} — image ${i + 1}`}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-[#1B4332]/0 group-hover:bg-[#1B4332]/10 transition-colors duration-300" />
                </motion.div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Related projects */}
      {related.length > 0 && (
        <section className="py-28 lg:py-40 bg-[#F8F5F0]">
          <div className="container mx-auto px-6">
            <Label text="More Deals" />
            <h2 className="text-[clamp(2.25rem,4.5vw,3.75rem)] font-heading font-bold text-[#1B4332] leading-[1.1] mb-14">
              Related Transactions
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
              {related.map(r => (
                <Link
                  key={r.slug}
                  href={`/projects/${r.slug}`}
                  className="group relative h-80 overflow-hidden block"
                >
                  <img
                    src={r.coverImage}
                    alt={r.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0F2D1F]/80 via-[#1B4332]/30 to-transparent" />
                  {/* Gold bottom border accent */}
                  <div className="absolute bottom-0 left-0 right-0 h-[3px] bg-[#C9A227] scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left" />
                  <div className="absolute bottom-0 left-0 right-0 p-8">
                    <p className="text-[#C9A227] text-sm uppercase tracking-widest mb-2">
                      {r.category}
                    </p>
                    <h3 className="text-white font-heading font-semibold text-xl">{r.title}</h3>
                    <p className="text-white text-sm mt-2">{r.location}</p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* CTA */}
      <section className="py-28 lg:py-40 bg-[#1B4332]">
        <div className="container mx-auto px-6 text-center">
          <h2 className="text-[clamp(2.25rem,4.5vw,3.75rem)] font-heading font-bold text-white leading-[1.1] mb-5">
            Interested in a similar transaction?
          </h2>
          <p className="text-white mb-10 max-w-xl mx-auto text-base leading-relaxed">
            Tell us about your capital needs and we&apos;ll bring the same level of expertise and execution to your deal.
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

function MetaItem({ icon: Icon, label, value }: { icon: any; label: string; value: string }) {
  return (
    <div>
      <div className="flex items-center gap-2 mb-3">
        <Icon size={16} className="text-[#C9A227]" strokeWidth={1.5} />
        <span className="text-sm uppercase tracking-[0.2em] text-[#1B4332]/40 font-medium">
          {label}
        </span>
      </div>
      <p className="text-base lg:text-lg font-heading font-semibold text-[#1B4332]">{value}</p>
    </div>
  );
}

function Label({ text }: { text: string }) {
  return (
    <div className="flex items-center gap-3 mb-4">
      <div className="w-10 h-[2px] bg-[#C9A227]" />
      <span className="text-[#C9A227] text-sm font-medium tracking-[0.2em] uppercase">
        {text}
      </span>
    </div>
  );
}
