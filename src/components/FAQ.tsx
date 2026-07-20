"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { JsonLd, faqSchema } from "@/lib/seo";

const faqs = [
  {
    id: "faq-1",
    question: "How quickly can Northwest Capital fund a loan or investment?",
    answer:
      "For well-structured opportunities with clear collateral or financials, we can fund in as little as 5–10 business days. More complex transactions with regulatory or multi-party requirements typically close within 30 days. Our streamlined decision-making process means you get answers faster than traditional institutions.",
  },
  {
    id: "faq-2",
    question: "What types of clients does Northwest Capital work with?",
    answer:
      "We serve a diverse client base including real estate developers, mid-market businesses, high-net-worth individuals, family offices, and institutional investors. Our typical borrower has $5M+ in annual revenue or $2M+ in investable assets, though we evaluate each opportunity on its merits.",
  },
  {
    id: "faq-3",
    question: "How does Northwest Capital differ from a traditional bank?",
    answer:
      "As a private capital firm, we operate without the constraints of traditional banking regulations and committee-based lending. This allows us to offer faster decisions, more flexible structures, and creative solutions for complex situations. We lend from our own balance sheet and maintain direct relationships with our clients — no bureaucracy, no hidden layers.",
  },
  {
    id: "faq-4",
    question: "What is the minimum loan or investment size?",
    answer:
      "Our typical transaction size ranges from $1M to $50M. For smaller capital needs, we may work with our network of partner lenders to find an appropriate solution. We encourage prospective clients to schedule a consultation to discuss their specific requirements.",
  },
  {
    id: "faq-5",
    question: "How do I get started with a consultation?",
    answer:
      "Simply visit our Contact page, fill in a brief overview of your financial objectives or capital needs, and our team will reach out within 24 hours to schedule a confidential, no-obligation consultation. Initial conversations are always complimentary.",
  },
  {
    id: "faq-6",
    question: "Does Northwest Capital provide ongoing wealth management services?",
    answer:
      "Yes. Our wealth management practice provides comprehensive financial planning, portfolio management, estate planning, and family office services. We serve clients on an ongoing basis with regular portfolio reviews, tax-aware strategies, and annual strategic planning sessions.",
  },
];

export default function FAQ() {
  const [openId, setOpenId] = useState<string | null>(null);
  const toggle = (id: string) => setOpenId((p) => (p === id ? null : id));

  return (
    <section className="py-28 lg:py-40 bg-white">
      <JsonLd data={faqSchema(faqs.map(f => ({ q: f.question, a: f.answer })))} />
      <div className="container mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-24">
          {/* Left — sticky header */}
          <div className="lg:col-span-4">
            <div className="lg:sticky lg:top-32">
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, ease: [0.25, 0.1, 0.25, 1] }}
              >
                {/* Eyebrow */}
                <div className="flex items-center gap-4 mb-6">
                  <div className="w-12 h-[2px] bg-[#C9A227]" />
                  <span className="text-[#C9A227] text-xs font-semibold tracking-[0.25em] uppercase">
                    Got Questions?
                  </span>
                </div>

                {/* Heading */}
                <h2
                  className="font-heading font-bold text-[#1B4332] leading-[1.1] mb-6"
                  style={{ fontSize: "clamp(2.25rem, 4.5vw, 3.75rem)" }}
                >
                  Frequently Asked Questions
                </h2>

                {/* Description */}
                <p className="text-base lg:text-lg text-[#1B4332]/60 leading-relaxed">
                  Everything you need to know about working with Northwest Capital. Can&apos;t find an answer?{" "}
                  <a
                    href="/contact"
                    className="text-[#C9A227] hover:underline font-medium transition-colors duration-200"
                  >
                    Get in touch.
                  </a>
                </p>
              </motion.div>
            </div>
          </div>

          {/* Right — accordion */}
          <div className="lg:col-span-8">
            <div className="divide-y divide-[#1B4332]/8">
              {faqs.map((faq, index) => (
                <motion.div
                  key={faq.id}
                  initial={{ opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.06, duration: 0.5, ease: [0.25, 0.1, 0.25, 1] }}
                >
                  {/* Question button */}
                  <button
                    id={`trigger-${faq.id}`}
                    aria-expanded={openId === faq.id}
                    aria-controls={faq.id}
                    onClick={() => toggle(faq.id)}
                    className="w-full flex items-center justify-between py-7 text-left group"
                  >
                    <span className="text-lg font-heading font-semibold text-[#1B4332] pr-8 group-hover:text-[#C9A227] transition-colors duration-200 leading-snug">
                      {faq.question}
                    </span>
                    <ChevronDown
                      size={20}
                      className={`text-[#C9A227] flex-shrink-0 transition-transform duration-300 ${
                        openId === faq.id ? "rotate-180" : ""
                      }`}
                      strokeWidth={1.5}
                    />
                  </button>

                  {/* Answer */}
                  <AnimatePresence initial={false}>
                    {openId === faq.id && (
                      <motion.div
                        id={faq.id}
                        role="region"
                        aria-labelledby={`trigger-${faq.id}`}
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.35, ease: [0.25, 0.1, 0.25, 1] }}
                        className="overflow-hidden"
                      >
                        <p className="pb-7 text-base text-[#1B4332]/60 leading-relaxed max-w-2xl">
                          {faq.answer}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
