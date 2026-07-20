"use client";

import PageHero from "@/components/PageHero";

export default function PrivacyContent() {
    return (
        <main className="min-h-screen bg-white">
            <PageHero title="Privacy Policy" page="privacy" />
            <div className="container mx-auto px-6 lg:px-12 py-20 lg:py-28 max-w-3xl space-y-12 text-[#1B4332]/60 leading-relaxed">

                <section className="border-l-[3px] border-[#C9A227] pl-8">
                    <h2 className="text-2xl font-heading font-bold text-[#1B4332] mb-4">At Northwest Capital</h2>
                    <p className="text-base lg:text-lg">We hold your privacy in the highest regard. This Privacy Policy outlines how we collect, use, and protect your personal information when you engage with our financial services.</p>
                </section>

                <section>
                    <h2 className="text-xl font-heading font-bold text-[#1B4332] mb-4">1. Information Collection</h2>
                    <p className="text-base lg:text-lg">We collect information you provide directly — such as when you submit a contact form or schedule a consultation — including name, email, phone number, and details about your financial objectives.</p>
                </section>

                <section>
                    <h2 className="text-xl font-heading font-bold text-[#1B4332] mb-4">2. How We Use Your Data</h2>
                    <p className="text-base lg:text-lg">Your information is used solely to provide our services: evaluating capital needs, preparing proposals, communicating on potential engagements, and sending relevant updates with your consent.</p>
                </section>

                <section>
                    <h2 className="text-xl font-heading font-bold text-[#1B4332] mb-4">3. Data Security</h2>
                    <p className="text-base lg:text-lg">We implement rigorous security measures to protect your financial and personal information. All data is stored securely within our private infrastructure.</p>
                </section>

                <section>
                    <h2 className="text-xl font-heading font-bold text-[#1B4332] mb-4">4. Third-Party Sharing</h2>
                    <p className="text-base lg:text-lg">Northwest Capital does not sell or trade your personal information. Trusted partners who assist in our operations are required to maintain strict confidentiality.</p>
                </section>

                <section>
                    <h2 className="text-xl font-heading font-bold text-[#1B4332] mb-4">5. Contact</h2>
                    <p className="text-base lg:text-lg">Questions? Reach us at <a href="mailto:info@northwestcapital.com" className="text-[#C9A227] font-medium hover:underline decoration-[#C9A227]/40 underline-offset-4">info@northwestcapital.com</a>.</p>
                </section>

                <div className="pt-8 border-t border-[#C9A227]/15">
                    <p className="text-[#1B4332]/40 text-sm font-medium">Last Updated: July 2026</p>
                </div>
            </div>
        </main>
    );
}
