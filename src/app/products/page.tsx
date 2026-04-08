import { Container } from "@/components/ui/container";

export const metadata = {
  title: "Products",
  description: "Browse our full catalog of pharmaceutical-grade research peptides.",
};

export default function ProductsPage() {
  return (
    <section className="py-16 lg:py-24">
      <Container>
        <h1 className="text-3xl lg:text-4xl font-bold tracking-tight mb-3">
          All Products
        </h1>
        <p className="text-text-secondary max-w-lg mb-12">
          Pharmaceutical-grade research peptides. Every product independently tested and verified.
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
          {/* Product grid will be populated from database */}
          <div className="col-span-full text-center py-20 text-text-tertiary">
            Product catalog coming soon.
          </div>
        </div>
      </Container>
    </section>
  );
}
