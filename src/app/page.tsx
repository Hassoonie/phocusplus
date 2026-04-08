import { Hero } from "@/components/home/hero";
import { TrustBar } from "@/components/home/trust-bar";
import { FeaturedProducts } from "@/components/home/featured-products";
import { CoaSpotlight } from "@/components/home/coa-spotlight";
import { Testimonials } from "@/components/home/testimonials";
import { Guarantee } from "@/components/home/guarantee";
import { LoyaltyTeaser } from "@/components/home/loyalty-teaser";
import { Newsletter } from "@/components/home/newsletter";

export default function HomePage() {
  return (
    <>
      {/* ATTENTION — Hero with value prop + social proof counter */}
      <Hero />

      {/* TRUST — Immediate credibility strip */}
      <TrustBar />

      {/* INTEREST — Show what's available with scarcity/anchoring */}
      <FeaturedProducts />

      {/* AUTHORITY — Prove quality with COA data */}
      <CoaSpotlight />

      {/* SOCIAL PROOF — Researcher testimonials */}
      <Testimonials />

      {/* RISK REVERSAL — Remove purchase anxiety */}
      <Guarantee />

      {/* DESIRE — Loyalty incentive to register */}
      <LoyaltyTeaser />

      {/* ACTION — Capture email for retargeting */}
      <Newsletter />
    </>
  );
}
