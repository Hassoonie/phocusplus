import { Hero } from "@/components/home/hero";
import { TrustBar } from "@/components/home/trust-bar";
import { FeaturedProducts } from "@/components/home/featured-products";
import { CoaSpotlight } from "@/components/home/coa-spotlight";
import { LoyaltyTeaser } from "@/components/home/loyalty-teaser";
import { Newsletter } from "@/components/home/newsletter";

export default function HomePage() {
  return (
    <>
      <Hero />
      <TrustBar />
      <FeaturedProducts />
      <CoaSpotlight />
      <LoyaltyTeaser />
      <Newsletter />
    </>
  );
}
