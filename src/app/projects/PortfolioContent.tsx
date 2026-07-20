"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import { ArrowUpRight, MapPin } from "lucide-react";
import { PROJECTS, CATEGORIES } from "@/lib/projects-data";
import PageHero from "@/components/PageHero";

export default function PortfolioContent() {
  const [active, setActive] = useState<string>("All");

  const filtered =
    active === "All"
      ? PROJECTS
      : PROJECTS.filter(p => p.category === active);

  return (
    <main className="min-h-screen bg-white pb-28 lg:pb-40">
      <PageHero
        title="Deal Portfolio"
        subtitle="A selection of representative transactions demonstrating our capabilities across private lending, commercial real estate, business capital, and asset-based lending."
        page="projects"
      />

      <div className="container mx-auto px-6 pt-20 lg:pt-28">
        {/* Filters */}
        <div className="flex flex-wrap items-center gap-4 mb-16">
          {["All", ...CATEGORIES].map(cat => (
            <button
              key={cat}
              onClick={() => setActive(cat)}
              className={`px-6 py-3 text-sm uppercase tracking-widest font-medium transition-all duration-300 border ${
                active === cat
                  ? "bg-[#C9A227] border-[#C9A227] text-[#1B4332] shadow-md shadow-[#C9A227]/20"
                  : "border-[#1B4332]/15 text-[#1B4332]/50 hover:border-[#C9A227]/50 hover:text-[#C9A227]"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Grid */}
        <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <AnimatePresence mode="popLayout">
            {filtered.map((project, index) => {
              const isTall = index % 3 === 0;
              return (
                <motion.div
                  key={project.slug}
                  layout
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.4, delay: index * 0.04 }}
                  className={`group relative overflow-hidden bg-[#1B4332]/5 ${
                    isTall
                      ? "md:row-span-2 h-[560px] md:h-full min-h-[560px]"
                      : "h-[420px]"
                  }`}
                >
                  <Link
                    href={`/projects/${project.slug}`}
                    className="absolute inset-0 z-10"
                  />
                  <div
                    className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-105"
                    style={{ backgroundImage: `url(${project.coverImage})` }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0F2D1F]/85 via-[#1B4332]/30 to-transparent" />
                  <div className="absolute inset-0 bg-[#1B4332]/0 group-hover:bg-[#1B4332]/20 transition-colors duration-400" />

                  {/* Gold border accent */}
                  <div className="absolute bottom-0 left-0 right-0 h-[3px] bg-[#C9A227] scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left z-20" />

                  <div className="absolute bottom-0 left-0 right-0 p-8 translate-y-2 group-hover:translate-y-0 transition-transform duration-300">
                    <div className="flex items-center gap-3 mb-2">
                      <span className="text-[#C9A227] text-sm font-bold uppercase tracking-[0.25em] block">
                        {project.category}
                      </span>
                      <span className="text-white">·</span>
                      <span className="text-white text-sm font-medium">
                        {project.scope.split(" ")[0]}
                      </span>
                    </div>
                    <h3 className="text-white font-heading font-bold text-xl lg:text-2xl leading-snug mb-2">
                      {project.title}
                    </h3>
                    <div className="flex items-center gap-2 text-white text-sm opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                      <MapPin size={12} /> {project.location} · {project.year}
                    </div>
                  </div>

                  <div className="absolute top-6 right-6 w-11 h-11 bg-[#C9A227] flex items-center justify-center opacity-0 group-hover:opacity-100 translate-y-2 group-hover:translate-y-0 transition-all duration-300 z-20 shadow-lg shadow-[#C9A227]/20">
                    <ArrowUpRight size={18} className="text-[#1B4332]" />
                  </div>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </motion.div>

        {filtered.length === 0 && (
          <div className="text-center py-32 lg:py-40">
            <p className="text-[#1B4332]/40 font-heading text-2xl mb-5">
              No deals in this category yet.
            </p>
            <button
              onClick={() => setActive("All")}
              className="text-[#C9A227] text-sm uppercase tracking-widest font-medium hover:underline"
            >
              View All
            </button>
          </div>
        )}
      </div>
    </main>
  );
}
