// Site Configuration — Centennial Hills Homes (centennialhillshomesforsale.com)
// NAP must match Google Business Profile. Agent: Dr. Jan Duffy (never Janet).

type HyperlocalProof = { label: string; detail: string };

type HyperlocalConfig = {
  primaryEntity: string;
  primaryZip: string;
  niche: string;
  domainPurpose: string;
  uniqueProofs: HyperlocalProof[];
};

const defaultHyperlocal: HyperlocalConfig = {
  primaryEntity: "Centennial Hills",
  primaryZip: "89144",
  niche: "Centennial Hills NW Las Vegas real estate",
  domainPurpose:
    "Buyer and seller representation in Centennial Hills / NW Las Vegas—not Sun City Summerlin or a generic Las Vegas clone.",
  uniqueProofs: [
    {
      label: "GBP at Center Crossing Rd",
      detail:
        "Verified Centennial Hills Real Estate | Homes by Dr. Jan Duffy at 1490 Center Crossing Rd, Las Vegas, NV 89144 (business.google.com n/6083910225692755965).",
    },
    {
      label: "Center Crossing retail loop",
      detail:
        "Near Downtown Summerlin / Boca Park retail patterns—not Del Webb Sun City golf or rec campuses.",
    },
    {
      label: "Listing ZIPs vs GBP pin",
      detail:
        "GBP pin is 89144; Centennial Hills inventory often lists in 89149/89131/89143—state both deliberately.",
    },
    {
      label: "Centennial Town Center + Park",
      detail:
        "Public retail and Centennial Hills Park amenities—not golf-membership clubs.",
    },
    {
      label: "Dr. Jan Duffy on this domain",
      detail:
        "Centennial Hills specialist CTA (702) 903-1952; brokerage/license in footer.",
    },
  ],
};

function parseHyperlocalEnvJson(
  raw: string | undefined,
): Partial<HyperlocalConfig> | null {
  if (!raw?.trim()) return null;
  try {
    const parsed = JSON.parse(raw) as Partial<HyperlocalConfig>;
    if (parsed.uniqueProofs && !Array.isArray(parsed.uniqueProofs)) {
      return { ...parsed, uniqueProofs: undefined };
    }
    return parsed;
  } catch {
    return null;
  }
}

function resolveHyperlocalConfig(): HyperlocalConfig {
  const fromJson = parseHyperlocalEnvJson(
    process.env.NEXT_PUBLIC_HYPERLOCAL_CONFIG,
  );
  return {
    primaryEntity:
      process.env.NEXT_PUBLIC_HYPERLOCAL_PRIMARY_ENTITY?.trim() ||
      fromJson?.primaryEntity ||
      defaultHyperlocal.primaryEntity,
    primaryZip:
      process.env.NEXT_PUBLIC_HYPERLOCAL_PRIMARY_ZIP?.trim() ||
      fromJson?.primaryZip ||
      defaultHyperlocal.primaryZip,
    niche:
      process.env.NEXT_PUBLIC_HYPERLOCAL_NICHE?.trim() ||
      fromJson?.niche ||
      defaultHyperlocal.niche,
    domainPurpose: fromJson?.domainPurpose || defaultHyperlocal.domainPurpose,
    uniqueProofs: fromJson?.uniqueProofs?.length
      ? fromJson.uniqueProofs
      : defaultHyperlocal.uniqueProofs,
  };
}

export type { HyperlocalConfig, HyperlocalProof };

export const siteConfig = {
  name: "Centennial Hills Homes",
  fullName: "Centennial Hills Real Estate | Homes by Dr. Jan Duffy",
  tagline: "Northwest Las Vegas Luxury & Move-Up Homes",
  logoTitle: "Centennial Hills Real Estate",
  logoSubtitle: "Homes by Dr. Jan Duffy",
  brandLine: "Homes by Dr. Jan Duffy",
  brandName: "Centennial Hills Real Estate",
  shortName: "Centennial Hills Homes",
  domain:
    process.env.NEXT_PUBLIC_SITE_DOMAIN?.trim() ||
    "centennialhillshomesforsale.com",
  url: "https://www.centennialhillshomesforsale.com",
  description:
    "Centennial Hills homes for sale in Las Vegas NV (89131, 89143, 89149). Dr. Jan Duffy, REALTOR® — 1490 Center Crossing Rd. Call (702) 903-1952.",
  // Primary Centennial Hills ZIPs (northwest City of Las Vegas). Office NAP stays 89144.
  // Sources: Flores Group Centennial Hills guide (updated 2026-09-28); drjanetduffy.com Centennial Hills page.
  zipCodes: ["89131", "89143", "89149"],
  priceRange: "$400K-$750K",
  realScoutAgentId: "QWdlbnQtMjI1MDUw",
  realScoutListingsUrl: "https://drjanduffy.realscout.com/",
  directionsUrl:
    "https://www.google.com/maps/dir/?api=1&destination=1490+Center+Crossing+Rd,+Las+Vegas,+NV+89144",
  mapEmbedUrl:
    "https://www.google.com/maps?q=1490+Center+Crossing+Rd,+Las+Vegas,+NV+89144&hl=en&z=15&output=embed",
  /** Link to GBP listing for reviews (update when Place ID is available) */
  googleReviewsUrl:
    "https://www.google.com/maps/search/?api=1&query=1490+Center+Crossing+Rd,+Las+Vegas,+NV+89144",
  hoursLabel: "Daily 8:00 AM – 8:00 PM",
  gbpCid: "6083910225692755965",
  social: {
    facebook: "https://www.facebook.com/drjanduffy",
    instagram: "https://www.instagram.com/drjanduffy",
    linkedin: "https://www.linkedin.com/in/drjanduffy",
  },
  /**
   * Domain-native identity for hyperlocal uniqueness.
   * Override via Vercel env on project prj_TLwp1GexGoCXJHUhc0HdMk4WyOrM:
   * NEXT_PUBLIC_HYPERLOCAL_* / NEXT_PUBLIC_HYPERLOCAL_CONFIG.
   * Proofs must be WRONG on other Duffy domains—do not copy wholesale.
   */
  hyperlocal: resolveHyperlocalConfig(),
};

export const agentInfo = {
  name: "Dr. Jan Duffy",
  title: "REALTOR®",
  license: "S.0197614.LLC",
  phone: "(702) 903-1952",
  phoneFormatted: "(702) 903-1952",
  phoneTel: "tel:+17029031952",
  email: "DrDuffy@CentennialHillsHomesForSale.com",
  brokerage: "Berkshire Hathaway HomeServices Nevada Properties",
};

export const officeInfo = {
  name: "Berkshire Hathaway HomeServices Nevada Properties",
  address: {
    street: "1490 Center Crossing Rd",
    city: "Las Vegas",
    state: "NV",
    zip: "89144",
    full: "1490 Center Crossing Rd, Las Vegas, NV 89144",
  },
  coordinates: {
    lat: 36.2792,
    lng: -115.2744,
  },
  phone: "(702) 903-1952",
  phoneTel: "tel:+17029031952",
};

/** Root-relative static image paths (files in public/) */
export const siteImages = {
  logo: "/logo.svg",
  logoRaster: "/logo.png",
  ogDefault: "/og-image.jpg",
  fallback: "/media/fallback.svg",
  agentHero: "/media/dr-jan-duffy-luxury-real-estate.jpg",
  agentPortrait: "/media/dr-jan-duffy-portrait.png",
  hero: [
    "/media/centennial-hills.jpg",
    "/media/las-vegas-luxury-communities.jpg",
    "/media/dr-jan-duffy-luxury-real-estate.jpg",
  ],
  communities: {
    lasVegasLuxury: "/media/las-vegas-luxury-communities.jpg",
    redRockCountryClub: "/media/red-rock-country-club.jpg",
    theRidges: "/media/the-ridges.jpg",
    summerlinWest: "/media/summerlin-west.jpg",
    centennialHills: "/media/centennial-hills.jpg",
    loneMountain: "/media/lone-mountain.jpg",
    northLasVegas: "/media/north-las-vegas.jpg",
  },
  services: {
    luxuryHomeSales: "/media/luxury-home-sales-dr-jan-duffy.jpg",
    luxuryHomeSellers: "/media/luxury-home-sellers-dr-jan-duffy.jpg",
    californiaEquityBuyers: "/media/california-equity-buyers-dr-jan-duffy.jpg",
    corporateRelocations: "/media/corporate-relocations-dr-jan-duffy.jpg",
    marketAnalysis: "/media/market-analysis-dr-jan-duffy.jpg",
    sameDayShowings: "/media/same-day-showings-dr-jan-duffy.jpg",
    investmentProperties: "/media/investment-properties-dr-jan-duffy.jpg",
  },
} as const;

export function siteImageUrl(path: string): string {
  return `${siteConfig.url}${path.startsWith("/") ? path : `/${path}`}`;
}

/**
 * Google Business Profile review snapshot.
 * Source: GBP knowledge panel for "Centennial Hills Real Estate | Homes by Dr. Jan Duffy",
 * 1490 Center Crossing Rd, checked 2026-09-25 (5.0, 1 review).
 * Do not copy this into AggregateRating JSON-LD. Google's review-snippet docs
 * (updated 2026-09-08) bar self-serving LocalBusiness ratings and ratings
 * imported from other sites. Stars in Search stay off until the profile has 5+ reviews.
 */
export const gbpReviews = {
  ratingValue: 5,
  reviewCount: 1,
  label: "5.0 from 1 Google review",
};

export const agentStats = {
  servingSince: 2008,
  averageRating: gbpReviews.ratingValue,
  reviewCount: gbpReviews.reviewCount,
};

export const valuePropositions = {
  main: "Northwest Las Vegas expertise for buyers and sellers in Centennial Hills — same-day showings, current comps, and a clear next step.",
  trust:
    "Dr. Jan Duffy focuses on Centennial Hills (89131, 89143, 89149) and nearby northwest Las Vegas communities with same-day showings, complimentary market analysis, and clear next steps.",
  expertise:
    "Las Vegas REALTOR® serving move-up buyers and sellers in Centennial Hills, Red Rock Country Club, The Ridges, Summerlin West, Lone Mountain, and North Las Vegas.",
};

/** Primary neighborhoods for this hyperlocal site */
export const neighborhoods = [
  {
    name: "Centennial Hills",
    slug: "centennial-hills",
    description:
      "Northwest Las Vegas with newer homes, parks, and mountain access",
    highlights: ["89131", "89143", "89149", "Parks"],
    image: siteImages.communities.centennialHills,
  },
  {
    name: "Red Rock Country Club",
    slug: "red-rock-country-club",
    description: "Golf-course luxury living near Red Rock Canyon",
    highlights: ["Golf", "Guard-gated", "Custom homes", "Views"],
    image: siteImages.communities.redRockCountryClub,
  },
  {
    name: "The Ridges",
    slug: "the-ridges",
    description: "Ultra-luxury Summerlin community with custom estates",
    highlights: ["Custom estates", "Strip views", "Privacy", "Golf nearby"],
    image: siteImages.communities.theRidges,
  },
  {
    name: "Tournament Hills",
    slug: "tournament-hills",
    description: "Guard-gated custom homes around TPC Summerlin in ZIP 89134",
    highlights: ["89134", "TPC Summerlin", "Guard-gated"],
    image: siteImages.communities.summerlinWest,
  },
  {
    name: "Summerlin West",
    slug: "summerlin-west",
    description: "Established west Summerlin neighborhoods and amenities",
    highlights: ["Trails", "Dining", "Move-up homes", "89135"],
    image: siteImages.communities.summerlinWest,
  },
  {
    name: "Lone Mountain",
    slug: "lone-mountain",
    description: "Convenient northwest location with strong value",
    highlights: ["Central NW", "Commute-friendly", "Variety of price points"],
    image: siteImages.communities.loneMountain,
  },
  {
    name: "North Las Vegas",
    slug: "north-las-vegas",
    description: "Growing area adjacent to Centennial Hills",
    highlights: ["New builds", "Value", "89131–89149"],
    image: siteImages.communities.northLasVegas,
  },
  {
    name: "Summerlin",
    slug: "summerlin",
    description: "Master-planned west Las Vegas with top amenities",
    highlights: ["89135", "Trails", "Downtown Summerlin"],
    image: siteImages.communities.summerlinWest,
  },
  {
    name: "Henderson",
    slug: "henderson",
    description: "Southeast valley city with older neighborhoods",
    highlights: ["Green Valley", "Anthem", "Lake Las Vegas"],
    image: siteImages.communities.lasVegasLuxury,
  },
  {
    name: "Green Valley",
    slug: "green-valley",
    description: "Mature Henderson community with parks and shopping",
    highlights: ["89014", "Golf", "Parks", "Established homes"],
    image: siteImages.communities.lasVegasLuxury,
  },
  {
    name: "Southern Highlands",
    slug: "southern-highlands",
    description: "Guard-gated luxury in southwest Las Vegas",
    highlights: ["89141", "Golf", "Custom homes", "Views"],
    image: siteImages.communities.theRidges,
  },
  {
    name: "Skye Canyon",
    slug: "skye-canyon",
    description: "Newer northwest master plan near Centennial Hills",
    highlights: ["89166", "Trails", "New construction", "Parks"],
    image: siteImages.communities.centennialHills,
  },
  {
    name: "Inspirada",
    slug: "inspirada",
    description: "Henderson master plan with pools and events",
    highlights: ["89044", "Community pools", "Newer builds"],
    image: siteImages.communities.lasVegasLuxury,
  },
  {
    name: "Mountains Edge",
    slug: "mountains-edge",
    description: "Southwest Las Vegas with mountain and Strip views",
    highlights: ["89178", "Trails", "Parks", "Move-up homes"],
    image: siteImages.communities.loneMountain,
  },
];

export const services = [
  {
    name: "Luxury Home Sales",
    slug: "luxury-home-sales",
    description: "Homes $400K–$750K in northwest Las Vegas premier communities",
    icon: "Star",
  },
  {
    name: "Home Buying",
    slug: "buyers",
    description: "Expert guidance for Centennial Hills and northwest Las Vegas buyers",
    icon: "Home",
  },
  {
    name: "Home Selling",
    slug: "sellers",
    description: "Maximize your home's value with professional marketing",
    icon: "TrendingUp",
  },
  {
    name: "Market Analysis",
    slug: "market-analysis",
    description: "Complimentary pricing and neighborhood trend review",
    icon: "BarChart",
  },
  {
    name: "Same-Day Showings",
    slug: "same-day-showings",
    description: "Fast scheduling for qualified buyers",
    icon: "Clock",
  },
  {
    name: "California Equity Buyers",
    slug: "california-equity-buyers",
    description: "Relocation and equity deployment into Las Vegas",
    icon: "Truck",
  },
  {
    name: "Corporate Relocations",
    slug: "corporate-relocations",
    description: "Executive relocation support in northwest Las Vegas",
    icon: "Building",
  },
  {
    name: "Investment Properties",
    slug: "investment-properties",
    description: "Rental and investment opportunities near Centennial Hills",
    icon: "DollarSign",
  },
];

export type FaqItem = { question: string; answer: string };

export const homeFaqs: FaqItem[] = [
  {
    question: "What areas does Dr. Jan Duffy serve in Las Vegas?",
    answer:
      "Dr. Jan Duffy specializes in Centennial Hills and northwest Las Vegas, including ZIP codes 89131, 89143, and 89149, plus nearby Red Rock Country Club, The Ridges, Summerlin West, Lone Mountain, and North Las Vegas.",
  },
  {
    question: "What price range does Dr. Jan Duffy specialize in?",
    answer:
      "Her focus is move-up homes roughly $400K–$750K in Centennial Hills and adjacent northwest Las Vegas communities, with experience across a wider range for buyers and sellers.",
  },
  {
    question: "How quickly can Dr. Jan Duffy schedule property showings?",
    answer:
      "Same-day showings are available for qualified buyers. Executive clients receive flexible scheduling, including evenings and weekends.",
  },
  {
    question: "Does Dr. Jan Duffy provide free market analysis?",
    answer:
      "Yes. Complimentary market analysis is available for buyers and sellers, including comparable sales, pricing strategy, and neighborhood trends for Centennial Hills.",
  },
  {
    question: "What communities does Dr. Jan Duffy serve near Centennial Hills?",
    answer:
      "Red Rock Country Club, The Ridges, Summerlin West, Centennial Hills, Lone Mountain, and North Las Vegas — with deep knowledge of golf-course, guard-gated, and new-build neighborhoods.",
  },
  {
    question: "How do I contact Dr. Jan Duffy's office?",
    answer:
      "Call (702) 903-1952, email DrDuffy@CentennialHillsHomesForSale.com, or visit 1490 Center Crossing Rd, Las Vegas, NV 89144. Office hours are 8:00 AM–8:00 PM daily.",
  },
];

export const commonFAQs = {
  general: homeFaqs,
  buying: homeFaqs.slice(0, 3),
  selling: homeFaqs.slice(3, 6),
};
