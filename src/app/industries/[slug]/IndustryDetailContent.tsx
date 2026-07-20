"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowRight, CheckCircle2, Building2, Heart, Microscope, Factory, Building, Hotel, Users } from "lucide-react";
import PageHero from "@/components/PageHero";
import { JsonLd, serviceSchema, buildBreadcrumbs, breadcrumbSchema } from "@/lib/seo";

interface IndustryData {
  slug: string;
  title: string;
  icon: any;
  heroImage: string;
  tagline: string;
  overview: string;
  approach: string;
  capabilities: string[];
  benefits: { title: string; desc: string }[];
  deals: { title: string; size: string; description: string }[];
  expertise: string[];
  stats: { value: string; label: string }[];
  faqs: { q: string; a: string }[];
  relatedIndustries: string[];
}

const ICON_MAP: Record<string, any> = {
  "real-estate": Building2,
  "healthcare": Heart,
  "technology": Microscope,
  "manufacturing": Factory,
  "energy-infrastructure": Building,
  "hospitality-leisure": Hotel,
};

const INDUSTRY_DATA: Record<string, IndustryData> = {
  "real-estate": {
    slug: "real-estate",
    title: "Real Estate",
    icon: Building2,
    heroImage: "/sliders/vitaly-gariev-g-kAqqIRM78-unsplash.jpg",
    tagline: "Comprehensive financing for commercial, residential, and mixed-use developments.",
    overview: "Northwest Capital is a leading provider of real estate financing solutions across all major asset classes. Our team has deployed over $340 million in capital across office, industrial, retail, multifamily, hospitality, and special-purpose properties. We finance acquisitions, developments, value-add repositioning, and stabilized assets — partnering with experienced sponsors, family offices, and institutional investors.",
    approach: "We take a relationship-driven approach to real estate finance. Every deal begins with a deep understanding of the sponsor's track record, the asset's fundamentals, and the market dynamics. We structure capital solutions that align with the investment thesis — whether that means providing bridge financing for a lease-up, construction financing for a ground-up development, or permanent capital for a stabilized asset. Our direct lending model ensures speed, certainty, and flexibility that syndicated lenders cannot match.",
    capabilities: [
      "Acquisition & Development Financing",
      "Bridge & Transitional Loans",
      "Construction & Major Renovation Lending",
      "Stabilized Asset Permanent Financing",
      "Mezzanine & Preferred Equity",
      "Value-Add Repositioning Capital",
      "Land & Lot Development Loans",
      "Debt Restructuring & Recapitalization",
    ],
    benefits: [
      { title: "Speed & Certainty", desc: "Decisions in days, not weeks. We underwrite and commit from our own balance sheet with no broker or syndication risk." },
      { title: "Flexible Structures", desc: "Customized loan terms, covenants, and repayment schedules that match your business plan and exit strategy." },
      { title: "Deep Market Knowledge", desc: "Our team has financed over $340M in real estate across primary and secondary markets nationwide." },
      { title: "Long-Term Partnership", desc: "Many clients return for multiple transactions — a testament to our service, reliability, and execution capability." },
    ],
    deals: [
      { title: "Midtown Tower Refinance", size: "$24M", description: "Bridge-to-permanent loan for a 12-story Class A office tower in Manhattan. Funded in 18 days. Property stabilized at 91% occupancy within 14 months." },
      { title: "Coastal Luxury Resort Development", size: "$42M", description: "Full capital stack including senior construction loan and mezzanine financing for a 98-key luxury boutique resort in Santa Barbara." },
      { title: "Garden City Multifamily Bridge", size: "$9M", description: "Bridge loan for a 142-unit garden-style apartment value-add. Funded in 11 days. Occupancy increased from 73% to 93%." },
    ],
    expertise: [
      "Office & Corporate Properties",
      "Industrial & Logistics",
      "Multifamily & Residential",
      "Retail & Mixed-Use",
      "Hospitality & Leisure",
      "Land & Development",
    ],
    stats: [
      { value: "$340M+", label: "Capital Deployed" },
      { value: "25+", label: "Transactions Closed" },
      { value: "85%", label: "Repeat Client Rate" },
      { value: "14", label: "Avg Days to Fund" },
    ],
    faqs: [
      { q: "What types of real estate do you finance?", a: "We finance office, industrial, retail, multifamily, hospitality, healthcare, and special-purpose properties across primary and secondary markets." },
      { q: "What is the minimum loan size?", a: "Our typical transaction size ranges from $2M to $50M. Smaller transactions may be considered on a case-by-case basis." },
      { q: "Do you provide construction financing?", a: "Yes, we provide construction and major renovation loans with interest reserves and flexible draw schedules tied to project milestones." },
      { q: "How quickly can you close?", a: "For straightforward transactions with clear collateral and sponsor quality, we can close in as little as 10-14 business days." },
    ],
    relatedIndustries: ["hospitality-leisure", "energy-infrastructure"],
  },
  "healthcare": {
    slug: "healthcare",
    title: "Healthcare",
    icon: Heart,
    heroImage: "/sliders/memento-media-2pPw5Glro5I.jpg",
    tagline: "Growth capital, acquisition financing, and strategic advisory for healthcare enterprises.",
    overview: "Northwest Capital provides specialized financing solutions to the healthcare sector, serving outpatient services, technology-enabled care platforms, life sciences, and healthcare technology companies. Our team combines financial expertise with deep industry knowledge, having deployed over $180 million in capital across the healthcare ecosystem. We partner with management teams, private equity sponsors, and corporate developers to fund growth, acquisitions, and strategic initiatives.",
    approach: "Healthcare requires specialized underwriting that understands reimbursement dynamics, regulatory landscapes, and the interplay between clinical excellence and financial performance. Our approach begins with a thorough assessment of the business model, payer mix, regulatory compliance, and growth trajectory. We structure flexible facilities that support both organic expansion and platform acquisition strategies, with covenants designed around the realities of healthcare operations.",
    capabilities: [
      "Growth Capital & Expansion Financing",
      "Acquisition & Platform Build Financing",
      "Facility & Equipment Lending",
      "Management Buyout Financing",
      "Revenue-Based Financing",
      "Project Finance & Development",
      "Recapitalization & Refinancing",
      "Working Capital Revolvers",
    ],
    benefits: [
      { title: "Industry Specialization", desc: "Dedicated healthcare team with decades of combined experience in healthcare finance and operations." },
      { title: "Regulatory Expertise", desc: "Deep understanding of Stark, Anti-Kickback, HIPAA, and other regulatory considerations affecting healthcare transactions." },
      { title: "Flexible Structures", desc: "From senior debt to mezzanine and preferred equity — we find the optimal capital structure for each situation." },
      { title: "Speed of Execution", desc: "Streamlined approval process with dedicated legal and compliance resources familiar with healthcare transactions." },
    ],
    deals: [
      { title: "Premier Healthcare Platform Acquisition", size: "$15M", description: "Blended acquisition facility and growth capital for a regional outpatient surgery center operator. Funded three acquisitions within 90 days." },
      { title: "Urgent Care Network Expansion", size: "$8M", description: "Growth capital facility for a 12-location urgent care operator. Funded 5 new locations and supporting infrastructure." },
      { title: "Healthcare Technology Bridge Loan", size: "$6M", description: "Bridge financing for a SaaS-based healthcare analytics platform. Positioned the company for a successful Series B round." },
    ],
    expertise: [
      "Outpatient Services & Surgery Centers",
      "Healthcare Technology & SaaS",
      "Life Sciences & Biotech",
      "Senior Care & Assisted Living",
      "Behavioral Health",
      "Dental & Optometry Groups",
    ],
    stats: [
      { value: "$180M+", label: "Capital Deployed" },
      { value: "18+", label: "Healthcare Deals Closed" },
      { value: "90%", label: "Management Retention" },
      { value: "21", label: "Avg Days to Fund" },
    ],
    faqs: [
      { q: "What types of healthcare companies do you finance?", a: "We finance outpatient services, surgery centers, healthcare technology, life sciences, senior care, behavioral health, and dental/optometry groups." },
      { q: "Do you lend to startups?", a: "We generally require a meaningful operating history. For earlier-stage companies, we look for strong management teams, clear reimbursement pathways, and identifiable collateral." },
      { q: "What revenue levels do you require?", a: "Typically $5M+ in annual revenue for operating companies. Earlier-stage technology companies are evaluated on traction, team, and market opportunity." },
    ],
    relatedIndustries: ["technology", "real-estate"],
  },
  "technology": {
    slug: "technology",
    title: "Technology",
    icon: Microscope,
    heroImage: "/sliders/c-dustin-91AQt9p4Mo8.jpg",
    tagline: "Strategic capital for technology companies at every stage of growth.",
    overview: "Northwest Capital provides growth capital, venture debt, and acquisition financing to technology companies. We serve founders, management teams, and institutional sponsors across software, hardware, AI/ML, fintech, healthtech, and enterprise services. Our $120 million+ deployed in the sector reflects our conviction that technology companies require capital partners who understand their business models, growth metrics, and unique risk profiles.",
    approach: "Technology lending requires a different framework than traditional asset-based or cash-flow underwriting. We evaluate companies based on unit economics, cohort retention, gross margin profiles, total addressable markets, and management quality. Our structures are designed to minimize dilution for founders while providing the capital needed to extend runways, fund growth initiatives, and execute strategic acquisitions.",
    capabilities: [
      "Growth Equity & Venture Debt",
      "Acquisition & Buyout Financing",
      "Recapitalization Solutions",
      "SaaS Revenue-Based Financing",
      "IPO & Exit Planning Advisory",
      "ESOP & Ownership Transition",
      "Working Capital Facilities",
      "Equipment & Infrastructure Financing",
    ],
    benefits: [
      { title: "Founder-Friendly", desc: "We structure capital to minimize dilution and preserve founder control while providing growth runway." },
      { title: "SaaS & Recurring Revenue Expertise", desc: "Deep understanding of SaaS metrics — ARR, NRR, churn, LTV/CAC — and how to underwrite them effectively." },
      { title: "Speed & Certainty", desc: "Streamlined diligence process focused on the metrics that matter. Decisions in days, not months." },
      { title: "Value-Add Relationships", desc: "Access to our network of strategic partners, potential customers, and follow-on investors." },
    ],
    deals: [
      { title: "Enterprise SaaS Growth Facility", size: "$10M", description: "Revenue-based financing for a B2B SaaS platform serving the logistics industry. Facility grew with ARR from $8M to $22M." },
      { title: "Fintech Platform Venture Debt", size: "$7M", description: "Venture debt facility for a payments infrastructure company. Extended runway through Series A to Series B bridge." },
      { title: "AI/ML Acquisition Financing", size: "$12M", description: "Acquisition financing supporting a strategic bolt-on acquisition for an AI-driven analytics company." },
    ],
    expertise: [
      "SaaS & Cloud Software",
      "Fintech & Payments",
      "AI & Machine Learning",
      "Healthtech & Digital Health",
      "Enterprise Services",
      "Cybersecurity",
    ],
    stats: [
      { value: "$120M+", label: "Capital Deployed" },
      { value: "15+", label: "Tech Deals Closed" },
      { value: "92%", label: "Client Satisfaction" },
      { value: "14", label: "Avg Days to Fund" },
    ],
    faqs: [
      { q: "What stage companies do you work with?", a: "We typically work with post-revenue companies with $2M+ in ARR or revenue. Earlier-stage companies with strong metrics may be considered." },
      { q: "Do you require personal guarantees?", a: "It depends on the size and structure. For larger venture debt facilities, warrants or other upside participation may be part of the structure." },
      { q: "How do you differ from venture capital?", a: "We provide debt capital that is non-dilutive to existing shareholders. We do not require board seats or control rights." },
    ],
    relatedIndustries: ["healthcare", "manufacturing"],
  },
  "manufacturing": {
    slug: "manufacturing",
    title: "Manufacturing & Industrial",
    icon: Factory,
    heroImage: "/gallery/krakenimages-376KN_ISplE.jpg",
    tagline: "Asset-based lending and acquisition capital for industrial businesses.",
    overview: "Northwest Capital provides flexible financing solutions to manufacturing and industrial companies across North America. Our team has deployed over $200 million in capital to support acquisitions, facility expansions, equipment purchases, and working capital needs. We understand the cyclical nature of industrial businesses and structure facilities that provide liquidity during growth surges and stability during market adjustments.",
    approach: "Manufacturing companies have tangible assets — real estate, equipment, inventory, receivables — that can be levered to support growth. Our approach combines asset-based lending discipline with relationship-based underwriting. We evaluate companies based on their asset quality, management depth, customer diversification, and competitive positioning. Our facilities are structured to grow with the business, providing increasing liquidity as sales and assets expand.",
    capabilities: [
      "Asset-Based Lending Facilities",
      "Equipment & Machinery Financing",
      "Acquisition & Buyout Capital",
      "Working Capital & Revolvers",
      "Supply Chain Financing",
      "Special Situations & Turnaround",
      "Facility Expansion & CAPEX Financing",
      "Cross-Border Trade Finance",
    ],
    benefits: [
      { title: "Scalable Liquidity", desc: "Borrowing base grows with your business. More sales and inventory translate directly to more available capital." },
      { title: "Asset-Focused Underwriting", desc: "We lend against the intrinsic value of your assets — receivables, inventory, equipment, and real estate." },
      { title: "Operational Flexibility", desc: "Covenants structured around total leverage rather than EBITDA tests, giving you room to manage through cycles." },
      { title: "Speed & Certainty", desc: "Facilities typically established in 3-4 weeks. Experienced field exam team accelerates the diligence process." },
    ],
    deals: [
      { title: "National Distributor ABL Facility", size: "$8M", description: "Revolving ABL facility for an industrial distributor experiencing 40% revenue growth from government contracts. Funded in 18 days." },
      { title: "Advanced Manufacturing MBO", size: "$18M", description: "Unitranche facility supporting a management buyout from a retiring founder. Revenue grew 28% in the first year post-transaction." },
      { title: "Equipment Manufacturer Expansion", size: "$12M", description: "Combined equipment financing and working capital facility for a precision manufacturer expanding into new markets." },
    ],
    expertise: [
      "Precision Manufacturing",
      "Industrial Distribution",
      "Automotive & Aerospace",
      "Chemicals & Specialty Materials",
      "Packaging & Converting",
      "Metal Fabrication & Machining",
    ],
    stats: [
      { value: "$200M+", label: "Capital Deployed" },
      { value: "22+", label: "Industrial Deals Closed" },
      { value: "88%", label: "Repeat Client Rate" },
      { value: "24", label: "Avg Days to Fund" },
    ],
    faqs: [
      { q: "What types of manufacturing companies do you finance?", a: "We serve precision manufacturing, industrial distribution, automotive, aerospace, chemicals, packaging, and metal fabrication companies." },
      { q: "How much can I borrow against assets?", a: "Typically 80-90% of eligible receivables, 50-70% of inventory, and 60-80% of appraised equipment values." },
      { q: "Do you work with companies facing turnaround situations?", a: "Yes. Our special situations team has extensive experience with operational turnarounds, restructuring, and distressed asset monetization." },
    ],
    relatedIndustries: ["energy-infrastructure", "technology"],
  },
  "energy-infrastructure": {
    slug: "energy-infrastructure",
    title: "Energy & Infrastructure",
    icon: Building,
    heroImage: "/gallery/sebastian-herrmann-O2o1hzDA7iE.jpg",
    tagline: "Project finance and structured credit for energy, infrastructure, and sustainability.",
    overview: "Northwest Capital provides project finance, development capital, and structured credit solutions across the energy and infrastructure spectrum. We have deployed over $260 million in capital supporting traditional energy, renewable power, energy transition, transportation infrastructure, and public-private partnerships. Our team combines engineering and financial expertise to evaluate complex projects and structure optimal capital solutions.",
    approach: "Infrastructure and energy projects require specialized underwriting that evaluates technical risk, regulatory frameworks, offtake arrangements, and long-term cash flow profiles. Our approach integrates technical diligence with financial structuring to create capital solutions that match the risk-return profile of each project. We work with developers, sponsors, and contractors at every stage — from development capital through construction financing to permanent take-out.",
    capabilities: [
      "Project Finance & Development Capital",
      "Renewable Energy Financing",
      "Infrastructure Debt & Credit",
      "Energy Transition Capital",
      "Public-Private Partnership (P3) Advisory",
      "Sustainability-Linked Financing",
      "Construction & Bridge Financing",
      "Structured Credit & Mezzanine Debt",
    ],
    benefits: [
      { title: "Technical Expertise", desc: "Our team includes engineers and energy specialists who understand the technical dimensions of every project." },
      { title: "Full Spectrum Capital", desc: "Development equity, construction debt, bridge financing, and permanent capital — one partner for every stage." },
      { title: "ESG Integration", desc: "Sustainability-linked structures that reward positive environmental and social outcomes." },
      { title: "Long-Term Orientation", desc: "Infrastructure assets require patient capital. We match our investment horizon to the asset's life cycle." },
    ],
    deals: [
      { title: "Solar Development Portfolio", size: "$35M", description: "Construction and term financing for a 150MW solar development portfolio across three sites in the Southwest." },
      { title: "Energy Storage Bridge Facility", size: "$18M", description: "Bridge financing for a battery energy storage system developer. Funded through COD and into permanent project debt." },
      { title: "Transportation P3 Advisory & Capital", size: "$25M", description: "Capital commitment and advisory for a public-private partnership highway improvement project in the Southeast." },
    ],
    expertise: [
      "Solar & Wind Power",
      "Energy Storage",
      "Natural Gas & Midstream",
      "Transportation Infrastructure",
      "Water & Waste Management",
      "Digital Infrastructure & Data Centers",
    ],
    stats: [
      { value: "$260M+", label: "Capital Deployed" },
      { value: "14+", label: "Infrastructure Deals" },
      { value: "100%", label: "Project Completion Rate" },
      { value: "12", label: "Years Financing Energy" },
    ],
    faqs: [
      { q: "What types of energy projects do you finance?", a: "We finance solar, wind, energy storage, natural gas, midstream, transportation, water, waste, and digital infrastructure projects." },
      { q: "What is the minimum project size?", a: "Our typical project transactions range from $5M to $50M. Larger facilities can be syndicated through our institutional partner network." },
      { q: "Do you provide development-stage capital?", a: "Yes. We provide development capital for projects at various stages, from pre-NTP through construction and into operations." },
    ],
    relatedIndustries: ["real-estate", "manufacturing"],
  },
  "hospitality-leisure": {
    slug: "hospitality-leisure",
    title: "Hospitality & Leisure",
    icon: Hotel,
    heroImage: "/sliders/vitaly-gariev-y7xUr3aDLX.jpg",
    tagline: "Construction, acquisition, and recapitalization financing for hospitality assets.",
    overview: "Northwest Capital is a leading financier of hospitality and leisure assets, having deployed over $150 million across hotels, resorts, restaurants, and entertainment venues. Our team understands the unique operating dynamics of hospitality businesses — from RevPAR and ADR to F&B margins and seasonality. We partner with experienced operators, developers, and investment groups to finance acquisitions, developments, renovations, and brand conversions.",
    approach: "Hospitality financing requires underwriting that balances real estate collateral value with operating business risk. Our approach evaluates both the quality of the physical asset and the strength of the operating team. We consider brand affiliations, management agreements, market positioning, and historical operating performance. Our flexible structures accommodate the seasonal nature of hospitality cash flows and the capital-intensive requirements of property improvements.",
    capabilities: [
      "Construction & Development Financing",
      "Acquisition & Renovation Loans",
      "Brand & Franchise Financing",
      "Resort & Destination Capital",
      "Gaming & Entertainment Financing",
      "Restaurant & F&B Expansion Capital",
      "Conversions & Repositioning Loans",
      "Working Capital & Seasonal Facilities",
    ],
    benefits: [
      { title: "Industry Specialization", desc: "Dedicated hospitality team with deep knowledge of brand standards, management agreements, and market dynamics." },
      { title: "Flexible Structures", desc: "Seasonal cash flow accommodation, interest reserves during renovation, and forward commitments for stabilization." },
      { title: "Speed of Execution", desc: "Streamlined approval process for acquisition and renovation loans. We move at the pace of the market." },
      { title: "Full Capital Stack", desc: "Senior debt, mezzanine capital, and preferred equity — one partner for every layer of the capital structure." },
    ],
    deals: [
      { title: "Coastal Luxury Resort Development", size: "$42M", description: "Full capital stack for a 98-key luxury boutique resort. Senior construction loan plus mezzanine financing. Opened with 78% advance bookings." },
      { title: "Boutique Hotel Portfolio Acquisition", size: "$28M", description: "Acquisition financing for a 3-property boutique hotel portfolio. Included renovation reserves for value-add capital improvements." },
      { title: "Fine Dining Group Expansion", size: "$6M", description: "Growth capital facility for an award-winning restaurant group. Funded three new locations and a central commissary kitchen." },
    ],
    expertise: [
      "Hotels & Resorts",
      "Boutique & Lifestyle Hospitality",
      "Restaurants & F&B Groups",
      "Gaming & Entertainment",
      "Spa & Wellness Facilities",
      "Mixed-Use Hospitality Developments",
    ],
    stats: [
      { value: "$150M+", label: "Capital Deployed" },
      { value: "20+", label: "Hospitality Deals Closed" },
      { value: "95%", label: "Occupancy Achieved" },
      { value: "16", label: "Avg Days to Fund" },
    ],
    faqs: [
      { q: "What types of hospitality properties do you finance?", a: "We finance hotels, resorts, boutique properties, restaurants, F&B groups, gaming, entertainment, spa, and mixed-use hospitality developments." },
      { q: "Do you require brand affiliation?", a: "Not necessarily. We evaluate each property on its own merits. Independent and branded properties are both considered." },
      { q: "How do you handle seasonality in cash flows?", a: "We structure facilities with seasonal payment schedules, interest reserves, and flexible amortization that match the property's cash flow patterns." },
      { q: "What is the typical loan-to-value ratio?", a: "Senior loans typically range from 60-75% LTV. Mezzanine and preferred equity can increase total leverage to 80-85% for the right sponsors." },
    ],
    relatedIndustries: ["real-estate", "energy-infrastructure"],
  },
};

interface IndustryDetailContentProps {
  slug: string;
}

export default function IndustryDetailContent({ slug }: IndustryDetailContentProps) {
  const industry = INDUSTRY_DATA[slug];

  if (!industry) return null;

  const Icon = ICON_MAP[slug] || Building2;

  return (
    <main className="min-h-screen bg-white">
      <JsonLd data={serviceSchema(industry.title, industry.tagline, slug)} />
      <JsonLd data={breadcrumbSchema(buildBreadcrumbs(
        { name: "Industries", path: "/industries" },
        { name: industry.title, path: `/industries/${slug}` }
      ))} />
      <PageHero
        title={industry.title}
        subtitle={industry.tagline}
        image={industry.heroImage}
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Industries", href: "/industries" },
          { label: industry.title },
        ]}
      />

      {/* Stats Bar */}
      <section className="py-16 bg-[#F8F5F0] border-b border-[#C9A227]/15">
        <div className="container mx-auto px-6 lg:px-12">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 lg:gap-12">
            {industry.stats.map((stat, i) => (
              <div key={stat.label} className="text-center">
                <p className="text-3xl lg:text-4xl font-heading font-bold text-[#C9A227]">{stat.value}</p>
                <p className="text-xs uppercase tracking-[0.2em] text-[#1B4332]/50 font-semibold mt-2">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Overview */}
      <section className="py-28 lg:py-40">
        <div className="container mx-auto px-6 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-20">
            <div className="lg:col-span-7">
              <Label text="Industry Overview" />
              <h2 className="text-[clamp(2rem,4vw,2.75rem)] font-heading font-bold text-[#1B4332] mb-8 leading-tight">
                About Our {industry.title} Practice
              </h2>
              <p className="text-base lg:text-lg text-[#1B4332]/60 leading-relaxed mb-8">{industry.overview}</p>
              <h3 className="text-xl font-heading font-bold text-[#1B4332] mb-5 mt-14">Our Approach</h3>
              <p className="text-base lg:text-lg text-[#1B4332]/60 leading-relaxed">{industry.approach}</p>
            </div>

            {/* Capabilities Sidebar */}
            <div className="lg:col-span-5">
              <div className="bg-[#F8F5F0] p-8 lg:p-10 border border-[#C9A227]/15 sticky top-28 rounded-sm">
                <div className="flex items-center gap-4 mb-4">
                  <div className="w-12 h-12 bg-[#C9A227]/8 flex items-center justify-center rounded-sm">
                    <Icon size={20} className="text-[#C9A227]" strokeWidth={1.5} />
                  </div>
                  <h3 className="text-xl font-heading font-bold text-[#1B4332]">Capabilities</h3>
                </div>
                <div className="w-10 h-[3px] bg-[#C9A227] mb-6" />
                <ul className="space-y-4">
                  {industry.capabilities.map(c => (
                    <li key={c} className="flex items-start gap-3 text-base text-[#1B4332]/60">
                      <CheckCircle2 size={16} className="text-[#C9A227] shrink-0 mt-0.5" />
                      {c}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section className="py-28 lg:py-40 bg-[#1B4332]">
        <div className="container mx-auto px-6 lg:px-12">
          <Label text="Why Choose Us" light />
          <h2 className="text-[clamp(2rem,4vw,2.75rem)] font-heading font-bold text-white mb-16">
            Why Northwest Capital for {industry.title}
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {industry.benefits.map((b, i) => (
              <motion.div
                key={b.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
                className="bg-white/5 border border-white/10 hover:border-[#C9A227]/50 p-8 lg:p-10 transition-all duration-300 rounded-sm group"
              >
                <div className="w-10 h-[3px] bg-[#C9A227] mb-6 group-hover:w-14 transition-all duration-300" />
                <h3 className="text-lg font-heading font-bold text-white mb-3">{b.title}</h3>
                <p className="text-white text-base leading-relaxed">{b.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Representative Deals */}
      <section className="py-28 lg:py-40 bg-white">
        <div className="container mx-auto px-6 lg:px-12">
          <Label text="Representative Transactions" />
          <h2 className="text-[clamp(2rem,4vw,2.75rem)] font-heading font-bold text-[#1B4332] mb-14">
            Deals in {industry.title}
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {industry.deals.map((deal, i) => (
              <motion.div
                key={deal.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
                className="card-premium bg-[#F8F5F0] border border-[#C9A227]/10 hover:border-[#C9A227]/40 shadow-sm hover:shadow-md transition-all duration-300 p-8 lg:p-10 rounded-sm group"
              >
                <div className="flex items-start justify-between mb-5">
                  <h3 className="text-lg font-heading font-bold text-[#1B4332] leading-snug flex-1 pr-4">{deal.title}</h3>
                  <span className="text-[#C9A227] font-heading font-bold text-2xl shrink-0">{deal.size}</span>
                </div>
                <p className="text-[#1B4332]/60 text-base leading-relaxed">{deal.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Expertise Areas */}
      <section className="py-28 lg:py-40 bg-[#F8F5F0]">
        <div className="container mx-auto px-6 lg:px-12">
          <Label text="Areas of Expertise" />
          <h2 className="text-[clamp(2rem,4vw,2.75rem)] font-heading font-bold text-[#1B4332] mb-14">
            Our {industry.title} Specialization
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {industry.expertise.map((area, i) => (
              <motion.div
                key={area}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05 }}
                className="flex items-center gap-4 bg-white p-6 lg:p-8 border border-[#C9A227]/10 hover:border-[#C9A227]/30 transition-all duration-300 rounded-sm group"
              >
                <div className="w-3 h-3 bg-[#C9A227] shrink-0 group-hover:scale-125 transition-transform" />
                <span className="text-base font-medium text-[#1B4332]">{area}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-28 lg:py-40 bg-white">
        <div className="container mx-auto px-6 lg:px-12 max-w-3xl">
          <Label text="FAQ" />
          <h2 className="text-[clamp(2rem,4vw,2.75rem)] font-heading font-bold text-[#1B4332] mb-14">
            Common Questions About {industry.title}
          </h2>
          <div className="space-y-6">
            {industry.faqs.map((faq, i) => (
              <div key={i} className="bg-[#F8F5F0] p-8 lg:p-10 border border-[#C9A227]/10 hover:border-[#C9A227]/30 transition-all duration-300 rounded-sm">
                <h3 className="text-lg font-heading font-bold text-[#1B4332] mb-3">{faq.q}</h3>
                <p className="text-[#1B4332]/60 text-base leading-relaxed">{faq.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Related Industries */}
      <section className="py-28 lg:py-40 bg-[#F8F5F0]">
        <div className="container mx-auto px-6 lg:px-12">
          <Label text="Related Industries" />
          <h2 className="text-[clamp(2rem,4vw,2.75rem)] font-heading font-bold text-[#1B4332] mb-14">
            Explore Other Sectors
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {industry.relatedIndustries.map((relSlug) => {
              const relData = INDUSTRY_DATA[relSlug];
              if (!relData) return null;
              const RelIcon = ICON_MAP[relSlug] || Building2;
              return (
                <Link
                  key={relSlug}
                  href={`/industries/${relSlug}`}
                  className="group flex items-center gap-6 bg-white border border-[#C9A227]/10 hover:border-[#C9A227]/40 shadow-sm hover:shadow-md transition-all duration-300 p-6 lg:p-8 rounded-sm"
                >
                  <div className="w-14 h-14 bg-[#C9A227]/8 flex items-center justify-center shrink-0 group-hover:bg-[#C9A227]/20 transition-colors rounded-sm">
                    <RelIcon size={20} className="text-[#C9A227]" strokeWidth={1.5} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3 className="text-lg font-heading font-bold text-[#1B4332] group-hover:text-[#C9A227] transition-colors">{relData.title}</h3>
                    <p className="text-[#1B4332]/50 text-base mt-1 truncate">{relData.tagline}</p>
                  </div>
                  <ArrowRight size={16} className="text-[#C9A227]/40 group-hover:text-[#C9A227] group-hover:translate-x-1 transition-all shrink-0" />
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-28 lg:py-40 bg-[#1B4332]">
        <div className="container mx-auto px-6 lg:px-12 text-center">
          <div className="w-14 h-14 bg-[#C9A227]/15 flex items-center justify-center mx-auto mb-8 rounded-sm">
            <Users size={28} className="text-[#C9A227]" />
          </div>
          <h2 className="text-[clamp(2rem,4vw,2.75rem)] font-heading font-bold text-white mb-5">
            Ready to Discuss Your {industry.title} Needs?
          </h2>
          <p className="text-white text-base lg:text-lg max-w-xl mx-auto mb-10 leading-relaxed">
            Our sector-specialized team is ready to understand your unique requirements and deliver tailored capital solutions.
          </p>
          <Link
            href="/consultation"
            className="btn-gold inline-flex items-center gap-3 bg-[#C9A227] text-[#1B4332] px-10 py-4 font-heading font-bold text-base tracking-wide hover:bg-[#D4B44A] transition-all duration-300 rounded-sm shadow-lg shadow-[#C9A227]/20"
          >
            Schedule a Consultation <ArrowRight size={18} />
          </Link>
        </div>
      </section>
    </main>
  );
}

function Label({ text, light }: { text: string; light?: boolean }) {
  return (
    <div className="flex items-center gap-4 mb-5">
      <div className="w-10 h-[3px] bg-[#C9A227]" />
      <span className={`text-[#C9A227] text-sm font-semibold tracking-[0.2em] uppercase ${light ? "opacity-80" : ""}`}>
        {text}
      </span>
    </div>
  );
}
