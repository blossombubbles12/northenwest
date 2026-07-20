"use client";

import { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowRight,
  ArrowLeft,
  Landmark,
  Building2,
  TrendingUp,
  ShieldCheck,
  Scale,
  Handshake,
  Building,
  Wrench,
  Layers,
  PackageCheck,
  Calendar,
  Clock,
  Briefcase,
  CheckCircle2,
  Loader2,
  X,
  Camera,
} from "lucide-react";
import { createInquiry } from "@/app/actions";
import { uploadToCloudinary } from "@/lib/cloudinary";
import Link from "next/link";

const steps = [
  "Intro",
  "ServiceType",
  "Scope",
  "Timeline",
  "Budget",
  "Inspiration",
  "Contact",
  "Success",
];

const serviceTypes = [
  { id: "Private Lending", label: "Private Lending", icon: Landmark, desc: "Bridge loans, structured credit, and private capital" },
  { id: "Commercial Real Estate", label: "Commercial Real Estate", icon: Building2, desc: "Acquisition, development, and bridge financing" },
  { id: "Business Capital", label: "Business Capital & Growth", icon: TrendingUp, desc: "Growth capital, M&A, and recapitalization" },
  { id: "Wealth Management", label: "Wealth Management", icon: ShieldCheck, desc: "Portfolio management, estate, and legacy planning" },
  { id: "Investment Advisory", label: "Investment Advisory", icon: Handshake, desc: "OCIO, manager selection, and direct investing" },
  { id: "Asset-Based Lending", label: "Asset-Based Lending", icon: Scale, desc: "Receivables, inventory, and equipment financing" },
];

const scopeOptions = [
  { id: "New Financing", label: "New Financing", icon: Building },
  { id: "Refinance", label: "Refinance", icon: Wrench },
  { id: "Restructuring", label: "Restructuring", icon: Layers },
  { id: "Full Advisory", label: "Full Advisory", icon: PackageCheck },
];

const timelines = [
  { id: "Urgent", label: "Urgent", icon: Clock, desc: "Within the next month" },
  { id: "Near-term", label: "Near-term", icon: Calendar, desc: "1–3 months" },
  { id: "Exploring", label: "Exploring", icon: Briefcase, desc: "Just gathering information" },
];

const budgets = [
  { id: "Under $1M", label: "Under $1M", desc: "Smaller capital requirement" },
  { id: "$1M–$10M", label: "$1M – $10M", desc: "Mid-market opportunity" },
  { id: "$10M–$50M", label: "$10M – $50M", desc: "Significant capital need" },
  { id: "$50M+", label: "$50M+", desc: "Large-scale transaction" },
];

export default function ConsultationContent() {
  const [currentStep, setCurrentStep] = useState(0);
  const [formData, setFormData] = useState({
    projectType: "",
    mood: "",
    timeline: "",
    budget: "",
    inspiration: null as any,
    name: "",
    email: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [uploading, setUploading] = useState(false);

  const nextStep = () => setCurrentStep(prev => Math.min(prev + 1, steps.length - 1));
  const prevStep = () => setCurrentStep(prev => Math.max(prev - 1, 0));

  const handleInspirationUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    try {
      const result = await uploadToCloudinary(file);
      setFormData(prev => ({ ...prev, inspiration: { url: result.secure_url, publicId: result.public_id } }));
    } catch (error) {
      console.error("Upload failed", error);
      alert("Image upload failed");
    } finally {
      setUploading(false);
    }
  };

  const handleSubmit = async () => {
    setIsSubmitting(true);
    try {
      const result = await createInquiry(formData);
      if (result.success) {
        const number = "622102512533";
        const message = `Hello Northwest Capital! I'd like to discuss a potential engagement.\n\n*Details:*\n- *Name:* ${formData.name}\n- *Contact:* ${formData.email}\n- *Service Type:* ${formData.projectType}\n- *Scope:* ${formData.mood}\n- *Timeline:* ${formData.timeline}\n- *Budget:* ${formData.budget}\n${formData.inspiration ? `- *Reference:* ${formData.inspiration.url}` : ""}\n\nLooking forward to discussing this with you!`;
        const encodedMessage = encodeURIComponent(message);
        window.open(`https://wa.me/${number}?text=${encodedMessage}`, "_blank");
        nextStep();
      } else {
        alert("Submission failed. Please try again.");
      }
    } catch (error) {
      console.error("Submission error", error);
    } finally {
      setIsSubmitting(false);
    }
  };

  const progress = (currentStep / (steps.length - 2)) * 100;

  return (
    <main className="min-h-screen bg-[#0F2D1F] text-white flex flex-col relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-[0.02] pointer-events-none">
        <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id="grid" width="80" height="80" patternUnits="userSpaceOnUse">
              <path d="M 80 0 L 0 0 0 80" fill="none" stroke="white" strokeWidth="0.5" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#grid)" />
        </svg>
      </div>

      {/* Progress Bar */}
      {currentStep > 0 && currentStep < steps.length - 1 && (
        <div className="fixed top-0 left-0 w-full h-[2px] bg-white/[0.04] z-50">
          <motion.div
            className="h-full bg-[#C9A227]"
            initial={{ width: 0 }}
            animate={{ width: `${progress}%` }}
          />
        </div>
      )}

      {/* Back Button */}
      {currentStep > 0 && currentStep < steps.length - 1 && (
        <div className="fixed bottom-10 left-0 right-0 z-50 px-6">
          <div className="container mx-auto max-w-5xl flex justify-between items-center">
            <button
              onClick={prevStep}
              className="flex items-center gap-2 text-white/30 hover:text-[#C9A227] transition-colors text-sm uppercase tracking-[0.25em] font-medium"
            >
              <ArrowLeft size={18} /> Back
            </button>
          </div>
        </div>
      )}

      <div className="flex-1 flex items-center justify-center p-8 pt-20 pb-28 relative z-10">
        <div className="container mx-auto max-w-5xl">
          <AnimatePresence mode="wait">
            {/* Step 0 — Intro */}
            {currentStep === 0 && (
              <motion.div key="step-0" initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -40 }} className="text-center">
                <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: "spring", stiffness: 200, damping: 18 }} className="w-24 h-24 bg-[#C9A227]/10 flex items-center justify-center mx-auto mb-10 rounded-full">
                  <Landmark className="text-[#C9A227]" size={44} />
                </motion.div>
                <h1 className="text-[clamp(2.25rem,5vw,4rem)] font-heading font-bold text-white mb-8 leading-[1.1]">Schedule a Confidential Consultation</h1>
                <p className="text-base lg:text-lg text-white mb-14 max-w-2xl mx-auto leading-relaxed">
                  Tell us about your capital needs or financial goals and we&apos;ll get back to you within 24 hours to discuss how Northwest Capital can help.
                </p>
                <button onClick={nextStep} className="bg-[#C9A227] text-[#0F2D1F] px-14 py-5 font-bold uppercase tracking-[0.2em] text-sm hover:bg-[#D4B44A] transition-all transform hover:scale-105 active:scale-95 shadow-2xl shadow-[#C9A227]/20">
                  Get Started
                </button>
              </motion.div>
            )}

            {/* Step 1 — Service Type */}
            {currentStep === 1 && (
              <motion.div key="step-1" initial={{ opacity: 0, x: 60 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -60 }} className="w-full">
                <p className="text-[#C9A227] font-bold uppercase tracking-[0.3em] text-sm mb-6 text-center">Step 01</p>
                <h2 className="text-[clamp(2rem,4vw,3rem)] font-heading font-bold text-white text-center mb-14 leading-[1.15]">What type of service are you interested in?</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {serviceTypes.map((type) => (
                    <button key={type.id} onClick={() => { setFormData({ ...formData, projectType: type.id }); nextStep(); }}
                      className={`group p-8 lg:p-10 border text-left transition-all duration-500 hover:border-[#C9A227] hover:bg-[#C9A227]/[0.04] ${formData.projectType === type.id ? "bg-[#C9A227] border-[#C9A227]" : "bg-white/[0.03] border-white/[0.08]"}`}>
                      <type.icon size={32} className={`mb-6 ${formData.projectType === type.id ? "text-[#0F2D1F]" : "text-[#C9A227]"}`} />
                      <h3 className={`text-lg font-heading font-semibold mb-2 ${formData.projectType === type.id ? "text-[#0F2D1F]" : "text-white"}`}>{type.label}</h3>
                      <p className={`text-sm leading-relaxed ${formData.projectType === type.id ? "text-[#0F2D1F]/60" : "text-white/35"}`}>{type.desc}</p>
                    </button>
                  ))}
                </div>
              </motion.div>
            )}

            {/* Step 2 — Scope */}
            {currentStep === 2 && (
              <motion.div key="step-2" initial={{ opacity: 0, x: 60 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -60 }} className="w-full">
                <p className="text-[#C9A227] font-bold uppercase tracking-[0.3em] text-sm mb-6 text-center">Step 02</p>
                <h2 className="text-[clamp(2rem,4vw,3rem)] font-heading font-bold text-white text-center mb-14 leading-[1.15]">What best describes your needs?</h2>
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
                  {scopeOptions.map((scope) => (
                    <button key={scope.id} onClick={() => { setFormData({ ...formData, mood: scope.id }); nextStep(); }}
                      className={`group p-10 border text-center transition-all duration-500 h-56 flex flex-col items-center justify-center gap-5 ${formData.mood === scope.id ? "bg-white text-[#0F2D1F] border-white shadow-2xl shadow-white/10" : "bg-white/[0.03] border-white/[0.08] hover:border-[#C9A227]/40 hover:bg-white/[0.05]"}`}>
                      <scope.icon size={36} className={`${formData.mood === scope.id ? "text-[#C9A227]" : "text-[#C9A227]/30 group-hover:text-[#C9A227]/60 transition-colors"}`} />
                      <span className="text-sm font-heading font-bold uppercase tracking-widest leading-tight">{scope.label}</span>
                    </button>
                  ))}
                </div>
              </motion.div>
            )}

            {/* Step 3 — Timeline */}
            {currentStep === 3 && (
              <motion.div key="step-3" initial={{ opacity: 0, x: 60 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -60 }} className="w-full">
                <p className="text-[#C9A227] font-bold uppercase tracking-[0.3em] text-sm mb-6 text-center">Step 03</p>
                <h2 className="text-[clamp(2rem,4vw,3rem)] font-heading font-bold text-white text-center mb-14 leading-[1.15]">When are you looking to move forward?</h2>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  {timelines.map((time) => (
                    <button key={time.id} onClick={() => { setFormData({ ...formData, timeline: time.id }); nextStep(); }}
                      className={`p-10 border transition-all duration-500 text-center flex flex-col items-center gap-7 ${formData.timeline === time.id ? "bg-[#C9A227] border-[#C9A227] text-[#0F2D1F] shadow-2xl shadow-[#C9A227]/25" : "bg-white/[0.03] border-white/[0.08] hover:border-[#C9A227]/30 hover:bg-white/[0.05]"}`}>
                      <div className={`p-5 ${formData.timeline === time.id ? "bg-[#0F2D1F]/10" : "bg-[#C9A227]/10"}`}>
                        <time.icon size={34} className={formData.timeline === time.id ? "text-[#0F2D1F]" : "text-[#C9A227]"} />
                      </div>
                      <div>
                        <h3 className="text-xl font-heading font-semibold mb-2">{time.label}</h3>
                        <p className={`text-sm leading-relaxed ${formData.timeline === time.id ? "text-[#0F2D1F]/60" : "text-white/35"}`}>{time.desc}</p>
                      </div>
                    </button>
                  ))}
                </div>
              </motion.div>
            )}

            {/* Step 4 — Budget */}
            {currentStep === 4 && (
              <motion.div key="step-4" initial={{ opacity: 0, x: 60 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -60 }} className="w-full">
                <p className="text-[#C9A227] font-bold uppercase tracking-[0.3em] text-sm mb-6 text-center">Step 04</p>
                <h2 className="text-[clamp(2rem,4vw,3rem)] font-heading font-bold text-white text-center mb-14 leading-[1.15]">What is the approximate size of your capital need?</h2>
                <div className="space-y-5 max-w-2xl mx-auto">
                  {budgets.map((budget) => (
                    <button key={budget.id} onClick={() => { setFormData({ ...formData, budget: budget.id }); nextStep(); }}
                      className={`w-full p-8 lg:p-10 border text-left flex items-center justify-between transition-all duration-500 group ${formData.budget === budget.id ? "bg-white text-[#0F2D1F] border-white shadow-lg" : "bg-white/[0.03] border-white/[0.08] hover:border-[#C9A227]/40 hover:bg-white/[0.05]"}`}>
                      <div>
                        <h3 className="text-xl font-heading font-semibold mb-1">{budget.label}</h3>
                        <p className={`text-sm leading-relaxed ${formData.budget === budget.id ? "text-[#0F2D1F]/60" : "text-white/35"}`}>{budget.desc}</p>
                      </div>
                      <ArrowRight size={26} className={`transition-transform duration-500 group-hover:translate-x-2 ${formData.budget === budget.id ? "text-[#C9A227]" : "text-white/15"}`} />
                    </button>
                  ))}
                </div>
              </motion.div>
            )}

            {/* Step 5 — Inspiration */}
            {currentStep === 5 && (
              <motion.div key="step-5" initial={{ opacity: 0, x: 60 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -60 }} className="w-full text-center">
                <p className="text-[#C9A227] font-bold uppercase tracking-[0.3em] text-sm mb-6">Step 05</p>
                <h2 className="text-[clamp(2rem,4vw,3rem)] font-heading font-bold text-white mb-8 leading-[1.15]">Share a reference or supporting document.</h2>
                <p className="text-base text-white mb-14 max-w-md mx-auto leading-relaxed">Upload a document or image that provides context for your request. (Optional)</p>
                <div className="relative max-w-xl mx-auto">
                  {formData.inspiration ? (
                    <div className="relative h-96 overflow-hidden border border-[#C9A227] shadow-2xl shadow-[#C9A227]/10">
                      <Image src={formData.inspiration.url} alt="Reference" fill className="object-cover" sizes="(max-width: 576px) 100vw, 576px" />
                      <button onClick={() => setFormData({ ...formData, inspiration: null })} className="absolute top-5 right-5 bg-[#0F2D1F]/90 p-3 text-white hover:bg-[#C9A227] hover:text-[#0F2D1F] transition-colors">
                        <X size={22} />
                      </button>
                    </div>
                  ) : (
                    <label className={`block border-2 border-dashed p-28 cursor-pointer transition-all duration-500 ${uploading ? "opacity-50 cursor-wait border-white/10" : "border-white/15 hover:border-[#C9A227]/40 hover:bg-white/[0.03]"}`}>
                      <input type="file" className="hidden" accept="image/*,application/pdf" onChange={handleInspirationUpload} disabled={uploading} />
                      <div className="flex flex-col items-center">
                        {uploading ? <Loader2 className="animate-spin text-[#C9A227] mb-5" size={52} /> : <Camera className="text-[#C9A227] mb-5" size={52} />}
                        <p className="text-white text-lg mb-3">{uploading ? "Uploading..." : "Upload File"}</p>
                        <p className="text-white/30 text-sm">JPG, PNG, PDF</p>
                      </div>
                    </label>
                  )}
                </div>
                <button onClick={nextStep} disabled={uploading} className="mt-14 text-white/30 hover:text-[#C9A227] uppercase tracking-[0.25em] text-sm transition-colors disabled:opacity-0">
                  Skip this step
                </button>
                {formData.inspiration && (
                  <div className="mt-10 flex justify-center">
                    <button onClick={nextStep} className="bg-[#C9A227] text-[#0F2D1F] px-12 py-5 font-bold uppercase tracking-widest text-sm hover:bg-[#D4B44A] transition-all shadow-lg shadow-[#C9A227]/20">Next</button>
                  </div>
                )}
              </motion.div>
            )}

            {/* Step 6 — Contact */}
            {currentStep === 6 && (
              <motion.div key="step-6" initial={{ opacity: 0, x: 60 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -60 }} className="w-full text-center">
                <p className="text-[#C9A227] font-bold uppercase tracking-[0.3em] text-sm mb-6">Step 06</p>
                <h2 className="text-[clamp(2rem,4vw,3rem)] font-heading font-bold text-white mb-14 leading-[1.15]">How can we reach you?</h2>
                <div className="max-w-lg mx-auto space-y-8">
                  <div className="relative">
                    <label className="block text-sm font-semibold text-white uppercase tracking-wider mb-3 text-left">Your Name</label>
                    <input
                      type="text"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full bg-white/[0.04] border border-white/[0.08] py-5 px-6 text-base font-heading text-white focus:border-[#C9A227] focus:outline-none focus:bg-white/[0.06] transition-all placeholder:text-white/15"
                      placeholder="Enter your full name"
                    />
                  </div>
                  <div className="relative">
                    <label className="block text-sm font-semibold text-white uppercase tracking-wider mb-3 text-left">Your Email</label>
                    <input
                      type="email"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full bg-white/[0.04] border border-white/[0.08] py-5 px-6 text-base font-heading text-white focus:border-[#C9A227] focus:outline-none focus:bg-white/[0.06] transition-all placeholder:text-white/15"
                      placeholder="you@example.com"
                    />
                  </div>

                  <div className="pt-10 flex justify-center">
                    <button
                      onClick={handleSubmit}
                      disabled={!formData.name.trim() || !formData.email.trim() || isSubmitting}
                      className="bg-[#C9A227] text-[#0F2D1F] px-14 py-5 font-bold uppercase tracking-widest text-sm hover:bg-[#D4B44A] transition-all disabled:opacity-40 disabled:cursor-not-allowed shadow-xl shadow-[#C9A227]/20"
                    >
                      {isSubmitting ? (
                        <span className="flex items-center gap-3"><Loader2 className="animate-spin" size={22} /> Submitting...</span>
                      ) : (
                        <span className="flex items-center gap-3">Submit <CheckCircle2 size={22} /></span>
                      )}
                    </button>
                  </div>
                </div>
              </motion.div>
            )}

            {/* Step 7 — Success */}
            {currentStep === 7 && (
              <motion.div key="step-7" initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.95 }} className="text-center">
                <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: "spring", stiffness: 200, damping: 18 }} className="w-28 h-28 bg-[#C9A227] rounded-full flex items-center justify-center mx-auto mb-10 shadow-2xl shadow-[#C9A227]/30">
                  <CheckCircle2 size={52} className="text-[#0F2D1F]" />
                </motion.div>
                <h1 className="text-[clamp(2.25rem,5vw,4rem)] font-heading font-bold text-white mb-8 leading-[1.1]">Thank You</h1>
                <p className="text-base lg:text-lg text-white mb-10 max-w-lg mx-auto leading-relaxed">
                  Your submission has been received. A member of our team will reach out within 24 hours to discuss your needs.
                </p>
                <div className="flex flex-col sm:flex-row items-center justify-center gap-5">
                  <Link href="/" className="inline-flex items-center gap-2 bg-[#C9A227] text-[#0F2D1F] px-10 py-5 font-bold uppercase tracking-widest text-sm hover:bg-[#D4B44A] transition-all shadow-lg shadow-[#C9A227]/20">
                    Return Home
                  </Link>
                  <Link href="/services" className="inline-flex items-center gap-2 text-white hover:text-[#C9A227] text-sm uppercase tracking-widest transition-colors">
                    Explore Our Solutions <ArrowRight size={16} />
                  </Link>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </main>
  );
}
