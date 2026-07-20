"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowRight, Download, FileText, BookOpen, TrendingUp, BarChart3, LineChart, Globe, Building2, Activity } from "lucide-react";
import Link from "next/link";
import PageHero from "@/components/PageHero";

const categories = ["All", "Market Reports", "Investment Guides", "Economic Outlook", "Industry Analysis", "White Papers"];

const resources = [
  { id: "global-market-outlook-2026", title: "Global Market Outlook 2026: Navigating the New Cycle", category: "Market Reports", type: "Report", pages: "48 pages", icon: BarChart3, description: "Comprehensive analysis of global economic trends, interest rate forecasts, and investment opportunities across asset classes." },
  { id: "private-credit-handbook", title: "The Private Credit Handbook: A Comprehensive Guide", category: "Investment Guides", type: "Guide", pages: "64 pages", icon: BookOpen, description: "An in-depth exploration of the private credit market, including strategies, risk management, and portfolio construction." },
  { id: "real-estate-outlook", title: "Commercial Real Estate Outlook: Opportunities in Dislocation", category: "Market Reports", type: "Report", pages: "36 pages", icon: Building2, description: "Analysis of CRE market dislocations and the resulting opportunities for private capital deployment across property types." },
  { id: "family-office-strategies", title: "Family Office Investment Strategies for Multi-Generational Wealth", category: "White Papers", type: "Whitepaper", pages: "52 pages", icon: FileText, description: "Best practices for family offices including asset allocation, governance, succession planning, and impact investing." },
  { id: "economic-outlook-q3-2026", title: "Economic Outlook Q3 2026: Growth, Inflation, and Policy", category: "Economic Outlook", type: "Brief", pages: "24 pages", icon: TrendingUp, description: "Quarterly economic forecast covering GDP growth, inflation trajectories, central bank policy, and market implications." },
  { id: "healthcare-investing", title: "Healthcare Investing: Capital Opportunities in a Transforming Sector", category: "Industry Analysis", type: "Report", pages: "42 pages", icon: Activity, description: "Analysis of investment opportunities across healthcare services, technology, and life sciences." },
  { id: "sustainable-investing", title: "Sustainable Investing: Integrating ESG into Private Capital Strategies", category: "White Papers", type: "Whitepaper", pages: "38 pages", icon: Globe, description: "A framework for incorporating environmental, social, and governance factors into private capital investment decisions." },
  { id: "mid-market-manda", title: "Mid-Market M&A: Trends, Challenges, and Financing Strategies", category: "Industry Analysis", type: "Report", pages: "32 pages", icon: LineChart, description: "Current trends in mid-market M&A, financing structures, and strategies for successful transactions." },
];

export default function ResourcesContent() {
  const [activeCategory, setActiveCategory] = useState("All");

  const filtered = activeCategory === "All" ? resources : resources.filter(r => r.category === activeCategory);

  return (
    <main className="min-h-screen bg-white pb-28 lg:pb-40">
      <PageHero
        title="Resource Center"
        subtitle="Thought leadership, market research, and investment insights from the Northwest Capital team."
        page="default"
        image="/sliders/c-dustin-91AQt9p4Mo8.jpg"
      />

      <div className="container mx-auto px-6 max-w-7xl pt-20 lg:pt-28">
        {/* Category Filters */}
        <div className="flex flex-wrap gap-4 mb-16">
          {categories.map(cat => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-7 py-3 border text-sm uppercase tracking-widest font-semibold transition-all duration-300 ${
                activeCategory === cat
                  ? "bg-[#C9A227] border-[#C9A227] text-[#1B4332] shadow-lg shadow-[#C9A227]/15"
                  : "border-[#1B4332]/15 text-[#1B4332]/45 hover:border-[#C9A227]/50 hover:text-[#C9A227] hover:bg-[#F8F5F0]"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Resource Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
          {filtered.map((resource, index) => {
            const Icon = resource.icon;
            return (
              <motion.div
                key={resource.id}
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.08 }}
                className="group bg-[#F8F5F0] border border-[#C9A227]/10 hover:border-[#C9A227]/30 hover:shadow-xl transition-all duration-500 p-8 lg:p-10 flex flex-col"
              >
                <div className="flex items-start justify-between mb-6">
                  <div className="w-14 h-14 bg-[#C9A227]/8 flex items-center justify-center group-hover:bg-[#C9A227]/15 transition-colors">
                    <Icon size={24} className="text-[#C9A227]" strokeWidth={1.5} />
                  </div>
                  <span className="text-sm uppercase tracking-wider bg-[#1B4332]/5 text-[#1B4332]/45 px-3 py-1 font-medium">
                    {resource.type}
                  </span>
                </div>
                <h3 className="text-lg font-heading font-semibold text-[#1B4332] mb-3 leading-snug group-hover:text-[#C9A227] transition-colors">
                  {resource.title}
                </h3>
                <p className="text-sm text-[#1B4332]/60 leading-relaxed flex-1 mb-6">{resource.description}</p>
                <div className="flex items-center justify-between mt-auto pt-5 border-t border-[#1B4332]/8">
                  <span className="text-sm uppercase tracking-wider text-[#1B4332]/35 font-medium">{resource.pages}</span>
                  <Link
                    href="#"
                    className="inline-flex items-center gap-2 text-[#C9A227] text-sm font-semibold hover:gap-3 transition-all"
                  >
                    <Download size={14} /> Download
                  </Link>
                </div>
              </motion.div>
            );
          })}
        </div>

        {filtered.length === 0 && (
          <div className="text-center py-28 lg:py-40">
            <p className="text-[#1B4332]/35 font-heading text-lg">No resources in this category yet. Check back soon.</p>
          </div>
        )}
      </div>

      {/* CTA */}
      <section className="py-28 lg:py-40 mt-16 bg-[#1B4332]">
        <div className="container mx-auto px-6 max-w-7xl text-center">
          <h2 className="text-[clamp(2.25rem,4.5vw,3.75rem)] font-heading font-bold text-white mb-6 leading-[1.1]">Stay Informed</h2>
          <p className="text-base lg:text-lg text-white mb-10 max-w-xl mx-auto leading-relaxed">
            Subscribe to receive our latest research, market insights, and investment perspectives delivered to your inbox.
          </p>
          <div className="max-w-lg mx-auto flex gap-4">
            <input
              type="email"
              placeholder="your@email.com"
              className="flex-1 py-5 px-6 bg-white/[0.06] border border-white/15 text-white placeholder:text-white/25 text-base focus:outline-none focus:border-[#C9A227] focus:bg-white/[0.08] transition-all"
            />
            <button className="bg-[#C9A227] text-[#1B4332] px-9 py-5 text-sm font-bold uppercase tracking-wider hover:bg-white transition-all shadow-lg shadow-[#C9A227]/15 whitespace-nowrap">Subscribe</button>
          </div>
        </div>
      </section>
    </main>
  );
}
