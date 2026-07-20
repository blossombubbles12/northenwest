export type DealCategory = "Private Lending" | "Commercial Real Estate" | "Business Capital" | "Asset-Based Lending";
export type DealRegion = "USA" | "UK" | "Europe" | "North America";

export interface ProjectData {
  slug: string;
  title: string;
  category: DealCategory;
  location: string;
  year: string;
  client: string;
  scope: string;
  coverImage: string;
  summary: string;
  challenge: string;
  solution: string;
  result: string;
  gallery: string[];
  tags: string[];
}

const LOCAL_IMAGES = [
  "/sliders/vitaly-gariev-g-kAqqIRM78-unsplash.jpg",
  "/sliders/memento-media-2pPw5Glro5I.jpg",
  "/sliders/c-dustin-91AQt9p4Mo8.jpg",
  "/gallery/krakenimages-376KN_ISplE.jpg",
  "/gallery/sebastian-herrmann-O2o1hzDA7iE.jpg",
  "/sliders/vitaly-gariev-y7xUr3aDLX.jpg",
];

const coverImage = (index: number) => LOCAL_IMAGES[index % LOCAL_IMAGES.length];

const projectGallery = (index: number) => LOCAL_IMAGES.map((_, i) => LOCAL_IMAGES[(index + i) % LOCAL_IMAGES.length]);

export const PROJECTS: ProjectData[] = [
  {
    slug: "midtown-commercial-refinance",
    title: "Midtown Tower Refinance",
    category: "Commercial Real Estate",
    location: "New York, NY, USA",
    year: "2025",
    client: "Harrison Street Properties LLC",
    scope: "$24M Bridge-to-Permanent Financing",
    coverImage: coverImage(0),
    summary:
      "A $24 million bridge-to-permanent loan secured by a 12-story Class A office tower in Manhattan's Midtown East submarket. The transaction refinanced existing construction debt, provided lease-up capital, and established permanent financing upon stabilization — all within a single structure.",
    challenge:
      "The property was 62% leased at closing, falling below the coverage thresholds required by traditional lenders. The borrower needed a single, flexible capital partner who could provide bridge financing during lease-up and seamlessly convert to permanent financing without additional refinancing risk or transaction costs.",
    solution:
      "Northwest Capital structured a hybrid bridge-to-permanent loan with an initial 24-month interest-only period, a floating-rate bridge tranche, and a forward term conversion at 75% LTV upon reaching 85% occupancy. We underwrote the business plan on a first-loss basis, using our balance sheet to provide speed and certainty that syndicated lenders could not match.",
    result:
      "The property reached 91% occupancy within 14 months. The loan converted to its permanent term on schedule with no additional fees. The borrower saved approximately $340,000 in avoided refinancing costs. Harrison Street has since engaged Northwest Capital for three additional transactions across their portfolio.",
    gallery: projectGallery(0),
    tags: ["Commercial Real Estate", "Bridge Financing", "Stabilization", "Institutional"],
  },
  {
    slug: "healthcare-platform-acquisition",
    title: "Premier Healthcare Acquisition",
    category: "Business Capital",
    location: "Nashville, TN, USA",
    year: "2024",
    client: "Summit Healthcare Partners",
    scope: "$15M Growth Capital & Acquisition Facility",
    coverImage: coverImage(1),
    summary:
      "A $15 million growth capital and acquisition facility provided to Summit Healthcare Partners, a regional operator of outpatient surgery centers. The facility funded the acquisition of three complementary practices and provided working capital for integration, enabling the platform to expand from 4 to 7 facilities in 12 months.",
    challenge:
      "Summit had exhausted their senior credit line and faced a 90-day window to close three acquisitions simultaneously. Traditional lenders required 60+ days for credit committee approval and imposed restrictive covenants that would have limited future growth. The fragmented seller group required cash considerations at close with no ability to carry paper.",
    solution:
      "Northwest Capital structured a blended facility with a revolving acquisition line ($10M) and a term loan ($5M) for working capital and integration. We completed underwriting in 14 days based on management's track record, facility-level cash flows, and the pro-forma of the combined entity. Covenants were structured around total leverage rather than quarterly EBITDA tests, giving management operational flexibility.",
    result:
      "All three acquisitions closed within the required 90-day window. Combined revenues grew from $28M to $52M within 18 months. The platform achieved a 22% EBITDA margin. Summit successfully refinanced with a top-tier healthcare lender at 150 bps lower spread, using the Northwest Capital bridge as a stepping stone to institutional capital.",
    gallery: projectGallery(1),
    tags: ["Healthcare", "Growth Capital", "Acquisition Financing", "Platform Build"],
  },
  {
    slug: "industrial-abl-facility",
    title: "National Distributor ABL Facility",
    category: "Asset-Based Lending",
    location: "Atlanta, GA, USA",
    year: "2024",
    client: "Southeast Distribution Group",
    scope: "$8M Asset-Based Revolving Facility",
    coverImage: coverImage(2),
    summary:
      "An $8 million asset-based revolving credit facility secured against accounts receivable and inventory for a rapidly growing industrial distributor. The facility replaced a cash-flow loan that had been frozen at $3M, providing the borrower with more than double the liquidity to fund a surge in purchase orders from new government contracts.",
    challenge:
      "Southeast Distribution Group had outgrown their existing $3M cash-flow facility amid a 40% revenue surge driven by federal infrastructure spending. Their bank was unable to increase the line due to concentration limits. The company had 60 days to fund nearly $5M in confirmed purchase orders or risk losing the contracts — which represented 35% of projected annual revenue.",
    solution:
      "We established an $8M ABL facility with an 85% advance rate against eligible receivables and 60% against inventory. The facility included a $2M over-advance component for the initial purchase order surge. Field exam and documentation were completed in 18 days. The borrowing base was structured to grow automatically as the government contracts generated new receivables.",
    result:
      "The company fulfilled all government contracts on time, generating $7.2M in revenue. The borrowing base grew to $6.8M within six months. The borrower has since used the facility to finance two additional contract wins, and we have increased the facility to $12M to support continued growth.",
    gallery: projectGallery(2),
    tags: ["Asset-Based Lending", "Industrial", "Government Contracts", "Growth"],
  },
  {
    slug: "luxury-resort-development",
    title: "Coastal Luxury Resort Development",
    category: "Commercial Real Estate",
    location: "Santa Barbara, CA, USA",
    year: "2025",
    client: "Pacific View Capital Group",
    scope: "$42M Construction & Development Financing",
    coverImage: coverImage(3),
    summary:
      "A $42 million construction and development loan for a 98-key luxury boutique resort on the California coast. The project included a destination spa, three dining concepts, and 12 private villas. Northwest Capital provided the full capital stack, including a $32M senior construction loan and $10M in mezzanine financing.",
    challenge:
      "The sponsor needed a single capital partner capable of providing both senior and mezzanine debt simultaneously due to a tight 6-month option period on the land. The coastal location required extensive environmental permitting and coastal commission approvals that added timeline risk. Traditional lenders were reluctant to finance the hospitality component without a signed operator agreement, which the sponsor could not finalize without financing in place.",
    solution:
      "We structured a $32M senior construction loan with a 24-month interest reserve and a $10M mezzanine tranche that included a forward commitment for permanent financing upon stabilization. Our team worked alongside the sponsor's environmental counsel to structure a permitting milestone schedule that released capital in phases aligned with approvals. The combined senior-mezzanine structure allowed the sponsor to close without a pre-signed operator.",
    result:
      "All coastal permits were obtained within the projected timeline. The resort opened in May 2025 with 78% advance bookings for the inaugural season. A nationally recognized luxury operator signed a 20-year management agreement during construction. The project was recognized as 'Development of the Year' by the California Lodging Association.",
    gallery: projectGallery(3),
    tags: ["Commercial Real Estate", "Construction Financing", "Hospitality", "Mezzanine"],
  },
  {
    slug: "tech-enabled-manufacturing-buyout",
    title: "Advanced Manufacturing MBO",
    category: "Business Capital",
    location: "Cleveland, OH, USA",
    year: "2024",
    client: "Precision Manufacturing Management Team",
    scope: "$18M Management Buyout Financing",
    coverImage: coverImage(4),
    summary:
      "An $18 million financing package supporting a management buyout of a precision manufacturing company from its retiring founder. The transaction included a $12M senior term loan, $3M of mezzanine debt, and a $3M revolving credit facility. The management team retained 80% equity with Northwest Capital holding a minority stake alongside key executives.",
    challenge:
      "The founder wanted a clean exit with no retained equity or earn-out, requiring $18M in total consideration. The management team had strong operational experience but limited personal capital. The company had recently invested heavily in automation technology, compressing near-term EBITDA and making traditional cash-flow lenders uncomfortable with the leverage profile.",
    solution:
      "Northwest Capital underwrote the transaction based on the company's post-automation earnings trajectory, customer concentration, and the management team's 20+ years of industry experience. We structured a unitranche facility that blended senior and mezzanine pricing, reducing the blended cost of capital by approximately 180 bps versus a split structure. We also provided a $500k management equity bridge that allowed the team to purchase shares without personal liquidity constraints.",
    result:
      "The transition was seamless — the founder exited on schedule, and the management team maintained operational continuity. Revenue grew 28% in the first year as automation-driven capacity came online. The company added three new Fortune 500 customers. Northwest Capital's minority position was refinanced at 1.6x our original investment within 18 months.",
    gallery: projectGallery(4),
    tags: ["Business Capital", "Management Buyout", "Manufacturing", "Unitranche"],
  },
  {
    slug: "bridge-to-stabilization-multifamily",
    title: "Garden City Multifamily Bridge",
    category: "Private Lending",
    location: "Phoenix, AZ, USA",
    year: "2024",
    client: "Desert Ridge Development LLC",
    scope: "$9M Bridge Loan — Multifamily Value-Add",
    coverImage: coverImage(5),
    summary:
      "A $9 million bridge loan secured by a 142-unit garden-style apartment complex in suburban Phoenix. The borrower needed immediate capital to acquire the property, begin a value-add renovation program, and stabilize occupancy before pursuing permanent agency financing. Northwest Capital funded in 11 days from initial application.",
    challenge:
      "The borrower faced a 15-day close deadline with a motivated seller who had received multiple offers. The property was 73% occupied with significant deferred maintenance and a dated unit mix. Agency lenders required 80%+ occupancy and a completed capital improvement plan before considering financing — a 12-18 month timeline that the borrower could not finance with expensive equity alone.",
    solution:
      "Northwest Capital provided a $9M bridge loan at 68% LTV with a 24-month term, interest-only payments, and a fully funded $800k renovation reserve. Our underwriting focused on the market fundamentals (population growth of 3.2% annually) and the sponsor's track record executing 7 similar repositioning projects. We structured a forward rate lock with an agency lender for the take-out financing, eliminating refinancing risk for the borrower.",
    result:
      "The renovation was completed within 9 months. Occupancy increased to 93% with a 22% rent premium on renovated units. The property was successfully refinanced with an agency loan at 62% LTV and a 30-year amortization. The borrower realized a 2.4x equity multiple on their invested capital within 18 months.",
    gallery: projectGallery(5),
    tags: ["Private Lending", "Multifamily", "Value-Add", "Bridge Loan"],
  },
];

export const getProject = (slug: string) => PROJECTS.find(p => p.slug === slug);
export const CATEGORIES: DealCategory[] = ["Private Lending", "Commercial Real Estate", "Business Capital", "Asset-Based Lending"];
