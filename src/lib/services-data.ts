import { LucideIcon, Landmark, Building2, Briefcase, TrendingUp, ShieldCheck, Scale, PiggyBank, Handshake } from "lucide-react";

export interface ServiceData {
  slug: string;
  title: string;
  tagline: string;
  icon: LucideIcon;
  image: string;
  overview: string;
  features: string[];
  benefits: { title: string; desc: string }[];
  process: { step: string; title: string; desc: string }[];
  gallery: string[];
  faqs: { q: string; a: string }[];
  related: string[];
}

export const SERVICES: ServiceData[] = [
  {
    slug: "private-lending",
    title: "Private Lending",
    tagline: "Strategic capital solutions tailored to your unique financial objectives.",
    icon: Landmark,
    image: "/sliders/c-dustin-91AQt9p4Mo8.jpg",
    overview:
      "Our private lending division provides discerning borrowers with bespoke financing solutions that traditional institutions cannot match. From bridge loans to long-term structured credit, we deploy capital with speed, certainty, and discretion — serving real estate developers, business owners, and high-net-worth individuals who require flexible, relationship-driven lending.",
    features: [
      "Bridge & interim financing",
      "Commercial real estate loans",
      "Secured term lending",
      "Debt restructuring solutions",
      "Private credit facilities",
      "Express underwriting & rapid close",
    ],
    benefits: [
      { title: "Speed & Certainty", desc: "Decisions in days, not months. Capital committed when you need it most." },
      { title: "Flexible Structures", desc: "Customized terms, covenants, and repayment schedules designed around your cash flow." },
      { title: "Relationship-Based", desc: "Direct access to decision-makers. No committees. No bureaucracy." },
      { title: "Discretion & Privacy", desc: "Complete confidentiality throughout the lending process." },
    ],
    process: [
      { step: "01", title: "Initial Consultation", desc: "We learn your story, understand your capital needs, and assess your objectives." },
      { step: "02", title: "Due Diligence", desc: "Our team conducts thorough analysis of the opportunity, collateral, and risk profile." },
      { step: "03", title: "Structuring & Terms", desc: "We craft a tailored financing structure with transparent terms and competitive pricing." },
      { step: "04", title: "Approval & Documentation", desc: "Streamlined approval process with dedicated legal and compliance support." },
      { step: "05", title: "Funding & Relationship", desc: "Capital deployed efficiently. Ongoing relationship management throughout the term." },
    ],
    gallery: [
      "/gallery/krakenimages-376KN_ISplE.jpg",
      "/gallery/sebastian-herrmann-O2o1hzDA7iE.jpg",
      "/ceo-about-us.jpeg",
      "/mufid-majnun-ji0wcfoW7Zc-unsplash.jpg",
    ],
    faqs: [
      { q: "How quickly can you fund a loan?", a: "For well-structured opportunities with clear collateral, we can fund in as little as 5–10 business days. Complex transactions typically close within 30 days." },
      { q: "What types of collateral do you accept?", a: "We lend against real estate (commercial, residential, land), business assets, investment portfolios, and other tangible assets with verifiable value." },
      { q: "Do you lend to startups or early-stage companies?", a: "Yes, provided the principals have meaningful experience, a clear use of funds, and identifiable collateral or personal guarantees." },
    ],
    related: ["commercial-real-estate-financing", "business-capital-growth"],
  },
  {
    slug: "commercial-real-estate-financing",
    title: "Commercial Real Estate Financing",
    tagline: "Unlocking value in commercial property with intelligent capital structures.",
    icon: Building2,
    image: "/sliders/memento-media-2pPw5Glro5I.jpg",
    overview:
      "Northwest Capital provides comprehensive financing solutions across the commercial real estate spectrum. From acquisition and development loans to bridge financing and permanent take-outs, our team structures capital that aligns with your investment thesis and timeline. We serve experienced sponsors, family offices, and institutional investors seeking a sophisticated capital partner.",
    features: [
      "Acquisition & development financing",
      "Bridge & transitional loans",
      "Value-add repositioning capital",
      "Construction & major renovation lending",
      "Stabilized asset permanent financing",
      "Mezzanine & preferred equity structures",
    ],
    benefits: [
      { title: "Deep Market Knowledge", desc: "Our team has financed over $500M in commercial real estate across all major asset classes." },
      { title: "Certainty of Execution", desc: "We honor commitments. Our direct lending model eliminates broker and syndication risk." },
      { title: "Creative Structuring", desc: "From senior debt to mezzanine slices, we find the optimal capital stack for your deal." },
      { title: "Long-Term Partnership", desc: "Many of our clients return for multiple transactions — a testament to our service and reliability." },
    ],
    process: [
      { step: "01", title: "Deed Review", desc: "We review the opportunity, pro-forma, and sponsor qualifications." },
      { step: "02", title: "Term Sheet", desc: "Competitive indicative terms issued within 48 hours of complete submission." },
      { step: "03", title: "Underwriting", desc: "Comprehensive analysis including property valuation, market study, and sponsor financials." },
      { step: "04", title: "Commitment Letter", desc: "Formal commitment with detailed terms, conditions, and timeline." },
      { step: "05", title: "Closing & Funding", desc: "Efficient closing process with experienced counsel. Funds wired upon satisfaction of conditions." },
    ],
    gallery: [
      "/gallery/sebastian-herrmann-O2o1hzDA7iE.jpg",
      "/gallery/mimi-thian-jxUuXxUFfp4.jpg",
      "/mufid-majnun-ji0wcfoW7Zc-unsplash.jpg",
      "/gallery/joao-paulo-m-ramos-paulo-mYt2I8PIPN0.jpg",
    ],
    faqs: [
      { q: "What loan sizes do you provide?", a: "We typically lend between $1M and $50M per transaction. Larger facilities can be arranged through our syndication network." },
      { q: "What property types do you finance?", a: "Office, industrial, retail, multifamily, hospitality, healthcare, and special-purpose properties across primary and secondary markets." },
      { q: "Do you provide construction financing?", a: "Yes. We provide construction and major renovation financing with interest reserves and flexible draw schedules." },
    ],
    related: ["private-lending", "asset-based-lending"],
  },
  {
    slug: "business-capital-growth",
    title: "Business Capital & Growth",
    tagline: "Fueling enterprise growth with strategic capital and operational expertise.",
    icon: TrendingUp,
    image: "/sliders/vitaly-gariev-g-kAqqIRM78-unsplash.jpg",
    overview:
      "Mid-market businesses require more than just capital — they need a partner who understands the complexities of scaling. Northwest Capital provides growth capital, acquisition financing, and recapitalization solutions to established companies seeking to expand, transition ownership, or optimize their capital structure. We deploy capital alongside strategic guidance gained from decades of operational experience.",
    features: [
      "Growth capital & expansion financing",
      "Mergers & acquisitions advisory",
      "Management buyouts (MBOs) & buy-ins",
      "Recapitalization & dividend recaps",
      "Working capital & revolving facilities",
      "ESOP & ownership transition financing",
    ],
    benefits: [
      { title: "Operational Insight", desc: "Our principals have built and scaled companies. We understand the challenges of execution." },
      { title: "Patient Capital", desc: "We invest for the long term. No pressure to flip or refinance on an arbitrary timeline." },
      { title: "Network & Relationships", desc: "Access to our ecosystem of industry experts, strategic partners, and potential clients." },
      { title: "Streamlined Process", desc: "Lean diligence and decision-making. We respect management's time and focus." },
    ],
    process: [
      { step: "01", title: "Discovery", desc: "In-depth understanding of your business model, competitive position, and growth trajectory." },
      { step: "02", title: "Valuation & Structure", desc: "Determination of appropriate enterprise value and optimal capital structure." },
      { step: "03", title: "Due Diligence", desc: "Focused diligence on key value drivers — management, market, margins, and moat." },
      { step: "04", title: "Documentation", desc: "Clean, straightforward legal documentation with minimal covenants." },
      { step: "05", title: "Capital Deployment", desc: "Funds deployed. Partnership begins. Ongoing strategic support as agreed." },
    ],
    gallery: [
      "/mufid-majnun-ji0wcfoW7Zc-unsplash.jpg",
      "/sliders/c-dustin-91AQt9p4Mo8.jpg",
      "/gallery/joao-paulo-m-ramos-paulo-mYt2I8PIPN0.jpg",
      "/sliders/memento-media-2pPw5Glro5I.jpg",
    ],
    faqs: [
      { q: "What size companies do you work with?", a: "We focus on established businesses with $5M–$100M in revenue and proven unit economics." },
      { q: "Do you take a board seat or operational role?", a: "Generally no. We invest as a financial partner and provide strategic support when requested by management." },
      { q: "What industries do you focus on?", a: "We have particular depth in healthcare services, technology, manufacturing, business services, and consumer products." },
    ],
    related: ["private-lending", "investment-advisory"],
  },
  {
    slug: "wealth-management",
    title: "Wealth Management",
    tagline: "Preserving and growing family wealth through disciplined, personalized strategies.",
    icon: ShieldCheck,
    image: "/sliders/vitaly-gariev-y7xUr3aDLX.jpg",
    overview:
      "We believe that true wealth management extends far beyond portfolio construction. Our approach integrates investment strategy with tax planning, estate preservation, philanthropy, and family governance. Serving high-net-worth individuals, families, and foundations, we provide the clarity and discipline needed to navigate complex financial landscapes and achieve multi-generational prosperity.",
    features: [
      "Comprehensive financial planning",
      "Portfolio construction & management",
      "Tax-efficient investment strategies",
      "Estate & legacy planning",
      "Philanthropic advisory & foundation management",
      "Family office services & governance",
    ],
    benefits: [
      { title: "Holistic Perspective", desc: "We see the full picture — investments, taxes, estate, and family dynamics — and plan accordingly." },
      { title: "True Fiduciary Standard", desc: "We are bound to act in your best interest. Always. No proprietary products. No hidden incentives." },
      { title: "Multi-Generational Focus", desc: "Our strategies are designed to preserve and transition wealth across generations." },
      { title: "Direct Access", desc: "You work directly with senior advisors. No junior analysts. No account management layers." },
    ],
    process: [
      { step: "01", title: "Discovery & Goals", desc: "Comprehensive exploration of your financial situation, goals, risk tolerance, and values." },
      { step: "02", title: "Financial Roadmap", desc: "Integrated plan covering investments, taxes, estate, insurance, and cash flow." },
      { step: "03", title: "Portfolio Implementation", desc: "Disciplined portfolio construction with tax-aware execution across all accounts." },
      { step: "04", title: "Ongoing Monitoring", desc: "Regular portfolio reviews, rebalancing, and performance reporting against benchmarks." },
      { step: "05", title: "Annual Strategic Review", desc: "Comprehensive annual update covering all aspects of your financial life and plan evolution." },
    ],
    gallery: [
      "/sliders/vitaly-gariev-g-kAqqIRM78-unsplash.jpg",
      "/gallery/krakenimages-376KN_ISplE.jpg",
      "/sliders/vitaly-gariev-y7xUr3aDLX.jpg",
      "/sliders/david-veksler-9AQSjadFlC8.jpg",
    ],
    faqs: [
      { q: "What is the minimum account size for wealth management?", a: "We typically serve clients with $2M+ in investable assets. Exceptional circumstances may be considered." },
      { q: "How are you compensated?", a: "We operate on a transparent fee-only basis. A percentage of assets under management with no commissions or hidden fees." },
      { q: "Do you work with next-generation family members?", a: "Absolutely. We actively engage with the next generation to ensure continuity and financial literacy." },
    ],
    related: ["investment-advisory", "private-lending"],
  },
  {
    slug: "investment-advisory",
    title: "Investment Advisory",
    tagline: "Institutional-grade investment counsel for sophisticated individuals and institutions.",
    icon: TrendingUp,
    image: "/sliders/david-veksler-9AQSjadFlC8.jpg",
    overview:
      "Our investment advisory practice delivers institutional-quality analysis and portfolio management to a select group of clients. We construct globally diversified portfolios anchored in rigorous research, risk management, and a long-term orientation. Whether you require outsourced CIO services, manager selection, or direct investment co-investment opportunities, our team provides the analytical depth and market insight typically reserved for the largest endowments.",
    features: [
      "Outsourced chief investment officer (OCIO)",
      "Asset allocation & portfolio construction",
      "Manager selection & due diligence",
      "Alternative investments & private markets",
      "ESG & impact investing integration",
      "Co-investment & direct deal access",
    ],
    benefits: [
      { title: "Institutional Caliber", desc: "Our research process and portfolio construction methodology match those of the most sophisticated allocators." },
      { title: "Unconflicted Advice", desc: "No proprietary products, no soft-dollar arrangements, no conflicts of interest." },
      { title: "Private Market Access", desc: "Co-investment opportunities in real estate, private equity, and venture capital." },
      { title: "Tax-Aware Execution", desc: "Every trade and recommendation considered through the lens of after-tax returns." },
    ],
    process: [
      { step: "01", title: "Investment Policy", desc: "Development of a comprehensive investment policy statement tailored to your objectives." },
      { step: "02", title: "Strategic Allocation", desc: "Long-term asset allocation based on capital market assumptions and risk budgeting." },
      { step: "03", title: "Implementation", desc: "Manager selection, vehicle structuring, and execution across public and private markets." },
      { step: "04", title: "Risk Monitoring", desc: "Continuous risk oversight with formal reporting on exposures, liquidity, and concentration." },
      { step: "05", title: "Reporting & Review", desc: "Comprehensive quarterly performance reporting with attribution and annual strategy review." },
    ],
    gallery: [
      "/gallery/christina-wocintechchat-com-m-bPVM4nOy0Rg.jpg",
      "/gallery/krakenimages-376KN_ISplE.jpg",
      "/sliders/vitaly-gariev-y7xUr3aDLX.jpg",
      "/sliders/david-veksler-9AQSjadFlC8.jpg",
    ],
    faqs: [
      { q: "What is the minimum portfolio size for advisory services?", a: "Our advisory services are available for portfolios starting at $1M." },
      { q: "Do you provide advice on specific securities?", a: "Yes. We offer both customized portfolio management and specific security-level recommendations." },
      { q: "How do you incorporate alternatives?", a: "We allocate to alternatives — including private equity, real estate, and hedge funds — where they improve the portfolio's risk-return profile." },
    ],
    related: ["wealth-management", "business-capital-growth"],
  },
  {
    slug: "asset-based-lending",
    title: "Asset-Based Lending",
    tagline: "Unlock liquidity from your balance sheet with flexible asset-based facilities.",
    icon: Scale,
    image: "/gallery/christina-wocintechchat-com-m-bPVM4nOy0Rg.jpg",
    overview:
      "Asset-based lending provides businesses with a flexible, scalable source of working capital secured by accounts receivable, inventory, equipment, or other tangible assets. Our facilities grow with your business, providing greater liquidity than traditional cash-flow loans. For companies experiencing rapid growth, seasonal fluctuations, or transition periods, ABL offers the financial flexibility to execute with confidence.",
    features: [
      "Accounts receivable financing",
      "Inventory & equipment lending",
      "Revolving credit facilities",
      "Seasonal & growth surge facilities",
      "Cross-border & trade finance",
      "Special situations & turnaround financing",
    ],
    benefits: [
      { title: "Scalable Liquidity", desc: "Borrowing base grows with your business. More sales = more availability." },
      { title: "Speed & Flexibility", desc: "Facilities can be established in 3-4 weeks with flexible covenant structures." },
      { title: "Less Dilutive", desc: "Debt-based financing avoids the dilution of equity financing." },
      { title: "Complementary Capital", desc: "ABL can be layered with other capital sources to maximize total liquidity." },
    ],
    process: [
      { step: "01", title: "Collateral Review", desc: "Assessment of eligible assets, advance rates, and valuation methodology." },
      { step: "02", title: "Facility Sizing", desc: "Determination of appropriate facility size, advance rates, and reporting cadence." },
      { step: "03", title: "Field Exam", desc: "On-site collateral examination and operational assessment by our team." },
      { step: "04", title: "Documentation", desc: "Clean loan agreement with straightforward borrowing base mechanics." },
      { step: "05", title: "Funding & Monitoring", desc: "Initial funding within days of closing. Ongoing collateral monitoring and reporting." },
    ],
    gallery: [
      "/sliders/vitaly-gariev-y7xUr3aDLX.jpg",
      "/mufid-majnun-ji0wcfoW7Zc-unsplash.jpg",
      "/sliders/c-dustin-91AQt9p4Mo8.jpg",
      "/gallery/joao-paulo-m-ramos-paulo-mYt2I8PIPN0.jpg",
    ],
    faqs: [
      { q: "How much can I borrow against my receivables?", a: "Typically 80-90% of eligible accounts receivable and 50-70% of eligible inventory, depending on quality and characteristics." },
      { q: "How quickly can a facility be established?", a: "A new ABL facility can typically be established in 3-4 weeks from initial application." },
      { q: "Will you require personal guarantees?", a: "Generally yes for smaller facilities. Large facilities may be structured on a non-recourse basis with appropriate collateral coverage." },
    ],
    related: ["business-capital-growth", "private-lending"],
  },
];

export const getService = (slug: string) => SERVICES.find(s => s.slug === slug);
export const getRelated = (slugs: string[]) => SERVICES.filter(s => slugs.includes(s.slug));

export const SERVICE_CATEGORIES = [
  "All",
  "Lending",
  "Real Estate",
  "Business Capital",
  "Wealth Management",
  "Investment Advisory",
];
