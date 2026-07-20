"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowRight, MapPin, Phone, Mail, Users } from "lucide-react";
import PageHero from "@/components/PageHero";

interface Office {
  city: string;
  address: string;
  phone: string;
  email: string;
  type: string;
}

interface TeamMember {
  name: string;
  role: string;
  initials: string;
}

interface RegionContentProps {
  region: string;
  tagline: string;
  heroImage: string;
  overview: string;
  offices: Office[];
  specialties: string[];
  team: TeamMember[];
}

export default function RegionContent({ region, tagline, heroImage, overview, offices, specialties, team }: RegionContentProps) {
  return (
    <main className="min-h-screen bg-white">
      <PageHero
        title={`Northwest Capital — ${region}`}
        subtitle={tagline}
        image={heroImage}
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Global Offices", href: "/locations" },
          { label: region },
        ]}
      />

      {/* Overview */}
      <section className="py-28 lg:py-40">
        <div className="container mx-auto px-6 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
            <div className="lg:col-span-7">
              <div className="flex items-center gap-4 mb-6">
                <div className="w-10 h-[3px] bg-[#C9A227]" />
                <span className="text-[#C9A227] text-sm font-semibold tracking-[0.2em] uppercase">Regional Overview</span>
              </div>
              <h2 className="text-[clamp(2rem,4vw,2.75rem)] font-heading font-bold text-[#1B4332] mb-8 leading-tight">
                Serving Clients Across {region}
              </h2>
              <p className="text-base lg:text-lg text-[#1B4332]/60 leading-relaxed">{overview}</p>
            </div>
            <div className="lg:col-span-5">
              <div className="bg-[#F8F5F0] p-8 lg:p-10 border border-[#C9A227]/15 rounded-sm">
                <h3 className="text-lg font-heading font-bold text-[#1B4332] mb-5">Regional Specialties</h3>
                <ul className="space-y-4">
                  {specialties.map(s => (
                    <li key={s} className="flex items-center gap-4 text-base text-[#1B4332]/60">
                      <div className="w-2 h-2 rounded-full bg-[#C9A227] shrink-0" />
                      {s}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Offices */}
      <section className="py-28 lg:py-40 bg-[#F8F5F0]">
        <div className="container mx-auto px-6 lg:px-12">
          <SectionHeadline icon={<MapPin size={22} />} title={`Offices in ${region}`} />
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {offices.map((office, i) => (
              <motion.div
                key={office.city}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
                className="card-premium bg-white p-8 lg:p-10 border border-[#C9A227]/10 hover:border-[#C9A227]/40 shadow-sm hover:shadow-md transition-all duration-300 rounded-sm group"
              >
                <div className="flex items-start justify-between mb-5">
                  <h3 className="text-xl font-heading font-bold text-[#1B4332]">{office.city}</h3>
                  <span className="text-xs uppercase tracking-[0.2em] bg-[#C9A227]/10 text-[#C9A227] px-3 py-1.5 font-semibold rounded-sm">{office.type}</span>
                </div>
                <div className="space-y-3 text-base text-[#1B4332]/60 mb-6">
                  <p>{office.address}</p>
                </div>
                <div className="flex flex-col gap-3 pt-5 border-t border-[#C9A227]/10">
                  <a href={`tel:${office.phone.replace(/\s/g, "")}`} className="flex items-center gap-3 text-base text-[#C9A227] font-medium hover:underline decoration-[#C9A227]/40 underline-offset-4 group/link">
                    <div className="w-8 h-8 bg-[#C9A227]/8 flex items-center justify-center rounded-sm group-hover/link:bg-[#C9A227]/15 transition-colors">
                      <Phone size={14} className="text-[#C9A227]" />
                    </div>
                    {office.phone}
                  </a>
                  <a href={`mailto:${office.email}`} className="flex items-center gap-3 text-base text-[#C9A227] font-medium hover:underline decoration-[#C9A227]/40 underline-offset-4 group/link">
                    <div className="w-8 h-8 bg-[#C9A227]/8 flex items-center justify-center rounded-sm group-hover/link:bg-[#C9A227]/15 transition-colors">
                      <Mail size={14} className="text-[#C9A227]" />
                    </div>
                    {office.email}
                  </a>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="py-28 lg:py-40">
        <div className="container mx-auto px-6 lg:px-12">
          <SectionHeadline icon={<Users size={22} />} title="Regional Leadership" />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {team.map((member, i) => (
              <motion.div
                key={member.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
                className="card-premium bg-[#F8F5F0] p-8 lg:p-10 border border-[#C9A227]/10 hover:border-[#C9A227]/40 shadow-sm hover:shadow-md transition-all duration-300 rounded-sm group"
              >
                <div className="w-14 h-14 bg-[#C9A227]/15 flex items-center justify-center mb-6 text-base font-heading font-bold text-[#1B4332] rounded-sm group-hover:bg-[#C9A227]/25 transition-colors">
                  {member.initials}
                </div>
                <h3 className="font-heading font-bold text-[#1B4332] text-base">{member.name}</h3>
                <p className="text-[#C9A227] text-sm uppercase tracking-[0.2em] mt-2 font-semibold">{member.role}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-28 lg:py-40 bg-[#1B4332]">
        <div className="container mx-auto px-6 lg:px-12 text-center">
          <h2 className="text-[clamp(2rem,4vw,2.75rem)] font-heading font-bold text-white mb-5">Work With Our {region} Team</h2>
          <p className="text-white text-base lg:text-lg max-w-xl mx-auto mb-10 leading-relaxed">
            Contact the nearest office to schedule a confidential consultation with our local team.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
            <Link
              href="/consultation"
              className="btn-gold inline-flex items-center gap-3 bg-[#C9A227] text-[#1B4332] px-10 py-4 font-heading font-bold text-base tracking-wide hover:bg-[#D4B44A] transition-all duration-300 rounded-sm"
            >
              Schedule a Consultation <ArrowRight size={18} />
            </Link>
            <Link
              href="/locations"
              className="text-white hover:text-[#C9A227] text-sm uppercase tracking-[0.2em] font-semibold transition-colors"
            >
              View All Offices
            </Link>
          </div>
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
