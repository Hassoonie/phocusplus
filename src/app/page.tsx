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
      <Hero />
      <TrustBar />
      <FeaturedProducts />
      <CoaSpotlight />
      <Guarantee />
      <Testimonials />
      <LoyaltyTeaser />
      <Newsletter />
    </>
  );
}
