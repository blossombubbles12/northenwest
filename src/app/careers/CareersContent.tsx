"use client";

import { motion } from "framer-motion";
import { ArrowRight, Users, Target, Heart, TrendingUp, MapPin, Briefcase, Clock } from "lucide-react";
import Link from "next/link";
import PageHero from "@/components/PageHero";

const values = [
  { icon: Users, title: "Collaborative Culture", desc: "We believe the best ideas emerge from diverse teams working together across geographies and disciplines." },
  { icon: Target, title: "Excellence & Rigor", desc: "We hold ourselves to the highest standards of analysis, execution, and client service." },
  { icon: Heart, title: "Integrity First", desc: "Every decision we make is guided by our commitment to doing what is right for our clients and colleagues." },
  { icon: TrendingUp, title: "Growth Mindset", desc: "We invest in our people through continuous learning, mentorship, and meaningful career development." },
];

const openPositions = [
  { title: "Vice President, Private Lending", location: "New York", type: "Full-time", department: "Lending", level: "Senior" },
  { title: "Associate, Investment Advisory", location: "San Francisco", type: "Full-time", department: "Advisory", level: "Mid-level" },
  { title: "Analyst, Wealth Management", location: "London", type: "Full-time", department: "Wealth Mgmt", level: "Entry-level" },
  { title: "Managing Director, Business Development", location: "Singapore", type: "Full-time", department: "BD", level: "Executive" },
  { title: "Summer Analyst Internship Program", location: "Multiple", type: "Internship", department: "Rotational", level: "Internship" },
  { title: "Senior Associate, Asset-Based Lending", location: "Chicago", type: "Full-time", department: "Lending", level: "Mid-senior" },
  { title: "Director, Commercial Real Estate", location: "Dubai", type: "Full-time", department: "CRE", level: "Senior" },
  { title: "Compliance Officer", location: "New York", type: "Full-time", department: "Legal & Compliance", level: "Mid-senior" },
];

const benefits = [
  "Competitive compensation with performance bonuses",
  "Comprehensive health, dental, and vision coverage",
  "401(k) with firm matching contribution",
  "Generous paid time off and parental leave",
  "Professional development & tuition reimbursement",
  "Global mobility and assignment opportunities",
  "Wellness programs and mental health support",
  "Employee resource groups and DEI initiatives",
];

export default function CareersContent() {
  return (
    <main className="min-h-screen bg-white pb-28 lg:pb-40">
      <PageHero
        title="Careers"
        subtitle="Build your career at Northwest Capital. Join a team of talented professionals dedicated to excellence in private capital and financial services."
        page="default"
        image="/sliders/vitaly-gariev-g-kAqqIRM78-unsplash.jpg"
      />

      {/* Culture Section */}
      <section className="py-28 lg:py-40">
        <div className="container mx-auto px-6 max-w-7xl">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center mb-28">
            <div>
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-[3px] bg-[#C9A227]" />
                <span className="text-[#C9A227] text-sm font-semibold tracking-[0.2em] uppercase">Life at Northwest</span>
              </div>
              <h2 className="text-[clamp(2.25rem,4.5vw,3.75rem)] font-heading font-bold text-[#1B4332] mb-8 leading-[1.1]">
                Build Your Future <span className="text-[#C9A227]">With Us</span>
              </h2>
              <p className="text-base lg:text-lg text-[#1B4332]/60 leading-relaxed mb-6">
                At Northwest Capital, we believe that our people are our greatest asset. We are committed to attracting, developing, and retaining the best talent in the financial services industry.
              </p>
              <p className="text-base lg:text-lg text-[#1B4332]/60 leading-relaxed">
                Our culture is built on collaboration, intellectual rigor, and a shared commitment to client success. We offer challenging work, global opportunities, and a supportive environment where every team member can thrive.
              </p>
            </div>
            <div className="relative">
              <div
                className="h-[500px] bg-cover bg-center border border-[#C9A227]/10"
                style={{ backgroundImage: "url('/sliders/vitaly-gariev-y7xUr3aDLX.jpg')" }}
              />
            </div>
          </div>

          {/* Values */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-28">
            {values.map((v, i) => (
              <motion.div
                key={v.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="group bg-[#F8F5F0] p-8 lg:p-10 border border-[#C9A227]/10 hover:border-[#C9A227]/30 hover:shadow-xl transition-all duration-500"
              >
                <div className="w-14 h-14 bg-[#C9A227]/8 flex items-center justify-center mb-6 group-hover:bg-[#C9A227]/15 transition-colors">
                  <v.icon size={26} className="text-[#C9A227]" strokeWidth={1.5} />
                </div>
                <h3 className="font-heading font-bold text-[#1B4332] text-lg mb-3 group-hover:text-[#C9A227] transition-colors">{v.title}</h3>
                <p className="text-sm text-[#1B4332]/60 leading-relaxed">{v.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section className="py-28 lg:py-40 bg-[#F8F5F0]">
        <div className="container mx-auto px-6 max-w-7xl">
          <div className="text-center mb-16">
            <h2 className="text-[clamp(2.25rem,4.5vw,3.75rem)] font-heading font-bold text-[#1B4332] mb-5 leading-[1.1]">Why Work With Us</h2>
            <p className="text-base lg:text-lg text-[#1B4332]/60 max-w-xl mx-auto leading-relaxed">We offer a comprehensive benefits package designed to support your professional growth and personal well-being.</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {benefits.map((b, i) => (
              <div key={i} className="flex items-start gap-4 bg-white p-6 border border-[#C9A227]/10 hover:border-[#C9A227]/20 transition-colors">
                <div className="w-3 h-3 bg-[#C9A227] mt-1.5 shrink-0" />
                <span className="text-sm text-[#1B4332]/65 leading-relaxed">{b}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Open Positions */}
      <section className="py-28 lg:py-40">
        <div className="container mx-auto px-6 max-w-7xl">
          <div className="flex items-center justify-between mb-12">
            <div>
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-[3px] bg-[#C9A227]" />
                <span className="text-[#C9A227] text-sm font-semibold tracking-[0.2em] uppercase">Current Openings</span>
              </div>
              <h2 className="text-[clamp(2.25rem,4.5vw,3.75rem)] font-heading font-bold text-[#1B4332] leading-[1.1]">Open Positions</h2>
              <p className="text-base text-[#1B4332]/60 mt-3">{openPositions.length} positions available globally</p>
            </div>
          </div>
          <div className="space-y-4">
            {openPositions.map((job, i) => (
              <motion.div
                key={job.title}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05 }}
                className="group bg-[#F8F5F0] border border-[#C9A227]/10 hover:border-[#C9A227]/40 hover:shadow-xl transition-all duration-500 p-8 lg:p-10"
              >
                <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-5">
                  <div>
                    <h3 className="text-lg font-heading font-semibold text-[#1B4332] group-hover:text-[#C9A227] transition-colors">{job.title}</h3>
                    <div className="flex flex-wrap items-center gap-4 mt-3">
                      <span className="flex items-center gap-1.5 text-sm text-[#1B4332]/50"><MapPin size={14} /> {job.location}</span>
                      <span className="flex items-center gap-1.5 text-sm text-[#1B4332]/50"><Briefcase size={14} /> {job.department}</span>
                      <span className="flex items-center gap-1.5 text-sm text-[#1B4332]/50"><Clock size={14} /> {job.type}</span>
                    </div>
                  </div>
                  <div className="flex items-center gap-4">
                    <span className="text-sm uppercase tracking-wider bg-[#1B4332]/5 text-[#1B4332]/50 px-4 py-1.5 font-medium">{job.level}</span>
                    <Link href="#" className="inline-flex items-center gap-2 text-[#C9A227] text-sm font-semibold hover:gap-3 transition-all whitespace-nowrap">
                      Apply Now <ArrowRight size={15} />
                    </Link>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-28 lg:py-40 bg-[#1B4332]">
        <div className="container mx-auto px-6 max-w-7xl text-center">
          <h2 className="text-[clamp(2.25rem,4.5vw,3.75rem)] font-heading font-bold text-white mb-6 leading-[1.1]">Don&apos;t See the Right Role?</h2>
          <p className="text-base lg:text-lg text-white mb-10 max-w-xl mx-auto leading-relaxed">
            We&apos;re always looking for exceptional talent. Send us your resume and we&apos;ll keep you in mind for future opportunities.
          </p>
          <Link
            href="mailto:careers@northwestcapital.com"
            className="inline-flex items-center gap-3 bg-[#C9A227] text-[#1B4332] px-10 py-5 font-heading font-bold text-sm uppercase tracking-wider hover:bg-white transition-all duration-300 shadow-xl shadow-[#C9A227]/15"
          >
            Send Your Resume <ArrowRight size={18} />
          </Link>
        </div>
      </section>
    </main>
  );
}
