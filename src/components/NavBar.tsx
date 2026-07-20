"use client";

import { useState, useRef, useEffect } from "react";
import Link from "next/link";
import { Menu, X, ChevronDown, ArrowRight } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import { SERVICES } from "@/lib/services-data";
import { PROJECTS, CATEGORIES } from "@/lib/projects-data";

const solutionsLinks = [
  { label: "All Solutions", href: "/services" },
  ...SERVICES.map(s => ({ label: s.title, href: `/services/${s.slug}` })),
];

const aboutLinks = [
  { label: "About Us", href: "/about" },
  { label: "Our Team", href: "/team" },
];

const portfolioLinks = [
  { label: "Portfolio Overview", href: "/projects" },
  ...CATEGORIES.map(cat => ({ label: cat, href: `/projects?category=${encodeURIComponent(cat)}` })),
];

export default function NavBar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [solutionsOpen, setSolutionsOpen] = useState(false);
  const [aboutOpen, setAboutOpen] = useState(false);
  const [portfolioOpen, setPortfolioOpen] = useState(false);
  const [mobileSolutionsOpen, setMobileSolutionsOpen] = useState(false);
  const [mobileAboutOpen, setMobileAboutOpen] = useState(false);
  const [mobilePortfolioOpen, setMobilePortfolioOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const solutionsRef = useRef<HTMLDivElement>(null);
  const aboutRef = useRef<HTMLDivElement>(null);
  const portfolioRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (solutionsRef.current && !solutionsRef.current.contains(e.target as Node)) setSolutionsOpen(false);
      if (aboutRef.current && !aboutRef.current.contains(e.target as Node)) setAboutOpen(false);
      if (portfolioRef.current && !portfolioRef.current.contains(e.target as Node)) setPortfolioOpen(false);
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  const buttonBase =
    "flex items-center gap-1.5 px-4 py-2.5 text-[0.9375rem] font-semibold tracking-wider text-[#0F2D1F]/80 hover:text-[#C9A227] hover:bg-[#C9A227]/5 transition-all duration-200 rounded-sm whitespace-nowrap cursor-pointer bg-transparent border-0";

  return (
    <>
      {/* ── Header ── */}
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 border-t border-[#C9A227]/50 ${
          scrolled
            ? "bg-white/80 backdrop-blur-xl shadow-[0_1px_4px_rgba(0,0,0,0.04)] border-b border-[#1B4332]/6"
            : "bg-transparent"
        }`}
      >
        <div className="container mx-auto flex items-center justify-between h-20 lg:h-24 px-4 sm:px-6">
          {/* Logo */}
          <Link href="/" aria-label="Northwest Capital Home" className="flex items-center shrink-0">
            <Image src="/logo.png" alt="Northwest Capital" width={200} height={60} className="object-contain h-14 w-auto" priority />
          </Link>

          {/* ── Desktop Nav ── */}
          <nav className="hidden lg:flex items-center gap-0.5">
            <NavLink href="/">Home</NavLink>

            {/* About dropdown */}
            <div ref={aboutRef} className="relative">
              <button
                onClick={() => {
                  setAboutOpen(p => !p);
                  setSolutionsOpen(false);
                  setPortfolioOpen(false);
                }}
                className={buttonBase}
                aria-expanded={aboutOpen}
              >
                About
                <ChevronDown size={12} className={`transition-transform duration-300 ${aboutOpen ? "rotate-180" : ""}`} />
              </button>
              <AnimatePresence>
                {aboutOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 8 }}
                    transition={{ duration: 0.25, ease: "easeOut" }}
                    className="absolute top-full left-0 mt-3 w-56 bg-white/95 backdrop-blur-xl border border-[#C9A227]/15 shadow-[0_20px_60px_rgba(0,0,0,0.07)] p-2 z-50"
                  >
                    {aboutLinks.map(l => (
                      <Link
                        key={l.href}
                        href={l.href}
                        onClick={() => setAboutOpen(false)}
                        className="block px-5 py-3.5 text-[0.8125rem] text-[#0F2D1F]/70 hover:text-[#C9A227] hover:bg-[#C9A227]/5 transition-all duration-200"
                      >
                        {l.label}
                      </Link>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Solutions dropdown */}
            <div ref={solutionsRef} className="relative">
              <button
                onClick={() => {
                  setSolutionsOpen(p => !p);
                  setAboutOpen(false);
                  setPortfolioOpen(false);
                }}
                className={buttonBase}
                aria-expanded={solutionsOpen}
              >
                Solutions
                <ChevronDown size={12} className={`transition-transform duration-300 ${solutionsOpen ? "rotate-180" : ""}`} />
              </button>
              <AnimatePresence>
                {solutionsOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 8 }}
                    transition={{ duration: 0.25, ease: "easeOut" }}
                    className="absolute top-full left-1/2 -translate-x-1/2 mt-3 w-[560px] bg-white/95 backdrop-blur-xl border border-[#C9A227]/15 shadow-[0_20px_60px_rgba(0,0,0,0.07)] p-5 z-50"
                  >
                    <div className="grid grid-cols-2 gap-1">
                      {SERVICES.map(s => (
                        <Link
                          key={s.slug}
                          href={`/services/${s.slug}`}
                          onClick={() => setSolutionsOpen(false)}
                          className="flex items-start gap-4 px-4 py-3.5 hover:bg-[#C9A227]/5 transition-all duration-200 group"
                        >
                          <div className="w-9 h-9 bg-[#C9A227]/10 flex items-center justify-center shrink-0 group-hover:bg-[#C9A227]/20 transition-colors duration-300">
                            <s.icon size={16} className="text-[#C9A227]" strokeWidth={1.5} />
                          </div>
                          <div className="min-w-0">
                            <p className="text-[0.8125rem] font-semibold text-[#0F2D1F] group-hover:text-[#C9A227] transition-colors duration-200">
                              {s.title}
                            </p>
                            <p className="text-[0.6875rem] text-[#0F2D1F]/40 mt-0.5 line-clamp-1">
                              {s.tagline}
                            </p>
                          </div>
                        </Link>
                      ))}
                    </div>
                    <div className="border-t border-[#C9A227]/15 mt-4 pt-4 px-4">
                      <Link
                        href="/services"
                        onClick={() => setSolutionsOpen(false)}
                        className="inline-flex items-center gap-2 text-[0.6875rem] font-heading font-semibold text-[#C9A227] uppercase tracking-widest hover:gap-3 transition-all duration-300"
                      >
                        View All Solutions
                        <ArrowRight size={12} />
                      </Link>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Portfolio dropdown */}
            <div ref={portfolioRef} className="relative">
              <button
                onClick={() => {
                  setPortfolioOpen(p => !p);
                  setAboutOpen(false);
                  setSolutionsOpen(false);
                }}
                className={buttonBase}
                aria-expanded={portfolioOpen}
              >
                Portfolio
                <ChevronDown size={12} className={`transition-transform duration-300 ${portfolioOpen ? "rotate-180" : ""}`} />
              </button>
              <AnimatePresence>
                {portfolioOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 8 }}
                    transition={{ duration: 0.25, ease: "easeOut" }}
                    className="absolute top-full left-0 mt-3 w-60 bg-white/95 backdrop-blur-xl border border-[#C9A227]/15 shadow-[0_20px_60px_rgba(0,0,0,0.07)] p-2 z-50"
                  >
                    <Link
                      href="/projects"
                      onClick={() => setPortfolioOpen(false)}
                      className="block px-5 py-3.5 text-[0.6875rem] font-heading font-semibold text-[#C9A227] uppercase tracking-widest border-b border-[#C9A227]/10 hover:bg-[#C9A227]/5 transition-all duration-200"
                    >
                      All Deals &rarr;
                    </Link>
                    {CATEGORIES.map(cat => (
                      <Link
                        key={cat}
                        href={`/projects?category=${encodeURIComponent(cat)}`}
                        onClick={() => setPortfolioOpen(false)}
                        className="block px-5 py-3.5 text-[0.8125rem] text-[#0F2D1F]/70 hover:text-[#C9A227] hover:bg-[#C9A227]/5 transition-all duration-200"
                      >
                        {cat}
                      </Link>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            <NavLink href="/locations">Offices</NavLink>
            <NavLink href="/contact">Contact</NavLink>
          </nav>

          {/* CTA + hamburger */}
          <div className="flex items-center gap-4">
            <Link
              href="/consultation"
              className="hidden lg:inline-flex items-center justify-center gap-2 bg-[#C9A227] text-[#081A10] font-heading uppercase tracking-wider px-8 py-3.5 text-base hover:bg-[#D4B44A] transition-all duration-300"
            >
              Schedule a Consultation
            </Link>
            <button
              onClick={() => setMobileOpen(true)}
              className="lg:hidden text-[#0F2D1F] hover:text-[#C9A227] transition-colors p-1"
              aria-label="Open menu"
            >
              <Menu size={24} />
            </button>
          </div>
        </div>
      </header>

      {/* ── Mobile Menu Overlay ── */}
      <AnimatePresence>
        {mobileOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="fixed inset-0 z-[55] bg-[#081A10]/40 backdrop-blur-sm lg:hidden"
              onClick={() => setMobileOpen(false)}
            />

            {/* Slide-in panel */}
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "tween", duration: 0.35, ease: [0.25, 0.1, 0.25, 1] }}
              className="fixed top-0 right-0 bottom-0 z-[60] w-full max-w-md bg-white flex flex-col overflow-y-auto border-l-[3px] border-[#C9A227] lg:hidden"
            >
              {/* Mobile header bar */}
              <div className="flex items-center justify-between h-20 px-6 border-b border-[#0F2D1F]/8 shrink-0">
                <Link href="/" aria-label="Northwest Capital Home">
                  <Image src="/logo.png" alt="Northwest Capital" width={180} height={54} className="object-contain h-12 w-auto" />
                </Link>
                <button
                  onClick={() => setMobileOpen(false)}
                  className="text-[#0F2D1F] hover:text-[#C9A227] transition-colors p-2"
                  aria-label="Close menu"
                >
                  <X size={24} />
                </button>
              </div>

              {/* Mobile nav items */}
              <div className="flex-1 px-6 py-6 space-y-0.5">
                <MobileLink href="/" onClick={() => setMobileOpen(false)}>
                  Home
                </MobileLink>

                {/* About accordion */}
                <div>
                  <MobileAccordionButton
                    onClick={() => setMobileAboutOpen(p => !p)}
                    open={mobileAboutOpen}
                    label="About"
                  />
                  <AnimatePresence>
                    {mobileAboutOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.25, ease: "easeInOut" }}
                        className="overflow-hidden"
                      >
                        <div className="pl-5 ml-2 border-l-2 border-[#C9A227]/25 py-2 space-y-0.5">
                          {aboutLinks.map(l => (
                            <MobileSubLink key={l.href} href={l.href} onClick={() => setMobileOpen(false)}>
                              {l.label}
                            </MobileSubLink>
                          ))}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>

                {/* Solutions accordion */}
                <div>
                  <MobileAccordionButton
                    onClick={() => setMobileSolutionsOpen(p => !p)}
                    open={mobileSolutionsOpen}
                    label="Solutions"
                  />
                  <AnimatePresence>
                    {mobileSolutionsOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.25, ease: "easeInOut" }}
                        className="overflow-hidden"
                      >
                        <div className="pl-5 ml-2 border-l-2 border-[#C9A227]/25 py-2 space-y-0.5">
                          <Link
                            href="/services"
                            onClick={() => setMobileOpen(false)}
                            className="block py-3 text-[0.8125rem] font-heading font-semibold text-[#C9A227] uppercase tracking-wider hover:text-[#D4B44A] transition-colors duration-200"
                          >
                            All Solutions
                          </Link>
                          {SERVICES.map(s => (
                            <MobileSubLink key={s.slug} href={`/services/${s.slug}`} onClick={() => setMobileOpen(false)}>
                              {s.title}
                            </MobileSubLink>
                          ))}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>

                {/* Portfolio accordion */}
                <div>
                  <MobileAccordionButton
                    onClick={() => setMobilePortfolioOpen(p => !p)}
                    open={mobilePortfolioOpen}
                    label="Portfolio"
                  />
                  <AnimatePresence>
                    {mobilePortfolioOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.25, ease: "easeInOut" }}
                        className="overflow-hidden"
                      >
                        <div className="pl-5 ml-2 border-l-2 border-[#C9A227]/25 py-2 space-y-0.5">
                          <Link
                            href="/projects"
                            onClick={() => setMobileOpen(false)}
                            className="block py-3 text-[0.8125rem] font-heading font-semibold text-[#C9A227] uppercase tracking-wider hover:text-[#D4B44A] transition-colors duration-200"
                          >
                            All Deals
                          </Link>
                          {CATEGORIES.map(cat => (
                            <MobileSubLink
                              key={cat}
                              href={`/projects?category=${encodeURIComponent(cat)}`}
                              onClick={() => setMobileOpen(false)}
                            >
                              {cat}
                            </MobileSubLink>
                          ))}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>

                <MobileLink href="/locations" onClick={() => setMobileOpen(false)}>
                  Offices
                </MobileLink>
                <MobileLink href="/contact" onClick={() => setMobileOpen(false)}>
                  Contact
                </MobileLink>
              </div>

              {/* Mobile footer */}
              <div className="px-6 pb-10 shrink-0 space-y-4">
                <Link
                  href="/consultation"
                  onClick={() => setMobileOpen(false)}
                  className="block w-full text-center bg-[#C9A227] text-[#081A10] font-heading font-semibold uppercase tracking-wider py-4 text-sm hover:bg-[#D4B44A] transition-all duration-300"
                >
                  Schedule a Consultation
                </Link>
                <div className="flex items-center justify-center gap-4 text-[0.75rem] text-[#0F2D1F]/40">
                    <a href="tel:+622102512533" className="hover:text-[#C9A227] transition-colors duration-200">
                      (021) 02512533
                  </a>
                  <span className="text-[#C9A227]/30">&middot;</span>
                  <a href="mailto:info@northwestcapital.com" className="hover:text-[#C9A227] transition-colors duration-200">
                    Email Us
                  </a>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}

/* ── Helper Components ── */

function NavLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <Link
      href={href}
      className="px-4 py-2.5 text-[0.9375rem] font-semibold tracking-wider text-[#0F2D1F]/80 hover:text-[#C9A227] hover:bg-[#C9A227]/5 transition-all duration-200 rounded-sm whitespace-nowrap"
    >
      {children}
    </Link>
  );
}

function MobileAccordionButton({
  onClick,
  open,
  label,
}: {
  onClick: () => void;
  open: boolean;
  label: string;
}) {
  return (
    <button
      onClick={onClick}
      className="flex items-center justify-between w-full py-5 text-left font-heading font-semibold text-xl text-[#0F2D1F] border-b border-[#0F2D1F]/6 hover:text-[#C9A227] transition-colors duration-200 bg-transparent cursor-pointer"
    >
      {label}
      <ChevronDown
        size={18}
        className={`transition-transform duration-300 text-[#C9A227] ${open ? "rotate-180" : ""}`}
      />
    </button>
  );
}

function MobileSubLink({
  href,
  onClick,
  children,
}: {
  href: string;
  onClick: () => void;
  children: React.ReactNode;
}) {
  return (
    <Link
      href={href}
      onClick={onClick}
      className="block py-3.5 text-base text-[#0F2D1F]/60 hover:text-[#C9A227] transition-colors duration-200"
    >
      {children}
    </Link>
  );
}

function MobileLink({
  href,
  onClick,
  children,
}: {
  href: string;
  onClick: () => void;
  children: React.ReactNode;
}) {
  return (
    <Link
      href={href}
      onClick={onClick}
      className="flex items-center justify-between w-full py-5 font-heading font-semibold text-xl text-[#0F2D1F] border-b border-[#0F2D1F]/6 hover:text-[#C9A227] transition-colors duration-200"
    >
      {children}
    </Link>
  );
}
