export interface NavDropdownItem {
  label: string;
  href: string;
}

export interface NavItem {
  label: string;
  href: string;
  items?: NavDropdownItem[];
}

export const HEADER_NAV: NavItem[] = [
  {
    label: "Home",
    href: "#hero",
    items: [
      { label: "Home — Insurance Agency", href: "#hero" },
      { label: "Home — Insurance Broker", href: "#advisor" },
    ],
  },
  {
    label: "Personal",
    href: "#coverage",
    items: [
      { label: "Overview", href: "#coverage" },
      { label: "Auto", href: "#free-quote" },
      { label: "Home", href: "#coverage" },
      { label: "Renters", href: "#risks" },
      { label: "Condo", href: "#risks" },
      { label: "Umbrella", href: "#faq" },
      { label: "Life", href: "#coverage" },
    ],
  },
  {
    label: "Business",
    href: "#coverage",
    items: [
      { label: "Overview", href: "#coverage" },
      { label: "General Liability", href: "#risks" },
      { label: "Commercial Property", href: "#coverage" },
      { label: "Commercial Auto", href: "#risks" },
      { label: "Workers' Comp", href: "#risks" },
      { label: "Cyber", href: "#news" },
    ],
  },
  {
    label: "Claims",
    href: "#service-center",
    items: [
      { label: "Overview", href: "#service-center" },
      { label: "File a New Claim", href: "#service-center" },
      { label: "Track Claim Status", href: "#service-center" },
      { label: "Emergency Guidelines", href: "#faq" },
      { label: "FAQ", href: "#faq" },
    ],
  },
  {
    label: "About",
    href: "#advisor",
    items: [
      { label: "Our Story", href: "#independent-agent" },
      { label: "Our Team", href: "#advisor" },
      { label: "Contact", href: "#free-quote" },
      { label: "Careers", href: "#footer" },
      { label: "News & Resources", href: "#news" },
    ],
  },
  {
    label: "Contact",
    href: "#free-quote",
  },
];

export const PHONE_DISPLAY = "(212) 555-1234";
export const PHONE_HREF = "tel:+12125551234";

export const HERO_HIGHLIGHTS = [
  "Top-rated carriers up to $1m",
  "Dedicated local agents",
  "24/7 claims support line",
];

export const CARRIER_LOGOS = [
  { name: "Progressive", src: "/images/Progressive.svg", width: 156, height: 24 },
  { name: "Travelers", src: "/images/Travelers_1.svg", width: 146, height: 28 },
  { name: "Nationwide", src: "/images/Nationwide.svg", width: 148, height: 32 },
];

export interface CoverageOption {
  id: string;
  title: string;
  description: string;
  image: string;
  href: string;
  icon: "home" | "car" | "business" | "life";
}

export const COVERAGE_OPTIONS: CoverageOption[] = [
  {
    id: "home",
    title: "Home Insurance",
    description:
      "Protection for your most valuable asset. Coverage for homeowners and renters.",
    image: "/images/GettyImages-1166772045.jpg",
    href: "#free-quote",
    icon: "home",
  },
  {
    id: "auto",
    title: "Auto Insurance",
    description:
      "Best coverage, great rates for your vehicles. Protect yourself against the unexpected.",
    image: "/images/GettyImages-1212148921.jpg",
    href: "#free-quote",
    icon: "car",
  },
  {
    id: "business",
    title: "Business Insurance",
    description:
      "Leave your commercial worries to us. Custom policies for local businesses.",
    image: "/images/GettyImages-2271620368.jpg",
    href: "#free-quote",
    icon: "business",
  },
  {
    id: "life",
    title: "Life Insurance",
    description:
      "Secure your family's financial future. Term and whole life policies tailored to you.",
    image: "/images/GettyImages-2176986000.jpg",
    href: "#free-quote",
    icon: "life",
  },
];

export interface StatItem {
  value: string;
  suffix: string;
  label: string;
}

export const AGENCY_STATS: StatItem[] = [
  { value: "25", suffix: "+", label: "Years of Local Experience" },
  { value: "5k", suffix: "+", label: "Active Policies Written" },
  { value: "98", suffix: "%", label: "Client Retention Rate" },
];

export const ADVISOR_BADGES = [
  "Licensed Agent",
  "15+ Years Experience",
  "4.9 Client Rating",
];

export interface ProcessStep {
  id: string;
  title: string;
  description: string;
  icon: "needs" | "scan" | "shield";
  href: string;
}

export const PROCESS_STEPS: ProcessStep[] = [
  {
    id: "needs",
    title: "Tell us your needs",
    description:
      "Provide basic info about what you wish to protect through our short, guided assessment. No complicated forms, just the essentials to get you started.",
    icon: "needs",
    href: "#free-quote",
  },
  {
    id: "scan",
    title: "We scan the market",
    description:
      "We compare quotes and coverage across dozens of trusted carriers to find the policies that actually fit your needs. You see real options side by side — no guesswork, no pressure, no fine print buried at the bottom.",
    icon: "scan",
    href: "#free-quote",
  },
  {
    id: "coverage",
    title: "You get the best coverage",
    description:
      "Choose the policy that's right for you and we handle the rest — paperwork, activation, and ongoing support. One point of contact from day one through every renewal and claim.",
    icon: "shield",
    href: "#free-quote",
  },
];

export const QUOTE_CARRIERS = [
  "Not Currently Insured",
  "State Farm",
  "GEICO",
  "Progressive",
  "Allstate",
  "Liberty Mutual",
  "Travelers",
  "Nationwide",
  "Farmers Insurance",
  "American Family",
  "Other Carrier",
];

export const VEHICLE_COUNTS = [
  "1 Vehicle",
  "2 Vehicles",
  "3 Vehicles",
  "4 Vehicles",
  "5+ Vehicles",
];

export const PROPERTY_TYPES = [
  "Single-Family Home",
  "Condominium (Condo)",
  "Townhouse",
  "Multi-Family Home (Duplex / Triplex)",
  "Apartment / Rental (Renters Coverage)",
  "Mobile / Manufactured Home",
  "Landlord / Investment Property",
  "Seasonal / Vacation Home",
  "Other Property Type",
];

export const INDUSTRY_TYPES = [
  "Construction & General Contracting",
  "Restaurant, Bar & Food Services",
  "Retail Store & E-commerce",
  "Professional Services (Legal, Accounting, Consulting)",
  "Technology, Software & IT Services",
  "Healthcare & Medical Practices",
  "Real Estate & Property Management",
  "Auto Repair & Dealerships",
  "Manufacturing & Wholesale Distribution",
  "Personal Care & Beauty (Salons, Spas)",
  "Fitness, Sports & Recreation",
  "Transportation, Trucking & Logistics",
  "Cleaning & Janitorial Services",
  "Other / General Business",
];

export const QUOTE_CALL_BENEFITS = [
  "20+ Carriers Compared Instantly",
  "Unbiased, Independent Advice",
  "100% Free Coverage Review",
];

export interface Testimonial {
  quote: string;
  author: string;
  avatar: string;
  rating: number;
}

export const TESTIMONIALS: Testimonial[] = [
  {
    quote:
      "\"Love InsuraCore. Price was a couple of hundred less than my other quote for the home too!\"",
    author: "Dominic, 32",
    avatar: "/images/luca-nicoletti-EqLXRA41jrA-unsplash.jpg",
    rating: 5,
  },
  {
    quote:
      "\"Easiest experience I've ever had getting life insurance! The team said it would take 15 minutes and they meant it. Would definitely use again.\"",
    author: "Eliot, 33",
    avatar: "/images/nartan-buyukyildiz-hr_feH2URs0-unsplash.jpg",
    rating: 5,
  },
  {
    quote:
      "\"I recently took out InsuraCore for a business trip. It has everything I was looking for and was really easy to understand what was covered.\"",
    author: "Fiona, 55",
    avatar: "/images/GettyImages-2193548212.jpg",
    rating: 5,
  },
  {
    quote:
      "\"Switching our family auto and homeowners policies saved us over $640 a year with higher liability limits and zero paperwork headaches.\"",
    author: "Marcus, 41",
    avatar: "/images/luca-nicoletti-EqLXRA41jrA-unsplash.jpg",
    rating: 5,
  },
];

export interface HotspotPoint {
  id: string;
  title: string;
  description: string;
  href: string;
  xPercent: number;
  yPercent: number;
  horizontal: "left" | "right";
  vertical: "top" | "bottom";
  tooltipPosition: "left" | "right" | "bottom";
}

export interface RiskAssetTab {
  id: "home" | "auto" | "life" | "business";
  label: string;
  image: string;
  alt: string;
  hotspots: HotspotPoint[];
}

export const RISK_ASSET_TABS: RiskAssetTab[] = [
  {
    id: "home",
    label: "Home",
    image: "/images/Family_gathering_on_stone_patio_2K_20261007125430.jpg",
    alt: "Family gathering on stone patio outside modern home",
    hotspots: [
      {
        id: "fire",
        title: "Fire & Structure",
        description:
          "Inflation and updated building codes make rebuilding far more expensive than standard limits cover. Ensure your policy includes uncapped replacement protection.",
        href: "#free-quote",
        xPercent: 82,
        yPercent: 65,
        horizontal: "left",
        vertical: "top",
        tooltipPosition: "left",
      },
      {
        id: "water",
        title: "Water Backup",
        description:
          "Standard policies exclude sewer backups and drain overflows, leading to costly out-of-pocket repairs. Add dedicated water backup coverage to safeguard finished basements and floors.",
        href: "#free-quote",
        xPercent: 19,
        yPercent: 62,
        horizontal: "left",
        vertical: "top",
        tooltipPosition: "right",
      },
      {
        id: "property",
        title: "Personal Property",
        description:
          "Standard policies cap payouts on electronics, jewelry, and gear below their actual replacement value. Upgrade to scheduled personal property with zero depreciation deductions.",
        href: "#free-quote",
        xPercent: 36,
        yPercent: 43,
        horizontal: "left",
        vertical: "top",
        tooltipPosition: "right",
      },
      {
        id: "liability",
        title: "Severe Liability",
        description:
          "Serious injuries on your property can easily exceed standard home liability caps, exposing personal assets. Extend your coverage limits with an extra layer of umbrella protection.",
        href: "#free-quote",
        xPercent: 62,
        yPercent: 88,
        horizontal: "left",
        vertical: "top",
        tooltipPosition: "bottom",
      },
    ],
  },
  {
    id: "auto",
    label: "Auto",
    image: "/images/Modern_SUV_parked_curbside_2K_20261007123940.jpg",
    alt: "Modern SUV parked curbside",
    hotspots: [
      {
        id: "repairs",
        title: "Smart Vehicle Repairs",
        description:
          "Modern bumper sensors and automated safety systems make even minor fender benders cost thousands. Collision coverage protects your finances from modern parts inflation.",
        href: "#free-quote",
        xPercent: 22,
        yPercent: 56,
        horizontal: "left",
        vertical: "top",
        tooltipPosition: "right",
      },
      {
        id: "uninsured",
        title: "Uninsured Drivers",
        description:
          "Over 12% of drivers carry zero coverage, leaving you stuck with medical bills and repair fees after a crash. Uninsured motorist protection covers your losses directly.",
        href: "#free-quote",
        xPercent: 10,
        yPercent: 40,
        horizontal: "right",
        vertical: "top",
        tooltipPosition: "left",
      },
      {
        id: "catastrophic",
        title: "Catastrophic Liability",
        description:
          "Multi-vehicle accidents quickly exhaust standard policy maximums, leaving future wages vulnerable to judgments. Lock in higher defense limits that safeguard your net worth.",
        href: "#free-quote",
        xPercent: 52,
        yPercent: 36,
        horizontal: "left",
        vertical: "top",
        tooltipPosition: "left",
      },
    ],
  },
  {
    id: "life",
    label: "Life",
    image: "/images/Family_doing_homework_at_home_2K_20261007123009.jpg",
    alt: "Family doing homework together at home",
    hotspots: [
      {
        id: "income",
        title: "Income Security",
        description:
          "If your income stops unexpectedly, your family's daily lifestyle, food, and bills shouldn't suffer. Term life replaces lost earnings so your loved ones remain fully secure.",
        href: "#free-quote",
        xPercent: 35,
        yPercent: 41,
        horizontal: "right",
        vertical: "top",
        tooltipPosition: "left",
      },
      {
        id: "mortgage",
        title: "Mortgage Guarantee",
        description:
          "Ensure your family keeps their home without worrying about foreclosure or remaining bank loans. Match your policy term to your mortgage balance for complete peace of mind.",
        href: "#free-quote",
        xPercent: 87,
        yPercent: 33,
        horizontal: "left",
        vertical: "bottom",
        tooltipPosition: "left",
      },
      {
        id: "education",
        title: "Education Funds",
        description:
          "Rising college tuition and child care costs require consistent funding over decades. Lock in early coverage to guarantee their education is funded no matter what happens.",
        href: "#free-quote",
        xPercent: 54,
        yPercent: 69,
        horizontal: "left",
        vertical: "top",
        tooltipPosition: "bottom",
      },
    ],
  },
  {
    id: "business",
    label: "Business",
    image: "/images/Employee_serving_in_modern_cafe_2K_20261007122930.jpg",
    alt: "Employee serving customer in a modern cafe",
    hotspots: [
      {
        id: "premises",
        title: "Premises Liability",
        description:
          "A single customer slip or damaged third-party property can lead to devastating legal battles. General liability covers defense costs, settlements, and customer medical care.",
        href: "#free-quote",
        xPercent: 22,
        yPercent: 32,
        horizontal: "left",
        vertical: "bottom",
        tooltipPosition: "right",
      },
      {
        id: "injuries",
        title: "Employee Injuries",
        description:
          "On-the-job injuries trigger mandatory medical care and wage replacement that standard business insurance excludes. Workers' comp shields your payroll from statutory liabilities.",
        href: "#free-quote",
        xPercent: 32,
        yPercent: 34,
        horizontal: "right",
        vertical: "top",
        tooltipPosition: "left",
      },
      {
        id: "cyber",
        title: "Cyber Attacks",
        description:
          "Small businesses are prime targets for ransomware and compromised client data. Cyber coverage manages notification costs, ransom demands, and legal investigations.",
        href: "#free-quote",
        xPercent: 61,
        yPercent: 44,
        horizontal: "left",
        vertical: "top",
        tooltipPosition: "left",
      },
      {
        id: "commercial-auto",
        title: "Commercial Vehicle Risk",
        description:
          "Personal auto policies routinely deny claims if an accident happens during work deliveries or client runs. Commercial auto guarantees your business vehicles and drivers stay covered.",
        href: "#free-quote",
        xPercent: 19,
        yPercent: 33,
        horizontal: "left",
        vertical: "top",
        tooltipPosition: "right",
      },
    ],
  },
];

export interface NewsArticle {
  id: string;
  title: string;
  excerpt: string;
  image: string;
  href: string;
}

export const NEWS_ARTICLES: NewsArticle[] = [
  {
    id: "auto-premiums",
    title: "5 Tips for Lowering Your Auto Insurance Premiums",
    excerpt:
      "How simple adjustments to your driving and policy can save you hundreds.",
    image: "/images/jan-baborak-4STq2B24S1k-unsplash.jpg",
    href: "#free-quote",
  },
  {
    id: "flood-insurance",
    title: "Do You Really Need Flood Insurance in New York?",
    excerpt:
      "What you need to know about flood coverage in standard home policies.",
    image: "/images/pexels-gvgraphica-9769713.jpg",
    href: "#free-quote",
  },
  {
    id: "cyber-insurance",
    title: "Cyber Insurance for Small Businesses: Do You Need It?",
    excerpt:
      "What a cyber policy covers and why small companies are targets too.",
    image: "/images/Business_owner_working_on_laptop_2K_20261016183355.jpg",
    href: "#free-quote",
  },
];

export interface ServiceCenterAction {
  id: string;
  label: string;
  icon: "login" | "pay" | "id" | "cert" | "review" | "change";
  href: string;
}

export const SERVICE_CENTER_ACTIONS: ServiceCenterAction[] = [
  { id: "login", label: "Client Login", icon: "login", href: "#free-quote" },
  { id: "pay", label: "Pay Bill", icon: "pay", href: "#free-quote" },
  { id: "id", label: "Auto ID Card", icon: "id", href: "#free-quote" },
  { id: "cert", label: "Get Certificate", icon: "cert", href: "#free-quote" },
  { id: "review", label: "Policy Review", icon: "review", href: "#free-quote" },
  { id: "change", label: "Policy Change", icon: "change", href: "#free-quote" },
];

export interface FaqItem {
  question: string;
  answer: string;
}

export const FAQ_ITEMS: FaqItem[] = [
  {
    question: "What does personal auto insurance cover?",
    answer:
      "Most auto policies cover four core areas: liability (damage or injury you cause to others), collision (damage to your own car from an accident), comprehensive (theft, weather, vandalism), and medical payments. Coverage limits vary widely — we'll help you match them to your actual risk, not a default template.",
  },
  {
    question: "Do I need flood insurance for my home?",
    answer:
      "Probably, even if you're not in a designated flood zone. Standard homeowners policies don't cover flood damage, and over 25% of flood claims come from low- or moderate-risk areas. If your home has a basement, sits near any waterway, or you live in the Northeast, it's worth a conversation.",
  },
  {
    question: "How much does a typical policy cost?",
    answer:
      "It depends — and anyone who quotes a number without asking about your home, vehicles, location, and coverage needs isn't giving you a real answer. We compare quotes across multiple carriers and find the right balance of price and protection. Most clients are surprised by how much they save.",
  },
  {
    question: "Does my auto insurance cover rental cars?",
    answer:
      "Usually yes, for personal rentals within the US — your existing liability and collision coverage typically extends to the rental. But it gets murkier with international trips, business rentals, or premium vehicles. Always worth a quick call before you decline the counter coverage at the airport.",
  },
  {
    question: "What is umbrella insurance and do I need it?",
    answer:
      "Umbrella insurance adds an extra layer of liability protection on top of your home and auto policies — typically $1M or more. It's not just for the wealthy: if you own a home, drive regularly, have teen drivers, or have savings worth protecting, a lawsuit can quickly exceed standard limits. For most clients, it costs less than $25/month.",
  },
  {
    question: "Can I bundle my home and auto insurance?",
    answer:
      "Yes, and in most cases you should. Bundling typically saves 10–25% and simplifies billing, renewals, and claims. We'll check whether bundling with one carrier actually beats keeping them separate — sometimes it doesn't, and we'll tell you either way.",
  },
];

export interface FooterColumn {
  title: string;
  icon: "personal" | "business" | "claims" | "about";
  links: NavDropdownItem[];
}

export const FOOTER_COLUMNS: FooterColumn[] = [
  {
    title: "Personal",
    icon: "personal",
    links: [
      { label: "Auto", href: "#free-quote" },
      { label: "Home", href: "#coverage" },
      { label: "Renters", href: "#risks" },
      { label: "Condo", href: "#risks" },
      { label: "Umbrella", href: "#faq" },
      { label: "Life", href: "#coverage" },
    ],
  },
  {
    title: "Business",
    icon: "business",
    links: [
      { label: "General Liability", href: "#risks" },
      { label: "Commercial Property", href: "#coverage" },
      { label: "Commercial Auto", href: "#risks" },
      { label: "Workers' Comp", href: "#risks" },
      { label: "Cyber", href: "#news" },
    ],
  },
  {
    title: "Claims",
    icon: "claims",
    links: [
      { label: "File a New Claim", href: "#service-center" },
      { label: "Track Claim Status", href: "#service-center" },
      { label: "Emergency Guidelines", href: "#faq" },
      { label: "FAQ", href: "#faq" },
    ],
  },
  {
    title: "About",
    icon: "about",
    links: [
      { label: "Our Story", href: "#independent-agent" },
      { label: "Our Team", href: "#advisor" },
      { label: "Contact", href: "#free-quote" },
      { label: "Careers", href: "#footer" },
      { label: "News & Resources", href: "#news" },
    ],
  },
];
