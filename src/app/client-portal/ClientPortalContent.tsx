"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowRight, Lock, FileText, BarChart3, ShieldCheck, Download, User } from "lucide-react";
import PageHero from "@/components/PageHero";

const portalFeatures = [
  { icon: FileText, title: "Statements & Reports", desc: "Access monthly, quarterly, and annual account statements and performance reports." },
  { icon: BarChart3, title: "Portfolio Dashboard", desc: "Real-time view of your investment portfolio, asset allocation, and performance metrics." },
  { icon: Download, title: "Document Library", desc: "Download tax documents, trade confirmations, and account opening forms." },
  { icon: ShieldCheck, title: "Secure Messaging", desc: "Communicate securely with your relationship team and advisory professionals." },
];

export default function ClientPortalContent() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  return (
    <main className="min-h-screen bg-white pb-28 lg:pb-40">
      <PageHero
        title="Client Portal"
        subtitle="Secure access to your account information, statements, and resources."
        page="default"
        image="/sliders/memento-media-2pPw5Glro5I.jpg"
      />

      <section className="py-28 lg:py-40">
        <div className="container mx-auto px-6 max-w-7xl">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-20">
            {/* Login Form */}
            <div className="lg:col-span-5">
              <div className="bg-[#F8F5F0] p-10 lg:p-12 border border-[#C9A227]/10 shadow-xl">
                <div className="flex items-center gap-4 mb-8">
                  <div className="w-14 h-14 bg-[#C9A227]/8 flex items-center justify-center">
                    <Lock size={24} className="text-[#C9A227]" />
                  </div>
                  <h2 className="text-xl lg:text-2xl font-heading font-bold text-[#1B4332]">Client Login</h2>
                </div>
                <form className="space-y-6" onSubmit={e => e.preventDefault()}>
                  <div>
                    <label className="block text-sm font-semibold text-[#1B4332] uppercase tracking-wider mb-3">Email Address</label>
                    <input
                      type="email"
                      value={email}
                      onChange={e => setEmail(e.target.value)}
                      placeholder="you@example.com"
                      className="w-full border border-[#1B4332]/15 bg-white py-5 px-6 text-base text-[#1B4332] placeholder:text-[#1B4332]/25 focus:outline-none focus:border-[#C9A227] transition-colors"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-[#1B4332] uppercase tracking-wider mb-3">Password</label>
                    <input
                      type="password"
                      value={password}
                      onChange={e => setPassword(e.target.value)}
                      placeholder="••••••••"
                      className="w-full border border-[#1B4332]/15 bg-white py-5 px-6 text-base text-[#1B4332] placeholder:text-[#1B4332]/25 focus:outline-none focus:border-[#C9A227] transition-colors"
                    />
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <label className="flex items-center gap-2 text-[#1B4332]/50 cursor-pointer">
                      <input type="checkbox" className="accent-[#C9A227] w-4 h-4" /> Remember me
                    </label>
                    <a href="#" className="text-[#C9A227] font-medium hover:underline">Forgot password?</a>
                  </div>
                  <button type="submit" className="w-full bg-[#C9A227] text-[#1B4332] py-5 font-heading font-bold text-sm uppercase tracking-wider hover:bg-[#1B4332] hover:text-white transition-all duration-300 shadow-lg shadow-[#C9A227]/15">
                    Sign In
                  </button>
                </form>
                <p className="text-[#1B4332]/35 text-sm text-center mt-6">Secured with 256-bit encryption</p>
              </div>
            </div>

            {/* Features + Register */}
            <div className="lg:col-span-7">
              <div className="flex items-center gap-4 mb-8">
                <div className="w-14 h-14 bg-[#C9A227]/8 flex items-center justify-center">
                  <User size={24} className="text-[#C9A227]" />
                </div>
                <h2 className="text-xl lg:text-2xl font-heading font-bold text-[#1B4332]">Portal Features</h2>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 mb-12">
                {portalFeatures.map((f, i) => (
                  <motion.div
                    key={f.title}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.08 }}
                    className="group bg-[#F8F5F0] p-8 border border-[#C9A227]/10 hover:border-[#C9A227]/30 hover:shadow-xl transition-all duration-500"
                  >
                    <div className="w-12 h-12 bg-[#C9A227]/8 flex items-center justify-center mb-5 group-hover:bg-[#C9A227]/15 transition-colors">
                      <f.icon size={22} className="text-[#C9A227]" strokeWidth={1.5} />
                    </div>
                    <h3 className="text-base font-heading font-semibold text-[#1B4332] mb-2 group-hover:text-[#C9A227] transition-colors">{f.title}</h3>
                    <p className="text-sm text-[#1B4332]/60 leading-relaxed">{f.desc}</p>
                  </motion.div>
                ))}
              </div>

              <div className="bg-[#1B4332] p-10 lg:p-12">
                <h3 className="text-xl font-heading font-bold text-white mb-4">Don&apos;t Have an Account?</h3>
                <p className="text-base text-white mb-8 leading-relaxed">
                  Registered clients gain access to secure messaging, real-time reporting, and a comprehensive document library. Contact your relationship team to set up your account.
                </p>
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-3 bg-[#C9A227] text-[#1B4332] px-9 py-5 font-heading font-bold text-sm uppercase tracking-wider hover:bg-white transition-all duration-300 shadow-lg shadow-[#C9A227]/15"
                >
                  Contact Your Team <ArrowRight size={16} />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
