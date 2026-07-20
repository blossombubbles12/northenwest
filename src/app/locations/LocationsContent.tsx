"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowRight, MapPin, Globe, Phone, Mail, Clock, Building2 } from "lucide-react";
import PageHero from "@/components/PageHero";

const regions = [
  {
    slug: "indonesia",
    name: "Indonesia",
    tagline: "Headquarters",
    cities: "Jl.Raden Patah No.120, Baloi Indah, Kec. Lubuk Baja, Kota Batam FZE 29444",
    image: "/sliders/vitaly-gariev-g-kAqqIRM78-unsplash.jpg",
    offices: [
      {
        city: "Batam",
        address: "Jl.Raden Patah No.120, Baloi Indah, Kec. Lubuk Baja, Kota Batam FZE 29444, Indonesia",
        phone: "(021) 02512533",
        email: "info@northwestcapital.com",
      },
    ],
  },
  {
    slug: "qatar",
    name: "Qatar",
    tagline: "Middle East Office",
    cities: "D Ring Rd, Doha",
    image: "/gallery/christina-wocintechchat-com-m-bPVM4nOy0Rg.jpg",
    offices: [
      {
        city: "Doha",
        address: "D Ring Rd, Doha, Qatar",
        phone: "+974 5555 0320",
        email: "doha@northwestcapital.com",
      },
    ],
  },
];

export default function LocationsContent() {
  return (
    <main className="min-h-screen bg-white">
      <PageHero
        title="Our Offices"
        subtitle="Northwest Capital serves clients from our headquarters in Indonesia and our Middle East office in Qatar."
        page="default"
        image="/ceo-about-us.jpeg"
      />

      {/* Overview */}
      <section className="py-28 lg:py-40 bg-[#F8F5F0]">
        <div className="container mx-auto px-6 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
            <div>
              <div className="flex items-center gap-4 mb-6">
                <div className="w-10 h-[3px] bg-[#C9A227]" />
                <span className="text-[#C9A227] text-sm font-semibold tracking-[0.2em] uppercase">Our Presence</span>
              </div>
              <h2 className="text-[clamp(2rem,4vw,2.75rem)] font-heading font-bold text-[#1B4332] mb-8 leading-tight">
                Strategic Locations, <span className="text-[#C9A227]">Global Reach</span>
              </h2>
              <p className="text-base lg:text-lg text-[#1B4332]/60 leading-relaxed mb-6">
                Our headquarters in Batam, Indonesia, and our Middle East office in Doha, Qatar, position us to serve clients across Southeast Asia, the Middle East, and beyond with local expertise and global perspective.
              </p>
              <p className="text-base lg:text-lg text-[#1B4332]/60 leading-relaxed">
                Each office is staffed with experienced professionals dedicated to delivering exceptional service and strategic financial solutions.
              </p>
            </div>
            <div className="relative">
              <div className="relative h-[480px] overflow-hidden bg-[#0F2D1F] rounded-sm">
                <div className="absolute inset-0 flex items-center justify-center">
                  <Globe size={140} className="text-[#C9A227]/10" />
                </div>
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="text-center">
                    <p className="text-7xl lg:text-8xl font-heading font-bold text-[#C9A227]">2</p>
                    <p className="text-white text-sm uppercase tracking-[0.3em] mt-3 font-medium">Global Offices</p>
                    <p className="text-white text-sm uppercase tracking-[0.3em] mt-1 font-medium">2 Countries</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Offices Grid */}
      <section className="py-28 lg:py-40">
        <div className="container mx-auto px-6 lg:px-12">
          <div className="text-center mb-20">
            <div className="flex items-center justify-center gap-4 mb-5">
              <div className="w-10 h-[3px] bg-[#C9A227]" />
              <span className="text-[#C9A227] text-sm font-semibold tracking-[0.25em] uppercase">Our Locations</span>
            </div>
            <h2 className="text-[clamp(2rem,4vw,2.75rem)] font-heading font-bold text-[#1B4332]">Find Our Offices</h2>
          </div>

          <div className="space-y-12">
            {regions.map((region, index) => (
              <motion.div
                key={region.slug}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-[#F8F5F0] border border-[#C9A227]/10 hover:border-[#C9A227]/40 shadow-sm hover:shadow-md transition-all duration-300 overflow-hidden group rounded-sm"
              >
                <div className="grid grid-cols-1 lg:grid-cols-3">
                  {/* Image */}
                  <div className="relative h-72 lg:h-auto overflow-hidden">
                    <div
                      className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-105"
                      style={{ backgroundImage: `url(${region.image})` }}
                    />
                    <div className="absolute inset-0 bg-gradient-to-r from-[#1B4332]/60 to-transparent" />
                    <div className="absolute bottom-0 left-0 right-0 p-8 lg:hidden">
                      <h3 className="text-2xl font-heading font-bold text-white">{region.name}</h3>
                      <p className="text-white text-base mt-1">{region.tagline}</p>
                    </div>
                  </div>

                  {/* Info */}
                  <div className="lg:col-span-2 p-8 lg:p-12">
                    <div className="hidden lg:flex items-center gap-4 mb-5">
                      <div className="w-10 h-10 bg-[#C9A227]/8 flex items-center justify-center rounded-sm">
                        <MapPin size={18} className="text-[#C9A227]" />
                      </div>
                      <h3 className="text-2xl font-heading font-bold text-[#1B4332]">{region.name}</h3>
                      <span className="text-[#1B4332]/30 text-base">·</span>
                      <span className="text-[#1B4332]/50 text-base">{region.tagline}</span>
                    </div>

                    {region.offices.map((office) => (
                      <div key={office.city} className="bg-white p-8 border border-[#C9A227]/10 rounded-sm space-y-4">
                        <p className="font-heading font-bold text-[#1B4332] text-lg">{office.city} Office</p>

                        <div className="flex items-start gap-3">
                          <MapPin size={16} className="text-[#C9A227] shrink-0 mt-0.5" />
                          <p className="text-[#1B4332]/60 text-sm leading-relaxed">{office.address}</p>
                        </div>

                        <div className="flex flex-wrap gap-x-10 gap-y-3">
                          <a
                            href={`tel:${office.phone.replace(/[()\s-]/g, "")}`}
                            className="flex items-center gap-2 text-[#C9A227] text-sm font-medium hover:underline"
                          >
                            <Phone size={14} /> {office.phone}
                          </a>
                          <a
                            href={`mailto:${office.email}`}
                            className="flex items-center gap-2 text-[#C9A227] text-sm font-medium hover:underline"
                          >
                            <Mail size={14} /> {office.email}
                          </a>
                        </div>

                        <div className="flex items-center gap-2 text-[#1B4332]/40 text-sm">
                          <Clock size={14} />
                          <span>Mon – Fri: 8am – 6pm</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-28 lg:py-40 bg-[#1B4332]">
        <div className="container mx-auto px-6 lg:px-12 text-center">
          <div className="w-14 h-14 bg-[#C9A227]/15 flex items-center justify-center mx-auto mb-8 rounded-sm">
            <Building2 size={28} className="text-[#C9A227]" />
          </div>
          <h2 className="text-[clamp(2rem,4vw,2.75rem)] font-heading font-bold text-white mb-5">Ready to Work With Us?</h2>
          <p className="text-white text-base lg:text-lg max-w-xl mx-auto mb-10 leading-relaxed">
            Contact our team to discuss how Northwest Capital can help you achieve your financial objectives.
          </p>
          <Link
            href="/consultation"
            className="btn-gold inline-flex items-center gap-3 bg-[#C9A227] text-[#1B4332] px-10 py-4 font-heading font-bold text-base tracking-wide hover:bg-[#D4B44A] transition-all duration-300 rounded-sm"
          >
            Schedule a Consultation <ArrowRight size={18} />
          </Link>
        </div>
      </section>
    </main>
  );
}
