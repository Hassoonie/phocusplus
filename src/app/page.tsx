import { Hero } from "@/components/home/hero";
import { TrustBar } from "@/components/home/trust-bar";
import { FeaturedProducts } from "@/components/home/featured-products";
import { VolumePricing } from "@/components/home/volume-pricing";
import { CoaSpotlight } from "@/components/home/coa-spotlight";
import { Guarantee } from "@/components/home/guarantee";
import { Testimonials } from "@/components/home/testimonials";
import { LoyaltyTeaser } from "@/components/home/loyalty-teaser";
import { Newsletter } from "@/components/home/newsletter";

export default function HomePage() {
  return (
    <>
      <Hero />
      <TrustBar />
      <FeaturedProducts />
      <VolumePricing />
      <CoaSpotlight />
      <Guarantee />
      <Testimonials />
      <LoyaltyTeaser />
      <Newsletter />
    </>
  );
}
