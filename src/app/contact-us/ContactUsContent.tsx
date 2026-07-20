"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Mail, Phone, MapPin, Clock, Send, Loader2 } from "lucide-react";
import PageHero from "@/components/PageHero";

const contactDetails = [
  {
    icon: Phone,
    label: "Phone",
    value: "(021) 02512533",
    href: "tel:+622102512533",
  },
  {
    icon: Mail,
    label: "Email",
    value: "info@northwestcapital.com",
    href: "mailto:info@northwestcapital.com",
  },
  {
    icon: MapPin,
    label: "Office",
    value: "Jl.Raden Patah No.120, Baloi Indah, Kec. Lubuk Baja, Kota Batam FZE 29444, Indonesia",
    href: undefined,
  },
  {
    icon: Clock,
    label: "Business Hours",
    value: "Mon – Fri: 8am – 6pm WIB",
    href: undefined,
  },
];

export default function ContactUsContent() {
  const [form, setForm] = useState({ name: "", email: "", phone: "", message: "" });
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    setForm(p => ({ ...p, [e.target.name]: e.target.value }));

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.message) return;
    setSending(true);

    const number = "622102512533";
    const msg = `Hello Northwest Capital!\n\n*Name:* ${form.name}\n*Email:* ${form.email}${form.phone ? `\n*Phone:* ${form.phone}` : ""}\n\n*Message:*\n${form.message}`;
    window.open(`https://wa.me/${number}?text=${encodeURIComponent(msg)}`, "_blank");

    setSending(false);
    setSent(true);
  };

  const valid = form.name.trim() && form.email.trim() && form.message.trim();

  return (
    <main className="min-h-screen bg-white pb-0">
      <PageHero
        title="Contact Us"
        subtitle="We'd like to hear about your financial objectives. Send us a message or give us a call."
        page="contact"
      />

      {/* Main content */}
      <section className="py-28 lg:py-40">
        <div className="container mx-auto px-6 max-w-7xl">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-20">
            {/* Left: info + consultation CTA */}
            <div className="lg:col-span-4 space-y-12">
              <div>
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-10 h-[3px] bg-[#C9A227]" />
                  <span className="text-[#C9A227] text-sm font-semibold tracking-[0.2em] uppercase">
                    Get In Touch
                  </span>
                </div>
                <h2 className="text-[clamp(1.75rem,3vw,2.25rem)] font-heading font-bold text-[#1B4332] leading-[1.15] mb-5">
                  We&apos;re here to discuss your financial needs
                </h2>
                <p className="text-base lg:text-lg text-[#1B4332]/60 leading-relaxed">
                  Have a question, need capital, or want to learn more about our services? Fill in the form and we&apos;ll get back to you within 24 hours.
                </p>
              </div>

              {/* Contact details */}
              <ul className="space-y-7">
                {contactDetails.map(({ icon: Icon, label, value, href }) => (
                  <li key={label} className="flex items-start gap-5">
                    <div className="w-14 h-14 bg-[#C9A227]/8 flex items-center justify-center shrink-0">
                      <Icon size={22} className="text-[#C9A227]" strokeWidth={1.5} />
                    </div>
                    <div className="pt-1">
                      <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[#1B4332]/40 mb-1">
                        {label}
                      </p>
                      {href ? (
                        <a
                          href={href}
                          className="text-base font-medium text-[#1B4332] hover:text-[#C9A227] transition-colors"
                        >
                          {value}
                        </a>
                      ) : (
                        <p className="text-base font-medium text-[#1B4332]">{value}</p>
                      )}
                    </div>
                  </li>
                ))}
              </ul>

              {/* Divider */}
              <div className="h-px bg-[#1B4332]/8" />

              {/* CTA */}
              <div className="bg-[#F8F5F0] border border-[#C9A227]/15 p-8 lg:p-10">
                <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[#C9A227] mb-4">
                  Ready to get started?
                </p>
                <h3 className="text-xl font-heading font-bold text-[#1B4332] mb-3 leading-snug">
                  Send Us a Message
                </h3>
                <p className="text-base text-[#1B4332]/60 mb-7 leading-relaxed">
                  Fill out the form and our team will get back to you within 24 hours.
                </p>
              </div>
            </div>

            {/* Right: form */}
            <div className="lg:col-span-8">
              {sent ? (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="flex flex-col items-center justify-center h-full py-20 text-center"
                >
                  <div className="w-20 h-20 bg-[#C9A227]/10 flex items-center justify-center mb-8 rounded-full">
                    <Send size={32} className="text-[#C9A227]" strokeWidth={1.5} />
                  </div>
                  <h3 className="text-[clamp(1.75rem,3vw,2.25rem)] font-heading font-bold text-[#1B4332] mb-4">
                    Message Sent!
                  </h3>
                  <p className="text-base text-[#1B4332]/60 max-w-sm leading-relaxed mb-10">
                    Thank you for reaching out. Our team will be in touch within 24 hours.
                  </p>
                  <button
                    onClick={() => {
                      setSent(false);
                      setForm({ name: "", email: "", phone: "", message: "" });
                    }}
                    className="text-[#C9A227] text-base font-semibold hover:underline"
                  >
                    Send another message
                  </button>
                </motion.div>
              ) : (
                <motion.form
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  onSubmit={handleSubmit}
                  className="space-y-7"
                >
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-7">
                    <Field
                      label="Full Name *"
                      name="name"
                      type="text"
                      placeholder="Your name"
                      value={form.name}
                      onChange={handleChange}
                    />
                    <Field
                      label="Email Address *"
                      name="email"
                      type="email"
                      placeholder="you@example.com"
                      value={form.email}
                      onChange={handleChange}
                    />
                  </div>
                  <Field
                    label="Phone Number"
                    name="phone"
                    type="tel"
                    placeholder="+1 (555) 000-0000"
                    value={form.phone}
                    onChange={handleChange}
                  />
                  <div>
                    <label className="block text-sm font-semibold text-[#1B4332] uppercase tracking-wider mb-3">
                      Message *
                    </label>
                    <textarea
                      name="message"
                      rows={6}
                      placeholder="Tell us about your capital needs or financial objectives…"
                      value={form.message}
                      onChange={handleChange}
                      required
                      className="w-full border border-[#1B4332]/15 bg-white py-5 px-6 text-base text-[#1B4332] placeholder:text-[#1B4332]/25 focus:outline-none focus:border-[#C9A227] transition-colors resize-none leading-relaxed"
                    />
                  </div>

                  <div className="flex items-center gap-6 pt-2">
                    <button
                      type="submit"
                      disabled={!valid || sending}
                      className="inline-flex items-center gap-3 bg-[#C9A227] text-[#1B4332] px-10 py-5 font-heading font-bold text-sm uppercase tracking-wider hover:bg-[#1B4332] hover:text-white transition-all duration-300 disabled:opacity-40 disabled:cursor-not-allowed shadow-lg shadow-[#C9A227]/15"
                    >
                      {sending ? (
                        <>
                          <Loader2 size={18} className="animate-spin" /> Sending…
                        </>
                      ) : (
                        <>
                          <Send size={18} /> Send Message
                        </>
                      )}
                    </button>
                    <p className="text-[#1B4332]/40 text-sm">We reply within 24 hours</p>
                  </div>
                </motion.form>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Map placeholder */}
      <div className="w-full h-80 bg-[#F8F5F0] border-t border-[#1B4332]/8 flex items-center justify-center">
        <div className="text-center">
          <MapPin size={36} className="text-[#C9A227]/30 mx-auto mb-4" strokeWidth={1} />
          <p className="text-[#1B4332]/35 text-sm">Map coming soon — Batam, Indonesia</p>
        </div>
      </div>
    </main>
  );
}

function Field({
  label,
  name,
  type,
  placeholder,
  value,
  onChange,
}: {
  label: string;
  name: string;
  type: string;
  placeholder: string;
  value: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
}) {
  return (
    <div>
      <label
        htmlFor={name}
        className="block text-sm font-semibold text-[#1B4332] uppercase tracking-wider mb-3"
      >
        {label}
      </label>
      <input
        id={name}
        name={name}
        type={type}
        placeholder={placeholder}
        value={value}
        onChange={onChange}
        className="w-full border border-[#1B4332]/15 bg-white py-5 px-6 text-base text-[#1B4332] placeholder:text-[#1B4332]/25 focus:outline-none focus:border-[#C9A227] transition-colors"
      />
    </div>
  );
}
