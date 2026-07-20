"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import PageHero from "@/components/PageHero";

const leadership = [
  {
    name: "Majeed Kabbara",
    role: "Co-Founder & Chief Executive Officer",
    bio: "Majeed Kabbara is the co-founder and CEO of Northwest Capital, driving the firm's strategic vision and global expansion. His deep expertise in capital markets, deal structuring, and cross-border finance has been pivotal in establishing Northwest Capital as a premier private lending and investment advisory firm.",
    initials: "MK",
    image: "/Majeed Kabbara.jpeg",
  },
  {
    name: "HH Prince Mohamed Bin Nawaf Al Saud",
    role: "Chairman (Independent, Non-Executive)",
    bio: "HH Prince Mohamed Bin Nawaf Al Saud serves as Chairman of Northwest Capital, bringing decades of diplomatic and international business experience to the board. His leadership and global perspective help guide the firm's strategic direction and governance.",
    initials: "MBA",
  },
  {
    name: "Khaled Alrubaian",
    role: "Vice Chairman (Independent, Non-Executive)",
    bio: "Khaled Alrubaian serves as Vice Chairman of Northwest Capital, providing strategic oversight and governance across the firm's operations. His extensive background in finance and international business strengthens the board's leadership.",
    initials: "KA",
  },
  {
    name: "Waleed Al Hawas",
    role: "Director Head of Operations",
    bio: "Waleed Al Hawas leads Northwest Capital's operations, overseeing the day-to-day execution of the firm's strategic initiatives. His operational expertise ensures seamless delivery across lending, investment, and advisory functions.",
    initials: "WA",
  },
];

export default function TeamContent() {
  return (
    <main className="min-h-screen bg-white pb-24">
      <PageHero
        title="Our Team"
        subtitle="The people who make Northwest Capital exceptional — experienced professionals dedicated to your financial success."
        page="about"
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "About", href: "/about" },
          { label: "Our Team" },
        ]}
      />

      {/* Leadership Team */}
      <section className="py-28 lg:py-40">
        <div className="container mx-auto px-6">
          <SectionHeader eyebrow="Leadership" title="Management Team" />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {leadership.map((member, i) => (
              <MemberCard key={member.name} member={member} index={i} />
            ))}
          </div>
        </div>
      </section>

      {/* Office info */}
      <section className="py-24 bg-[#1B4332]">
        <div className="container mx-auto px-6 text-center">
          <p className="text-[#C9A227] text-sm uppercase tracking-[0.25em] font-semibold mb-6">
            Our Office
          </p>
          <p className="text-white font-heading font-bold text-2xl mb-2">
            Jl.Raden Patah No.120, Baloi Indah, Kec. Lubuk Baja
          </p>
          <p className="text-white text-lg mb-6">Kota Batam FZE 29444, Indonesia</p>
          <a
            href="tel:+622102512533"
            className="text-[#C9A227] hover:text-white transition-colors text-lg font-medium"
          >
            (021) 02512533
          </a>
        </div>
      </section>

      {/* CTA */}
      <section className="py-28 lg:py-40 bg-white text-center">
        <div className="container mx-auto px-6">
          <h2 className="text-[clamp(2.25rem,4.5vw,3.75rem)] font-heading font-bold text-[#1B4332] leading-[1.1] mb-6">
            Ready to work with our team?
          </h2>
          <p className="text-base lg:text-lg text-[#1B4332]/60 leading-relaxed mb-10 max-w-2xl mx-auto">
            Schedule a confidential consultation and discover how Northwest Capital can help you achieve your financial objectives.
          </p>
          <a
            href="/consultation"
            className="inline-flex items-center gap-3 bg-[#C9A227] text-[#1B4332] px-12 py-5 font-heading font-semibold text-base tracking-wide hover:bg-[#1B4332] hover:text-white transition-all duration-300 rounded-sm shadow-lg shadow-[#C9A227]/20"
          >
            Schedule a Consultation <ArrowRight size={20} />
          </a>
        </div>
      </section>
    </main>
  );
}

function SectionHeader({ eyebrow, title }: { eyebrow: string; title: string }) {
  return (
    <div className="mb-16">
      <div className="flex items-center gap-4 mb-6">
        <div className="w-12 h-[2px] bg-[#C9A227]" />
        <span className="text-[#C9A227] text-xs font-semibold tracking-[0.25em] uppercase">
          {eyebrow}
        </span>
      </div>
      <h2 className="text-[clamp(2.25rem,4.5vw,3.75rem)] font-heading font-bold text-[#1B4332] leading-[1.1]">{title}</h2>
    </div>
  );
}

function MemberCard({
  member,
  index,
}: {
  member: { name: string; role: string; bio: string; initials: string; image?: string };
  index: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.07 }}
      className="group bg-[#F8F5F0] border border-[#C9A227]/10 hover:border-[#C9A227]/35 hover:shadow-premium transition-all duration-500 p-8 lg:p-10 flex flex-col rounded-sm"
    >
      {member.image ? (
        <div className="relative w-full h-56 overflow-hidden mb-6 rounded-sm">
          <Image
            src={member.image}
            alt={member.name}
            fill
            className="object-cover transition-transform duration-700 group-hover:scale-105"
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
          />
        </div>
      ) : (
        <div className="w-16 h-16 bg-[#1B4332]/10 border border-[#1B4332]/10 flex items-center justify-center mb-6 text-lg font-heading font-bold tracking-wide shrink-0 text-[#1B4332] rounded-sm group-hover:bg-[#C9A227]/10 group-hover:border-[#C9A227]/20 transition-all duration-500">
          {member.initials}
        </div>
      )}

      <h3 className="font-heading font-bold text-[#1B4332] text-lg leading-snug mb-2">
        {member.name}
      </h3>
      <p className="text-[#C9A227] text-sm uppercase tracking-[0.15em] mb-5 font-semibold">
        {member.role}
      </p>
      <p className="text-base text-[#1B4332]/60 leading-relaxed flex-1">{member.bio}</p>
    </motion.div>
  );
}
