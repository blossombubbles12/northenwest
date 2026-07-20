"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowRight, Clock } from "lucide-react";
import PageHero from "@/components/PageHero";
import { JsonLd, articleSchema } from "@/lib/seo";

const categories = [
  "All",
  "Market Insights",
  "Private Lending",
  "Wealth Management",
  "Investment Strategy",
  "Economic Outlook",
  "Industry Focus",
];

const placeholderPosts = [
  {
    id: "1",
    title: "Navigating the Current Interest Rate Environment: Opportunities for Private Borrowers",
    category: "Private Lending",
    excerpt:
      "In a shifting rate landscape, private capital offers flexibility and speed that traditional lenders cannot match. We examine the current market dynamics and what they mean for borrowers.",
    image:
      "/mufid-majnun-ji0wcfoW7Zc-unsplash.jpg",
    readTime: "5 min read",
  },
  {
    id: "2",
    title: "Wealth Preservation Strategies for Multi-Generational Families",
    category: "Wealth Management",
    excerpt:
      "Preserving family wealth across generations requires more than sound investments. We explore estate planning, governance structures, and the importance of financial literacy for heirs.",
    image:
      "/gallery/linkedin-sales-solutions-sWxKwsgY57c.jpg",
    readTime: "6 min read",
  },
  {
    id: "3",
    title: "The Case for Asset-Based Lending in Today's Credit Market",
    category: "Market Insights",
    excerpt:
      "As traditional banks tighten lending standards, asset-based facilities are becoming an increasingly attractive option for growing businesses. Our analysis of the ABL opportunity set.",
    image:
      "/gallery/mapbox-LJtfV2Dkp4U-unsplash.jpg",
    readTime: "4 min read",
  },
];

export default function BlogContent() {
  const [activeCategory, setActiveCategory] = useState("All");

  const filtered =
    activeCategory === "All"
      ? placeholderPosts
      : placeholderPosts.filter(p => p.category === activeCategory);

  return (
    <main className="min-h-screen bg-white text-text pb-24">
      {placeholderPosts.map((post, i) => (
        <JsonLd
          key={post.id}
          data={articleSchema(
            post.title,
            post.excerpt,
            new Date().toISOString(),
            post.image,
            `/blog/${post.id}`
          )}
        />
      ))}
      <PageHero
        title="Insights & Perspectives"
        subtitle="Market analysis, financial perspectives, and industry knowledge from the Northwest Capital team."
        page="blog"
      />
      <div className="container mx-auto px-6 pt-28">
        {/* Category Filters */}
        <div className="flex flex-wrap gap-4 mb-20">
          {categories.map(cat => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-7 py-3 rounded-full border text-sm uppercase tracking-[0.15em] font-semibold transition-all duration-300 ${
                activeCategory === cat
                  ? "bg-[#C9A227] border-[#C9A227] text-[#1B4332] shadow-lg shadow-[#C9A227]/20"
                  : "border-[#C9A227]/20 text-[#1B4332]/50 hover:border-[#C9A227]/50 hover:text-[#C9A227]"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Posts Grid */}
        {filtered.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
            {filtered.map((post, index) => (
              <motion.article
                key={post.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className="group bg-[#F8F5F0] rounded-sm overflow-hidden border border-[#C9A227]/10 hover:border-[#C9A227]/30 hover:shadow-premium transition-all duration-500"
              >
                <div className="relative h-60 overflow-hidden">
                  <img
                    src={post.image}
                    alt={post.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <span className="absolute top-5 left-5 bg-[#C9A227] text-[#1B4332] text-sm font-bold uppercase tracking-[0.15em] px-4 py-2 rounded-sm">
                    {post.category}
                  </span>
                </div>
                <div className="p-8 lg:p-10">
                  <div className="flex items-center gap-2 text-[#1B4332]/40 text-sm mb-4">
                    <Clock size={14} />
                    <span className="tracking-[0.1em] uppercase font-medium">{post.readTime}</span>
                  </div>
                  <h2 className="text-xl font-heading font-bold text-[#1B4332] mb-4 leading-snug group-hover:text-[#C9A227] transition-colors duration-300">
                    {post.title}
                  </h2>
                  <p className="text-base text-[#1B4332]/60 leading-relaxed mb-8 line-clamp-3">
                    {post.excerpt}
                  </p>
                  <Link
                    href="#"
                    className="inline-flex items-center gap-2 text-[#C9A227] text-sm font-bold uppercase tracking-[0.15em] hover:gap-3 transition-all duration-300"
                  >
                    Read More <ArrowRight size={16} />
                  </Link>
                </div>
              </motion.article>
            ))}
          </div>
        ) : (
          <div className="text-center py-28 lg:py-40">
            <p className="text-[clamp(2.25rem,4.5vw,3.75rem)] font-heading font-bold text-[#1B4332] leading-[1.1] mb-6">
              Coming Soon
            </p>
            <p className="text-base lg:text-lg text-[#1B4332]/60 leading-relaxed">
              Capital for Visionaries. Trust for a Lifetime.
            </p>
          </div>
        )}
      </div>
    </main>
  );
}
