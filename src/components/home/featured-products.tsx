import Link from "next/link";
import { ArrowRight, FlaskConical, ShoppingCart } from "lucide-react";
import { Container } from "@/components/ui/container";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { FadeIn, StaggerContainer, StaggerItem } from "@/components/animations/fade-in";

// Placeholder products — will be replaced with database data
const placeholderProducts = [
  {
    slug: "bpc-157",
    name: "BPC-157",
    category: "Recovery",
    tagline: "Body Protective Compound",
    price: "$60.00",
    compareAt: "$75.00",
    purity: "99.3%",
    stock: "In Stock",
    image: null,
  },
  {
    slug: "tb-500",
    name: "TB-500",
    category: "Recovery",
    tagline: "Thymosin Beta-4 Fragment",
    price: "$55.00",
    compareAt: "$69.00",
    purity: "99.1%",
    stock: "In Stock",
    image: null,
  },
  {
    slug: "nad-plus",
    name: "NAD+",
    category: "Longevity",
    tagline: "Nicotinamide Adenine Dinucleotide",
    price: "$60.00",
    compareAt: null,
    purity: "99.5%",
    stock: "Low Stock",
    image: null,
  },
  {
    slug: "ghk-cu",
    name: "GHK-Cu",
    category: "Longevity",
    tagline: "Copper Peptide Complex",
    price: "$70.00",
    compareAt: "$85.00",
    purity: "99.2%",
    stock: "In Stock",
    image: null,
  },
  {
    slug: "selank",
    name: "Selank",
    category: "Cognitive",
    tagline: "Anxiolytic Neuropeptide",
    price: "$45.00",
    compareAt: null,
    purity: "99.4%",
    stock: "In Stock",
    image: null,
  },
  {
    slug: "cjc-1295",
    name: "CJC-1295",
    category: "Growth",
    tagline: "Growth Hormone Releasing Hormone",
    price: "$80.00",
    compareAt: "$99.00",
    purity: "99.1%",
    stock: "Low Stock",
    image: null,
  },
];

export function FeaturedProducts() {
  return (
    <section className="py-20 lg:py-28">
      <Container>
        <FadeIn>
          <div className="flex items-end justify-between mb-12">
            <div>
              <Badge variant="teal" className="mb-3">Featured</Badge>
              <h2 className="text-3xl lg:text-4xl font-bold tracking-tight">
                Popular Compounds
              </h2>
              <p className="mt-3 text-text-secondary max-w-md">
                Our most requested research peptides, each independently verified for purity.
              </p>
            </div>
            <Link
              href="/products"
              className="hidden sm:flex items-center gap-1.5 text-sm font-medium text-brand-teal hover:text-brand-teal/80 transition-colors"
            >
              View All <ArrowRight size={16} />
            </Link>
          </div>
        </FadeIn>

        <StaggerContainer
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5"
          staggerDelay={0.08}
        >
          {placeholderProducts.map((product) => (
            <StaggerItem key={product.slug}>
              <Link href={`/products/${product.slug}`} className="block group">
                <Card hover glow="teal" padding="none" className="overflow-hidden">
                  {/* Product Image Area */}
                  <div className="relative aspect-[4/3] bg-bg-elevated flex items-center justify-center overflow-hidden">
                    <FlaskConical
                      size={48}
                      className="text-text-tertiary/30 group-hover:text-brand-teal/30 transition-colors duration-500"
                    />
                    {/* Category badge */}
                    <div className="absolute top-3 left-3">
                      <Badge variant="teal" size="sm">
                        {product.category}
                      </Badge>
                    </div>
                    {/* Purity badge */}
                    <div className="absolute top-3 right-3">
                      <span className="px-2 py-0.5 rounded-full bg-success/10 text-success text-[10px] font-bold border border-success/20">
                        {product.purity}
                      </span>
                    </div>
                  </div>

                  {/* Product Info */}
                  <div className="p-5">
                    <h3 className="text-lg font-bold text-text-primary group-hover:text-brand-teal transition-colors">
                      {product.name}
                    </h3>
                    <p className="text-xs text-text-tertiary mt-0.5">
                      {product.tagline}
                    </p>

                    {/* Stock indicator — Scarcity trigger */}
                    {product.stock === "Low Stock" && (
                      <p className="mt-2 text-[10px] font-semibold text-warning flex items-center gap-1">
                        <span className="w-1.5 h-1.5 rounded-full bg-warning animate-pulse" />
                        Only a few left
                      </p>
                    )}

                    <div className="mt-3 flex items-center justify-between">
                      <div className="flex items-baseline gap-2">
                        <span className="text-lg font-bold text-text-primary">
                          {product.price}
                        </span>
                        {/* Anchoring — show compare-at price */}
                        {product.compareAt && (
                          <span className="text-xs text-text-tertiary line-through">
                            {product.compareAt}
                          </span>
                        )}
                      </div>
                      <Button size="sm" variant="secondary" className="gap-1.5 opacity-0 group-hover:opacity-100 transition-opacity">
                        <ShoppingCart size={14} />
                        Add
                      </Button>
                    </div>
                  </div>
                </Card>
              </Link>
            </StaggerItem>
          ))}
        </StaggerContainer>

        <div className="sm:hidden mt-8 text-center">
          <Link href="/products">
            <Button variant="secondary">
              View All Products <ArrowRight size={16} />
            </Button>
          </Link>
        </div>
      </Container>
    </section>
  );
}
