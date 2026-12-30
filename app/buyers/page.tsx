import RealScoutListings from "@/components/realscout/RealScoutListings";
import CurrentMarketBand from "@/components/seo/CurrentMarketBand";
import Link from "next/link";
import {
  Phone,
  Search,
  FileText,
  Home,
  Key,
  CheckCircle,
  DollarSign,
  Shield,
  MapPin,
  TrendingUp,
  Users,
  Award,
  Clock,
  ArrowRight,
} from "lucide-react";
import type { Metadata } from "next";
import { agentInfo } from "@/lib/site-config";
import { BUYER_CONSULT_LABEL, calendlyUrl } from "@/lib/calendly";

export const metadata: Metadata = {
  alternates: { canonical: "/buyers" },
  title: "Centennial Hills Residential Home Buyers",
  description:
    "Centennial Hills NV residential home buyers get buyer representation from Dr. Jan Duffy. The seller typically pays the commission. Call (702) 903-1952.",
  keywords: [
    "buy home Las Vegas",
    "Las Vegas home buyer",
    " buyer agent",
    "Henderson homes for sale",
    "first time home buyer Las Vegas",
    "California relocation Las Vegas",
    "55+ communities Las Vegas",
  ],
};

const buyerSchema = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: "Home Buying Services Las Vegas",
  provider: {
    "@type": "RealEstateAgent",
    name: "Centennial Hills Real Estate | Homes by Dr. Jan Duffy",
    telephone: "+17029031952",
  },
  areaServed: "Las Vegas, Henderson, Summerlin, Clark County NV",
  serviceType: "Buyer Representation",
};

const buyingSteps = [
  {
    icon: DollarSign,
    title: "Get Pre-Approved for Financing",
    description:
      "Know your budget before you start looking. Dr. Jan connects you with trusted local lenders who offer competitive rates and programs for every situation—FHA, VA, conventional, and down payment assistance programs.",
  },
  {
    icon: Search,
    title: "Define Your Priorities & Search",
    description:
      "Dr. Jan provides access to all MLS listings, off-market opportunities, and new construction. She'll help you identify which Las Vegas neighborhoods match your lifestyle while setting up automated alerts so you never miss a new listing.",
  },
  {
    icon: FileText,
    title: "Tour Properties & Make an Offer",
    description:
      "Dr. Jan's market expertise ensures your offer is competitive yet protects your interests. She negotiates on your behalf to get the best price and terms possible, with contingencies that protect you.",
  },
  {
    icon: Home,
    title: "Due Diligence & Inspections",
    description:
      "Coordinate home inspections, review disclosures, and ensure you understand exactly what you're buying. Dr. Jan helps negotiate repairs or credits if issues arise during the inspection period.",
  },
  {
    icon: Key,
    title: "Close & Get Your Keys",
    description:
      "Dr. Jan coordinates with lenders, title, and escrow to ensure a smooth closing. The typical closing process takes 30-45 days from offer acceptance—then you get the keys to your new Las Vegas home!",
  },
];

const neighborhoods = [
  { name: "Summerlin", href: "/neighborhoods/summerlin-west", description: "Master-planned community with Red Rock views" },
  { name: "Henderson", href: "/neighborhoods/henderson", description: "Parks, trails, and mature streetscapes" },
  { name: "Green Valley", href: "/neighborhoods/green-valley", description: "Mature landscaping, homes from the late 1980s on" },
  { name: "The Ridges", href: "/neighborhoods/the-ridges", description: "Ultra-luxury guard-gated estates" },
  { name: "North Las Vegas", href: "/neighborhoods/north-las-vegas", description: "Newer construction near Centennial Hills" },
  { name: "Southern Highlands", href: "/neighborhoods/southern-highlands", description: "Golf course community" },
];

export default function BuyersPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(buyerSchema) }}
      />
      <main className="pt-24 pb-16">
        <div className="container mx-auto px-4">
          {/* Hero */}
          <div className="max-w-4xl mx-auto text-center mb-16">
            <div className="inline-block bg-blue-100 text-blue-800 px-4 py-2 rounded-full text-sm font-semibold mb-6">
              Centennial Hills Real Estate
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-slate-900 mb-6">
              Centennial Hills Residential Home Buyers
            </h1>
            <p className="text-xl text-slate-600 mb-8">
              Centennial Hills NV residential home buyers work with Dr. Jan Duffy from the first
              tour through closing. Buyer representation is arranged so the seller typically pays
              the commission.
            </p>
            <div className="flex flex-wrap justify-center gap-4 text-sm text-slate-500">
              <span className="flex items-center"><CheckCircle className="h-4 w-4 text-green-500 mr-1" /> Free Buyer Representation</span>
              <span className="flex items-center"><CheckCircle className="h-4 w-4 text-green-500 mr-1" /> Full MLS Access</span>
              <span className="flex items-center"><CheckCircle className="h-4 w-4 text-green-500 mr-1" /> Expert Negotiation</span>
            </div>
            <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <a
                href={calendlyUrl("buyer-consultation-30-min", "buyers")}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-w-[240px] items-center justify-center rounded-xl bg-blue-700 px-6 py-3.5 font-semibold text-white no-underline hover:bg-blue-800"
              >
                {BUYER_CONSULT_LABEL}
                <span className="sr-only"> (opens Calendly in a new tab)</span>
              </a>
              <a
                href={agentInfo.phoneTel}
                className="inline-flex min-w-[200px] items-center justify-center gap-2 rounded-xl border border-slate-300 bg-white px-6 py-3.5 font-semibold text-slate-900 no-underline hover:border-blue-600 hover:text-blue-700"
              >
                <Phone className="h-4 w-4" aria-hidden />
                Call {agentInfo.phone}
              </a>
            </div>
          </div>

          {/* Value Prop */}
          <section className="mb-16 bg-slate-900 text-white rounded-2xl p-8 md:p-12 max-w-5xl mx-auto">
            <div className="grid md:grid-cols-2 gap-8 items-center">
              <div>
                <h2 className="text-3xl font-bold mb-4">Why You Need a Buyer's Agent</h2>
                <p className="text-slate-300 mb-6">
                  Here's what many buyers don't know: having your own agent costs you nothing. The
                  seller pays the commission, but the representation is yours.{" "}
                  <strong>Centennial Hills Real Estate</strong> agents protect your interests,
                  not the seller's. In a competitive market like Las Vegas, having expert 
                  representation can mean the difference between winning your dream home and losing out.
                </p>
                <ul className="space-y-2">
                  {[
                    "Full MLS access + off-market opportunities",
                    "Expert negotiation on your behalf",
                    "Contract and disclosure review",
                    "Inspection coordination and repair negotiation",
                    "Lender and service provider referrals",
                    "Licensed since 2008 · 35 years in Las Vegas",
                  ].map((item) => (
                    <li key={item} className="flex items-center">
                      <CheckCircle className="h-5 w-5 text-green-400 mr-2 flex-shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="bg-slate-800 rounded-lg p-8 text-center">
                <Shield className="h-16 w-16 text-blue-400 mx-auto mb-4" />
                <p className="text-2xl font-bold mb-2">Your Agent, Your Advocate</p>
                <p className="text-slate-400 mb-4">
                  Dr. Jan Duffy works exclusively for your interests throughout the entire
                  transaction—from the first showing to the closing table and beyond.
                </p>
                <div className="text-sm text-slate-500">
                  Licensed since 2008 with Berkshire Hathaway HomeServices Nevada Properties
                </div>
              </div>
            </div>
          </section>

          {/* Buying Process */}
          <section className="mb-16 max-w-5xl mx-auto">
            <h2 className="text-3xl font-bold text-slate-900 mb-4 text-center">
              The Home Buying Process in Las Vegas
            </h2>
            <p className="text-slate-600 text-center max-w-3xl mx-auto mb-8">
              Buying a home is one of the most significant financial decisions you'll make. 
              Understanding the process helps reduce stress and ensures you're prepared at each 
              step. Here's what to expect when purchasing a home in Las Vegas with Dr. Jan Duffy 
              and Centennial Hills Real Estate.
            </p>
            <div className="space-y-6">
              {buyingSteps.map((step, index) => {
                const Icon = step.icon;
                return (
                  <div
                    key={step.title}
                    className="flex gap-6 items-start bg-white border border-slate-200 rounded-lg p-6"
                  >
                    <div className="flex-shrink-0">
                      <div className="bg-blue-100 rounded-full p-4 w-16 h-16 flex items-center justify-center">
                        <Icon className="h-8 w-8 text-blue-600" />
                      </div>
                    </div>
                    <div>
                      <div className="flex items-center gap-3 mb-2">
                        <span className="bg-blue-600 text-white text-sm font-bold px-3 py-1 rounded-full">
                          Step {index + 1}
                        </span>
                        <h3 className="text-xl font-bold text-slate-900">{step.title}</h3>
                      </div>
                      <p className="text-slate-600">{step.description}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </section>

          {/* Neighborhood Guide */}
          <section className="mb-16 bg-slate-50 rounded-2xl p-8 md:p-12 max-w-6xl mx-auto">
            <h2 className="text-3xl font-bold text-slate-900 mb-4 text-center">
              Las Vegas Neighborhoods for Home Buyers
            </h2>
            <p className="text-slate-600 text-center max-w-3xl mx-auto mb-8">
              Las Vegas offers diverse neighborhoods for every lifestyle and budget. Whether you're 
              seeking luxury estates in guard-gated communities, single-family homes near named Clark County schools, 
              or affordable new construction, Dr. Jan helps you find the perfect neighborhood. Here's 
              a quick guide to what each area offers. Request a complimentary CMA for current pricing.
            </p>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
              {neighborhoods.map((neighborhood) => (
                <Link
                  key={neighborhood.name}
                  href={neighborhood.href}
                  className="bg-white rounded-lg p-4 border border-slate-200 hover:border-blue-300"
                >
                  <h3 className="font-bold text-slate-900 mb-2">{neighborhood.name}</h3>
                  <p className="text-slate-600 text-sm">{neighborhood.description}</p>
                </Link>
              ))}
            </div>
            <div className="text-center mt-6">
              <Link
                href="/neighborhoods"
                className="text-blue-600 font-semibold hover:text-blue-700 inline-flex items-center"
              >
                Explore All Neighborhoods <ArrowRight className="h-4 w-4 ml-2" />
              </Link>
            </div>
          </section>

          {/* Buyer Types */}
          <section className="mb-16 max-w-5xl mx-auto">
            <h2 className="text-3xl font-bold text-slate-900 mb-4 text-center">
              Specialized Guidance for Every Buyer
            </h2>
            <p className="text-slate-600 text-center max-w-3xl mx-auto mb-8">
              Different buyers have different needs. A first-time buyer needs education and 
              hand-holding through the process. A California relocator needs tax guidance and 
              neighborhood matching. A luxury buyer needs discretion and access. Dr. Jan Duffy 
              tailors her approach to match your specific situation and goals.
            </p>
            <div className="grid md:grid-cols-3 gap-6">
              <Link
                href="/buyers/california-relocator"
                className="bg-white border border-slate-200 rounded-xl p-6 hover:shadow-lg transition-shadow group"
              >
                <div className="text-3xl mb-4">🌴</div>
                <h3 className="font-bold text-lg text-slate-900 mb-2 group-hover:text-blue-600">
                  California Relocators
                </h3>
                <p className="text-slate-600 text-sm mb-3">
                  0% state income tax, 40-60% lower home prices. See what your CA equity buys in 
                  Las Vegas. Dr. Jan specializes in helping California buyers transition to Nevada.
                </p>
                <span className="text-blue-600 font-semibold text-sm">Learn More →</span>
              </Link>
              <Link
                href="/buyers/first-time-buyers"
                className="bg-white border border-slate-200 rounded-xl p-6 hover:shadow-lg transition-shadow group"
              >
                <div className="text-3xl mb-4">🔑</div>
                <h3 className="font-bold text-lg text-slate-900 mb-2 group-hover:text-blue-600">
                  First-Time Buyers
                </h3>
                <p className="text-slate-600 text-sm mb-3">
                  Down payment assistance programs, FHA/VA loans, and builder incentives explained. 
                  Step-by-step guidance through your first home purchase.
                </p>
                <span className="text-blue-600 font-semibold text-sm">Learn More →</span>
              </Link>
              <Link
                href="/buyers/luxury-homes-las-vegas"
                className="bg-white border border-slate-200 rounded-xl p-6 hover:shadow-lg transition-shadow group"
              >
                <div className="text-3xl mb-4">💎</div>
                <h3 className="font-bold text-lg text-slate-900 mb-2 group-hover:text-blue-600">
                  Luxury Home Buyers
                </h3>
                <p className="text-slate-600 text-sm mb-3">
                  $1M+ properties with discrete service. The Ridges, MacDonald Highlands, Southern 
                  Highlands, and Las Vegas Strip views. Off-market opportunities available.
                </p>
                <span className="text-blue-600 font-semibold text-sm">Learn More →</span>
              </Link>
            </div>
          </section>

          {/* Why Dr. Jan */}
          <section className="mb-16 max-w-5xl mx-auto">
            <h2 className="text-3xl font-bold text-slate-900 mb-4 text-center">
              Why Buy with Centennial Hills Real Estate
            </h2>
            <p className="text-slate-600 text-center max-w-3xl mx-auto mb-8">
              Dr. Jan Duffy works in Centennial Hills, prices from current comps, and is available
              daily from 8:00 AM to 8:00 PM. Call (702) 903-1952.
            </p>
            <div className="grid md:grid-cols-4 gap-6">
              <div className="text-center">
                <div className="bg-blue-100 w-14 h-14 rounded-full flex items-center justify-center mx-auto mb-3">
                  <Award className="h-7 w-7 text-blue-600" />
                </div>
                <h3 className="font-bold text-slate-900 mb-2">Trusted Brand</h3>
                <p className="text-slate-600 text-sm">
                  The only real estate brand backed by Centennial Hills
                </p>
              </div>
              <div className="text-center">
                <div className="bg-blue-100 w-14 h-14 rounded-full flex items-center justify-center mx-auto mb-3">
                  <Users className="h-7 w-7 text-blue-600" />
                </div>
                <h3 className="font-bold text-slate-900 mb-2">Global Network</h3>
                <p className="text-slate-600 text-sm">
                  50,000+ agents worldwide for seamless relocations and referrals
                </p>
              </div>
              <div className="text-center">
                <div className="bg-blue-100 w-14 h-14 rounded-full flex items-center justify-center mx-auto mb-3">
                  <MapPin className="h-7 w-7 text-blue-600" />
                </div>
                <h3 className="font-bold text-slate-900 mb-2">Local Expertise</h3>
                <p className="text-slate-600 text-sm">
                  Dr. Jan has been licensed since 2008 with Berkshire Hathaway HomeServices Nevada
                  Properties, focused on Centennial Hills and northwest Las Vegas.
                </p>
              </div>
              <div className="text-center">
                <div className="bg-blue-100 w-14 h-14 rounded-full flex items-center justify-center mx-auto mb-3">
                  <TrendingUp className="h-7 w-7 text-blue-600" />
                </div>
                <h3 className="font-bold text-slate-900 mb-2">Expert Negotiation</h3>
                <p className="text-slate-600 text-sm">
                  Clear offer strategy, inspection planning, and closing coordination for Centennial
                  Hills buyers.
                </p>
              </div>
            </div>
          </section>

          {/* Expert Quote */}
          <section className="mb-16 max-w-4xl mx-auto">
            <div className="bg-slate-50 rounded-lg p-8">
              <blockquote className="text-lg text-slate-700 italic mb-4">
                "My job isn't just to show you houses—it's to make sure you don't overpay, that you
                understand what you're buying, and that you're protected through every step of the
                transaction. That's what Centennial Hills Real Estate representation means. I treat 
                every client like family and won't stop until we find the right home for your needs."
              </blockquote>
              <cite className="text-slate-900 font-semibold">
                — Dr. Jan Duffy, Centennial Hills Real Estate | Licensed Since 2008
              </cite>
            </div>
          </section>

          <CurrentMarketBand area="Centennial Hills" zipLabel="89144, 89138, 89135" />

          {/* FAQ */}
          <section className="mb-16 max-w-4xl mx-auto">
            <h2 className="text-3xl font-bold text-slate-900 mb-4 text-center">
              Buying a Home in Centennial Hills FAQ
            </h2>
            <p className="text-slate-600 text-center max-w-3xl mx-auto mb-8">
              Get answers to the most common questions from Las Vegas home buyers. If you don't 
              see your question here, call Dr. Jan Duffy at (702) 903-1952 for a free consultation.
            </p>
            <div className="space-y-4">
              {[
                {
                  q: "How much do I need for a down payment in Las Vegas?",
                  a: "Down payments vary by loan type: FHA requires 3.5%, conventional loans typically 3-20%, VA loans 0% for eligible veterans, and USDA loans 0% for rural areas. Nevada also offers down payment assistance programs for first-time buyers. Dr. Jan can connect you with lenders who specialize in low down payment programs.",
                },
                {
                  q: "Should I get pre-approved before looking at homes?",
                  a: "Yes! Pre-approval shows sellers you're serious and gives you a clear budget. In competitive situations, pre-approved buyers have a significant advantage. The process typically takes 1-3 days with proper documentation.",
                },
                {
                  q: "Does Dr. Jan help with new construction purchases?",
                  a: "Yes! Dr. Jan provides free representation for new construction purchases from builders like Toll Brothers, Lennar, and Century Communities. The builder pays her commission, but she works for you—reviewing contracts, negotiating upgrades, and protecting your interests during the build process.",
                },
                {
                  q: "What if I'm relocating from another state?",
                  a: "the global network of 50,000+ agents makes relocations seamless. Dr. Jan can coordinate with agents in your current city while helping you find the perfect Las Vegas home remotely through virtual tours and video calls.",
                },
                {
                  q: "How competitive is the Las Vegas housing market?",
                  a: "Conditions vary by ZIP and price band. Dr. Jan Duffy pulls current days on market and list-to-sale ratios from the MLS for your criteria. Call (702) 903-1952 for a complimentary consultation.",
                },
                {
                  q: "Which Las Vegas neighborhoods have the most parks and amenities?",
                  a: "Summerlin, Henderson (Green Valley, Inspirada), and Centennial Hills offer large park and trail systems and community amenities. School assignments depend on the address, so check zoning with CCSD. Dr. Jan can match you with the right neighborhood based on your priorities—commute, budget, floor plan, and amenities.",
                },
              ].map((faq, index) => (
                <div key={index} className="bg-slate-50 rounded-lg p-6">
                  <h3 className="font-bold text-slate-900 mb-2">{faq.q}</h3>
                  <p className="text-slate-600">{faq.a}</p>
                </div>
              ))}
            </div>
          </section>

          {/* CTA */}
          <section className="text-center bg-slate-900 text-white rounded-2xl p-8 md:p-12 max-w-4xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Tour Centennial Hills Homes with Dr. Jan Duffy</h2>
            <p className="text-xl text-slate-300 mb-8">
              Questions about buying in Las Vegas? Call or text Dr. Jan Duffy for a free buyer
              consultation. Get expert guidance backed by Centennial Hills Real Estate—the 
              seller pays the commission, so representation is free for you.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="tel:+17029031952"
                className="inline-flex items-center justify-center bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 rounded-md font-bold text-lg transition-colors"
              >
                <Phone className="h-5 w-5 mr-2" />
                Call (702) 903-1952
              </a>
              <Link
                href="/contact"
                className="inline-flex items-center justify-center bg-slate-700 hover:bg-slate-600 text-white px-8 py-4 rounded-md font-bold text-lg transition-colors"
              >
                Schedule Consultation
              </Link>
            </div>
            <p className="mt-4 text-slate-400 text-sm">
              Centennial Hills Real Estate
            </p>
          </section>
        </div>

        {/* Last Updated */}
        <div className="text-center text-sm text-slate-500 mt-8">Last Updated: August 2026</div>
      </main>
      <RealScoutListings />
    </>
  );
}
