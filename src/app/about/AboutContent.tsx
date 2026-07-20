"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { Target, Eye, ArrowRight, Landmark, ShieldCheck, TrendingUp, Users } from "lucide-react";
import Link from "next/link";
import PageHero from "@/components/PageHero";

const coreValues = [
  {
    icon: ShieldCheck,
    title: "Integrity",
    description:
      "We operate with unwavering integrity and transparency. Every decision, every recommendation, every transaction is guided by our commitment to doing what is right for our clients.",
  },
  {
    icon: TrendingUp,
    title: "Excellence",
    description:
      "We hold ourselves to the highest standards of analysis, execution, and client service. Mediocrity is not in our vocabulary.",
  },
  {
    icon: Users,
    title: "Partnership",
    description:
      "We build enduring relationships based on mutual respect, clear communication, and shared success. Our clients are our partners.",
  },
  {
    icon: Landmark,
    title: "Stewardship",
    description:
      "We take our responsibility as stewards of capital seriously — whether managing family wealth or deploying institutional capital, we act with prudence and foresight.",
  },
];

const teamMembers = [
  {
    name: "Majeed Kabbara",
    role: "Co-Founder & Chief Executive Officer",
    initials: "MK",
    image: "/Majeed Kabbara.jpeg",
    bio: "Majeed Kabbara is the co-founder and CEO of Northwest Capital, driving the firm's strategic vision and global expansion. His expertise in capital markets, deal structuring, and cross-border finance has been pivotal in establishing Northwest Capital as a premier firm.",
  },
  {
    name: "HH Prince Mohamed Bin Nawaf Al Saud",
    role: "Chairman (Independent, Non-Executive)",
    initials: "MBA",
    bio: "HH Prince Mohamed Bin Nawaf Al Saud serves as Chairman of Northwest Capital, bringing decades of diplomatic and international business experience to the board. His leadership and global perspective help guide the firm's strategic direction and governance.",
  },
  {
    name: "Khaled Alrubaian",
    role: "Vice Chairman (Independent, Non-Executive)",
    initials: "KA",
    bio: "Khaled Alrubaian serves as Vice Chairman of Northwest Capital, providing strategic oversight and governance across the firm's operations. His extensive background in finance and international business strengthens the board's leadership.",
  },
  {
    name: "Waleed Al Hawas",
    role: "Director Head of Operations",
    initials: "WA",
    bio: "Waleed Al Hawas leads Northwest Capital's operations, overseeing the day-to-day execution of the firm's strategic initiatives. His operational expertise ensures seamless delivery across lending, investment, and advisory functions.",
  },
];

const stats = [
  { value: "$500M+", label: "Capital Deployed" },
  { value: "200+", label: "Client Relationships" },
  { value: "15+", label: "Years Experience" },
  { value: "98%", label: "Client Retention" },
];

export default function AboutContent() {
  return (
    <main className="min-h-screen bg-white text-text pb-24 overflow-x-hidden">
      <PageHero
        title="About Northwest Capital"
        subtitle="A premier private capital and financial services firm built on integrity, expertise, and a relentless commitment to client success."
        page="about"
      />

      {/* Company Overview */}
      <section className="container mx-auto py-28 lg:py-40">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-24 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <div className="flex items-center gap-4 mb-6">
              <div className="w-12 h-[2px] bg-[#C9A227]" />
              <span className="text-[#C9A227] text-xs font-semibold tracking-[0.25em] uppercase">
                Who We Are
              </span>
            </div>
            <h2 className="text-[clamp(2.25rem,4.5vw,3.75rem)] font-heading font-bold text-[#1B4332] leading-[1.1] mb-8">
              Capital for Visionaries.{" "}
              <span className="text-[#C9A227]">Trust for a Lifetime.</span>
            </h2>
            <p className="text-base lg:text-lg text-[#1B4332]/60 leading-relaxed mb-6">
              Northwest Capital is a premier private capital and financial services firm dedicated to providing sophisticated lending, investment, and wealth management solutions to businesses and individuals who demand more from their financial partners.
            </p>
            <p className="text-base lg:text-lg text-[#1B4332]/60 leading-relaxed">
              Founded on the principles of integrity, expertise, and genuine partnership, we serve a diverse client base across real estate, healthcare, technology, manufacturing, energy, and professional services — delivering capital and counsel that drive meaningful outcomes.
            </p>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="relative h-[500px] overflow-hidden rounded-sm">
              <div
                className="absolute inset-0 bg-cover bg-center"
                style={{
                  backgroundImage:
                    "url('/sliders/vitaly-gariev-g-kAqqIRM78-unsplash.jpg')",
                }}
              />
              <div className="absolute inset-0 bg-[#1B4332]/10" />
            </div>
            <div className="absolute -bottom-10 -left-10 w-56 h-44 overflow-hidden border-[6px] border-white shadow-xl hidden md:block rounded-sm">
              <div
                className="w-full h-full bg-cover bg-center"
                style={{
                  backgroundImage:
                    "url('/sliders/vitaly-gariev-y7xUr3aDLX.jpg')",
                }}
              />
            </div>
            <div className="absolute top-8 -right-0 w-8 h-full bg-[#C9A227]/20" />
          </motion.div>
        </div>
      </section>

      {/* Stats */}
      <section className="bg-[#1B4332] py-24 mb-24">
        <div className="container mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-12 text-center">
            {stats.map((stat, idx) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
              >
                <p className="text-5xl md:text-6xl font-heading font-bold text-[#C9A227] mb-3">
                  {stat.value}
                </p>
                  <p className="text-white text-sm uppercase tracking-[0.2em] font-medium">
                    {stat.label}
                  </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="container mx-auto mb-24">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          {[
            {
              icon: Target,
              title: "Our Mission",
              text: "To deliver exceptional private capital and financial services that empower our clients to achieve their most ambitious financial objectives — through expertise, integrity, and a relentless focus on outcomes.",
              img: "/sliders/c-dustin-91AQt9p4Mo8.jpg",
            },
            {
              icon: Eye,
              title: "Our Vision",
              text: "To be the most trusted private capital partner for discerning clients — recognized for our expertise, our integrity, and our unwavering commitment to their long-term success across generations.",
              img: "/sliders/memento-media-2pPw5Glro5I.jpg",
            },
          ].map(({ icon: Icon, title, text, img }, i) => (
            <motion.div
              key={title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.15 }}
              className="relative overflow-hidden group rounded-sm shadow-premium"
            >
              <div className="h-64 relative">
                <div
                  className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-105"
                  style={{ backgroundImage: `url(${img})` }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#1B4332]/80 to-[#1B4332]/40" />
                <div className="absolute inset-0 flex items-center px-10">
                  <div className="flex items-center gap-4">
                    <div className="w-14 h-14 bg-[#C9A227]/8 border border-[#C9A227]/10 flex items-center justify-center">
                      <Icon className="text-[#C9A227] shrink-0" size={28} strokeWidth={1.5} />
                    </div>
                    <h2 className="text-3xl font-heading font-bold text-white">
                      {title}
                    </h2>
                  </div>
                </div>
                <div className="absolute bottom-0 left-0 right-0 h-[4px] bg-[#C9A227]" />
              </div>
              <div className="bg-[#F8F5F0] p-10 lg:p-12 border-l-[3px] border-[#C9A227]">
                <p className="text-base lg:text-lg text-[#1B4332]/60 leading-relaxed">{text}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Core Values */}
      <section className="bg-[#F8F5F0] py-28 lg:py-40 mb-24">
        <div className="container mx-auto">
          <div className="text-center mb-20">
            <div className="flex items-center justify-center gap-4 mb-6">
              <div className="w-12 h-[2px] bg-[#C9A227]" />
              <span className="text-[#C9A227] text-xs font-semibold tracking-[0.25em] uppercase">
                What Drives Us
              </span>
              <div className="w-12 h-[2px] bg-[#C9A227]" />
            </div>
            <h2 className="text-[clamp(2.25rem,4.5vw,3.75rem)] font-heading font-bold text-[#1B4332] leading-[1.1]">
              Our Core Values
            </h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {coreValues.map((value, idx) => (
              <motion.div
                key={value.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="bg-white overflow-hidden group hover:shadow-premium transition-shadow duration-500 rounded-sm"
              >
                <div className="p-10 lg:p-12">
                  <div className="w-14 h-14 bg-[#C9A227]/8 border border-[#C9A227]/10 flex items-center justify-center mb-8 group-hover:bg-[#C9A227] transition-all duration-500">
                    <value.icon
                      size={24}
                      className="text-[#C9A227] group-hover:text-white transition-colors duration-500"
                      strokeWidth={1.5}
                    />
                  </div>
                  <h3 className="text-xl font-heading font-bold text-[#1B4332] mb-4">
                    {value.title}
                  </h3>
                  <p className="text-base text-[#1B4332]/60 leading-relaxed">
                    {value.description}
                  </p>
                </div>
                <div className="h-[4px] bg-[#C9A227]/30 group-hover:bg-[#C9A227] transition-colors duration-500" />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Leadership Team */}
      <section className="container mx-auto mb-24">
        <div className="text-center mb-20">
          <div className="flex items-center justify-center gap-4 mb-6">
            <div className="w-12 h-[2px] bg-[#C9A227]" />
            <span className="text-[#C9A227] text-xs font-semibold tracking-[0.25em] uppercase">
              Our People
            </span>
            <div className="w-12 h-[2px] bg-[#C9A227]" />
          </div>
          <h2 className="text-[clamp(2.25rem,4.5vw,3.75rem)] font-heading font-bold text-[#1B4332] leading-[1.1] mb-6">
            Leadership Team
          </h2>
          <p className="text-base lg:text-lg text-[#1B4332]/60 leading-relaxed max-w-2xl mx-auto">
            Seasoned professionals with decades of combined experience across finance, law, and business.
          </p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {teamMembers.map((member, idx) => (
            <motion.div
              key={member.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="group overflow-hidden bg-[#F8F5F0] hover:shadow-premium transition-shadow duration-500 rounded-sm"
            >
              <div className="relative h-72 overflow-hidden bg-[#1B4332]/5 flex items-center justify-center">
                {"image" in member && member.image ? (
                  <Image
                    src={member.image!}
                    alt={member.name}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  />
                ) : (
                  <span className="text-7xl font-heading font-bold text-[#1B4332]/10">
                    {member.initials}
                  </span>
                )}
              </div>
              <div className="p-8 border-l-[3px] border-[#C9A227] bg-white">
                <h3 className="font-heading font-bold text-[#1B4332] text-lg mb-2">
                  {member.name}
                </h3>
                <p className="text-[#C9A227] text-sm uppercase tracking-[0.15em] font-semibold">
                  {member.role}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="container mx-auto text-center pb-12">
        <div className="bg-[#1B4332] p-16 md:p-20 lg:p-24 rounded-sm shadow-2xl">
          <h2 className="text-[clamp(2rem,4vw,3rem)] font-heading font-bold text-white mb-6 leading-[1.1]">
            Ready to work with Northwest Capital?
          </h2>
            <p className="text-base lg:text-lg text-white leading-relaxed mb-10 max-w-2xl mx-auto">
              Schedule a confidential consultation and discover how our team can help you achieve your financial objectives.
            </p>
          <Link
            href="/consultation"
            className="inline-flex items-center gap-3 bg-[#C9A227] text-[#1B4332] px-12 py-5 font-heading font-semibold text-base tracking-wide hover:bg-white transition-all duration-300 rounded-sm shadow-lg shadow-[#C9A227]/20"
          >
            Schedule a Consultation <ArrowRight size={20} />
          </Link>
        </div>
      </section>
    </main>
  );
}
