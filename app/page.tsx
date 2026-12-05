import HomeHero from "@/components/home/HomeHero";
import StatsBand from "@/components/home/StatsBand";
import NeighborhoodGrid from "@/components/home/NeighborhoodGrid";
import AgentBio from "@/components/home/AgentBio";
import CtaBanner from "@/components/home/CtaBanner";
import RealScoutListings from "@/components/realscout/RealScoutListings";
import BuyerConsultStrip from "@/components/calendly/BuyerConsultStrip";
import WhyChooseUs from "@/components/sections/WhyChooseUs";
import ReviewsSection from "@/components/sections/ReviewsSection";
import FAQSection from "@/components/sections/FAQSection";
import HyperlocalProofSection from "@/components/sections/HyperlocalProof";
import GoogleMapEmbed from "@/components/maps/GoogleMapEmbed";
import { LocalBusinessCtaBar } from "@/components/sections/HyperlocalSections";
import SchemaScript from "@/components/SchemaScript";
import type { Metadata } from "next";
import { homeFaqs, siteConfig } from "@/lib/site-config";
import { buildPageMetadata } from "@/lib/seo";
import { generateBreadcrumbSchema, generateFAQSchema } from "@/lib/schema";

export const metadata: Metadata = buildPageMetadata({
  title: siteConfig.fullName,
  description: siteConfig.description,
  path: "/",
  keywords: [
    "Centennial Hills homes for sale",
    "89131 homes",
    "89143 real estate",
    "89149 Las Vegas",
    "Dr. Jan Duffy",
    "northwest Las Vegas REALTOR",
    "Summerlin West",
    "Red Rock Country Club",
  ],
});

export default function Home() {
  // Trust and community first (reviews + neighborhoods), then live MLS,
  // then advisor proof, FAQ, and visit/CTA — for SEO and buyer engagement.
  return (
    <>
      <SchemaScript
        schema={generateBreadcrumbSchema([{ name: "Home", url: "/" }])}
        id="home-breadcrumb-schema"
      />
      <SchemaScript schema={generateFAQSchema(homeFaqs)} id="home-faq-schema" />
      <main>
        <HomeHero />
        <StatsBand />
        <HyperlocalProofSection />
        <ReviewsSection />
        <NeighborhoodGrid />
        <RealScoutListings />
        <BuyerConsultStrip placement="home-after-listings" />
        <AgentBio />
        <WhyChooseUs />
        <FAQSection
          faqs={homeFaqs}
          title="Centennial Hills Real Estate FAQ"
          subtitle="Direct answers for buyers and sellers in ZIP codes 89131, 89143, and 89149"
        />
        <GoogleMapEmbed />
        <CtaBanner />
        <LocalBusinessCtaBar />
      </main>
    </>
  );
}
