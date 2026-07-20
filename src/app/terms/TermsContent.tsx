"use client";

import PageHero from "@/components/PageHero";

export default function TermsContent() {
    return (
        <main className="min-h-screen bg-white">
            <PageHero title="Terms of Service" page="terms" />
            <div className="container mx-auto px-6 lg:px-12 py-20 lg:py-28 max-w-3xl space-y-12 text-[#1B4332]/60 leading-relaxed">

                <section className="border-l-[3px] border-[#C9A227] pl-8">
                    <h2 className="text-2xl font-heading font-bold text-[#1B4332] mb-4">1. Engagement</h2>
                    <p className="text-base lg:text-lg">By accessing or using the Northwest Capital website and services, you agree to be bound by these Terms of Service. Our services include private lending, commercial real estate financing, business capital, wealth management, investment advisory, and asset-based lending solutions.</p>
                </section>

                <section>
                    <h2 className="text-xl font-heading font-bold text-[#1B4332] mb-4">2. Our Process</h2>
                    <p className="text-base lg:text-lg">All engagements are subject to a thorough due diligence process and formal written agreement. Our engagement process is collaborative and transparent, with all terms clearly documented before any capital is deployed.</p>
                </section>

                <section>
                    <h2 className="text-xl font-heading font-bold text-[#1B4332] mb-4">3. Confidentiality</h2>
                    <p className="text-base lg:text-lg">All client information, business plans, financial statements, and personal data shared with Northwest Capital are treated as strictly confidential. We maintain rigorous data protection protocols to safeguard your information.</p>
                </section>

                <section>
                    <h2 className="text-xl font-heading font-bold text-[#1B4332] mb-4">4. Engagement Terms</h2>
                    <p className="text-base lg:text-lg">All engagements are subject to a formal written agreement outlining scope, timeline, fees, and terms. Any changes to the agreed scope must be documented and may affect timelines and costs.</p>
                </section>

                <section>
                    <h2 className="text-xl font-heading font-bold text-[#1B4332] mb-4">5. Limitation of Liability</h2>
                    <p className="text-base lg:text-lg">Northwest Capital is not liable for delays or damages caused by circumstances beyond our reasonable control, including but not limited to market disruptions, regulatory changes, or force majeure events.</p>
                </section>

                <section>
                    <h2 className="text-xl font-heading font-bold text-[#1B4332] mb-4">6. Termination</h2>
                    <p className="text-base lg:text-lg">Either party may terminate the engagement in accordance with the terms set forth in the formal agreement. The client is responsible for all fees and expenses incurred up to the termination date.</p>
                </section>

                <section>
                    <h2 className="text-xl font-heading font-bold text-[#1B4332] mb-4">7. Contact</h2>
                    <p className="text-base lg:text-lg">For queries: <a href="mailto:info@northwestcapital.com" className="text-[#C9A227] font-medium hover:underline decoration-[#C9A227]/40 underline-offset-4">info@northwestcapital.com</a></p>
                </section>

                <div className="pt-8 border-t border-[#C9A227]/15">
                    <p className="text-[#1B4332]/40 text-sm font-medium">Last Updated: July 2026</p>
                </div>
            </div>
        </main>
    );
}
