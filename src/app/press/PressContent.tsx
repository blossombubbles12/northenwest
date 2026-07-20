"use client";

import { motion } from "framer-motion";
import { ArrowRight, Calendar, Newspaper, Download, ExternalLink } from "lucide-react";
import Link from "next/link";
import PageHero from "@/components/PageHero";

const pressReleases = [
  { date: "June 15, 2026", title: "Northwest Capital Closes $42M Construction Financing for Santa Barbara Luxury Resort", category: "Transaction Announcement", excerpt: "Northwest Capital announced today the closing of a $42 million construction and development loan for a 98-key luxury boutique resort on the California coast." },
  { date: "May 2, 2026", title: "Northwest Capital Opens New Office in Riyadh, Expanding Middle East Presence", category: "Corporate News", excerpt: "Northwest Capital today announced the opening of a new office in Riyadh, Saudi Arabia, marking the firm's fourth location in the Middle East region." },
  { date: "April 8, 2026", title: "Northwest Capital Named 'Private Capital Firm of the Year' at Global Finance Awards", category: "Awards & Recognition", excerpt: "Northwest Capital has been named Private Capital Firm of the Year at the 2026 Global Finance Awards, recognizing excellence in private lending and investment advisory." },
  { date: "March 20, 2026", title: "Northwest Capital Promotes Four Senior Team Members in APAC Expansion", category: "Corporate News", excerpt: "Northwest Capital announced the promotion of four senior professionals across its Asia Pacific offices as part of the firm's continued expansion in the region." },
  { date: "February 12, 2026", title: "Northwest Capital Launches Dedicated Family Office Practice", category: "New Service", excerpt: "Northwest Capital today announced the launch of a dedicated Family Office practice, providing integrated wealth management and advisory services to ultra-high-net-worth families." },
  { date: "January 8, 2026", title: "Northwest Capital Reports Record $650M in Capital Deployed for Fiscal Year 2025", category: "Financial Results", excerpt: "Northwest Capital reported record capital deployment of $650 million across its lending and investment platforms for fiscal year 2025." },
];

const mediaMentions = [
  { outlet: "Financial Times", title: "Private Credit Markets See Record Inflows as Banks Retreat", date: "May 2026", url: "#" },
  { outlet: "Bloomberg", title: "Northwest Capital's CEO on Navigating the Current Rate Environment", date: "April 2026", url: "#" },
  { outlet: "Wall Street Journal", title: "Family Offices Turn to Private Capital for Yield", date: "March 2026", url: "#" },
  { outlet: "Barron's", title: "Top Wealth Management Firms of 2026", date: "February 2026", url: "#" },
];

export default function PressContent() {
  return (
    <main className="min-h-screen bg-white">
      <PageHero
        title="Press & News"
        subtitle="Latest announcements, media coverage, and news from Northwest Capital."
        page="default"
        image="/sliders/memento-media-2pPw5Glro5I.jpg"
      />

      {/* Press Releases */}
      <section className="py-28 lg:py-40">
        <div className="container mx-auto px-6 lg:px-12">
          <SectionHeadline icon={<Newspaper size={22} />} title="Press Releases" />
          <div className="space-y-0 divide-y divide-[#C9A227]/10">
            {pressReleases.map((item, index) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.05 }}
                className="group py-8 lg:py-10 hover:bg-[#F8F5F0]/40 transition-colors duration-300 -mx-4 px-4"
              >
                <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-start">
                  <div className="md:col-span-3 border-l-[3px] border-[#C9A227]/0 group-hover:border-[#C9A227] pl-4 transition-all duration-300">
                    <div className="flex items-center gap-2 text-[#1B4332]/40 text-sm">
                      <Calendar size={14} />
                      <span className="font-medium">{item.date}</span>
                    </div>
                    <span className="text-xs uppercase tracking-[0.2em] text-[#C9A227] font-semibold mt-2 block">{item.category}</span>
                  </div>
                  <div className="md:col-span-7">
                    <h3 className="text-lg lg:text-xl font-heading font-bold text-[#1B4332] group-hover:text-[#C9A227] transition-colors leading-snug">
                      {item.title}
                    </h3>
                    <p className="text-[#1B4332]/60 text-base leading-relaxed mt-3">{item.excerpt}</p>
                  </div>
                  <div className="md:col-span-2 md:text-right">
                    <Link href="#" className="inline-flex items-center gap-2 text-[#C9A227] text-sm font-semibold hover:gap-3 transition-all group/link">
                      Read More <ArrowRight size={14} className="group-hover/link:translate-x-1 transition-transform" />
                    </Link>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Media Mentions */}
      <section className="py-28 lg:py-40 bg-[#F8F5F0]">
        <div className="container mx-auto px-6 lg:px-12">
          <SectionHeadline icon={<ExternalLink size={22} />} title="Media Mentions" />
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {mediaMentions.map((mention, i) => (
              <motion.div
                key={mention.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
                className="card-premium p-8 lg:p-10 bg-white border border-[#C9A227]/10 hover:border-[#C9A227]/40 shadow-sm hover:shadow-md transition-all duration-300 group"
              >
                <div className="flex items-start justify-between mb-5">
                  <span className="text-xs uppercase tracking-[0.2em] bg-[#1B4332]/5 text-[#1B4332]/60 px-3 py-1.5 font-semibold">{mention.outlet}</span>
                  <span className="text-[#1B4332]/40 text-sm font-medium">{mention.date}</span>
                </div>
                <h3 className="text-lg font-heading font-bold text-[#1B4332] group-hover:text-[#C9A227] transition-colors leading-snug mb-5">{mention.title}</h3>
                <Link href={mention.url} className="inline-flex items-center gap-2 text-[#C9A227] text-sm font-semibold hover:gap-3 transition-all group/link">
                  Read Article <ExternalLink size={14} className="group-hover/link:translate-x-1 transition-transform" />
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Press Kit CTA */}
      <section className="py-28 lg:py-40">
        <div className="container mx-auto px-6 lg:px-12">
          <div className="bg-[#1B4332] p-14 lg:p-20 text-center rounded-sm">
            <h2 className="text-[clamp(2rem,4vw,2.75rem)] font-heading font-bold text-white mb-5">Press Kit & Media Resources</h2>
            <p className="text-white text-base lg:text-lg max-w-xl mx-auto mb-10 leading-relaxed">
              Download our press kit for executive bios, company fact sheet, logo assets, and media guidelines.
            </p>
            <Link
              href="#"
              className="btn-gold inline-flex items-center gap-3 bg-[#C9A227] text-[#1B4332] px-10 py-4 font-heading font-bold text-base tracking-wide hover:bg-[#D4B44A] transition-all duration-300 rounded-sm"
            >
              <Download size={18} /> Download Press Kit
            </Link>
          </div>
        </div>
      </section>

      {/* Media Contact */}
      <section className="pb-16">
        <div className="container mx-auto px-6 text-center">
          <p className="text-[#1B4332]/50 text-base">
            Media inquiries:{" "}
            <a href="mailto:media@northwestcapital.com" className="text-[#C9A227] font-semibold hover:underline decoration-[#C9A227]/40 underline-offset-4">
              media@northwestcapital.com
            </a>
          </p>
        </div>
      </section>
    </main>
  );
}

function SectionHeadline({ icon, title }: { icon: React.ReactNode; title: string }) {
  return (
    <div className="flex items-center gap-4 mb-14 lg:mb-16">
      <div className="w-14 h-14 bg-[#C9A227]/8 flex items-center justify-center shrink-0 rounded-sm">{icon}</div>
      <h2 className="text-[clamp(2rem,4vw,2.75rem)] font-heading font-bold text-[#1B4332]">{title}</h2>
    </div>
  );
}
