import type { Metadata } from "next";
import { Container } from "@/components/ui/container";
import { BreadcrumbJsonLd } from "@/components/seo/json-ld";

export const metadata: Metadata = {
  title: "Research Peptides — Full Catalog",
  description:
    "Browse Phocus research peptides. Every product independently tested with 99%+ verified purity. BPC-157, TB-500, NAD+, GHK-Cu, and more.",
  alternates: { canonical: "/products" },
};

export default function ProductsPage() {
  return (
    <section className="py-16 lg:py-24">
      <BreadcrumbJsonLd
        items={[
          { name: "Home", href: "/" },
          { name: "Products", href: "/products" },
        ]}
      />
      <Container>
        <p className="text-xs tracking-[0.15em] uppercase text-text-tertiary mb-4">
          Catalog
        </p>
        <h1 className="font-display text-4xl lg:text-5xl tracking-tight mb-3">
          All Products
        </h1>
        <p className="text-text-secondary max-w-lg mb-12">
          Every product independently tested and verified. Certificates of Analysis available for every batch.
        </p>
        <div className="text-center py-20 text-text-tertiary border border-dashed border-border-default rounded-card">
          Product catalog coming soon.
        </div>
      </Container>
    </section>
  );
}
