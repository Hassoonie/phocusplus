"use client";

import { Star, Quote } from "lucide-react";
import { Container } from "@/components/ui/container";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { FadeIn, StaggerContainer, StaggerItem } from "@/components/animations/fade-in";

const testimonials = [
  {
    name: "Dr. R. Chen",
    title: "Research Director",
    content:
      "The purity levels are consistently above what we've seen from other suppliers. Having COAs available before purchase is a differentiator we value.",
    rating: 5,
    product: "BPC-157",
    verified: true,
  },
  {
    name: "M. Thompson",
    title: "Lab Manager",
    content:
      "Switched all our peptide sourcing to Phocus after the first order. Same-day processing and the quality is pharmaceutical grade.",
    rating: 5,
    product: "NAD+",
    verified: true,
  },
  {
    name: "K. Patel",
    title: "Research Associate",
    content:
      "The transparency is unmatched. I can verify batch numbers independently, and the Janoshik COAs give me complete confidence in the compounds.",
    rating: 5,
    product: "GHK-Cu",
    verified: true,
  },
];

export function Testimonials() {
  return (
    <section className="py-20 lg:py-28 border-t border-border-default">
      <Container>
        <FadeIn>
          <div className="text-center max-w-2xl mx-auto mb-14">
            <Badge variant="teal" className="mb-3">
              Reviews
            </Badge>
            <h2 className="text-3xl lg:text-4xl font-bold tracking-tight">
              Trusted by Researchers
            </h2>
            <p className="mt-3 text-text-secondary">
              See why labs and researchers choose Phocus for their peptide
              sourcing.
            </p>
          </div>
        </FadeIn>

        <StaggerContainer
          className="grid md:grid-cols-3 gap-5"
          staggerDelay={0.1}
        >
          {testimonials.map((t, i) => (
            <StaggerItem key={i}>
              <Card glow="teal" className="h-full flex flex-col">
                {/* Quote icon */}
                <Quote
                  size={24}
                  className="text-brand-teal/20 mb-4 rotate-180"
                />

                {/* Stars */}
                <div className="flex gap-0.5 mb-3">
                  {Array.from({ length: t.rating }).map((_, j) => (
                    <Star
                      key={j}
                      size={14}
                      className="fill-warning text-warning"
                    />
                  ))}
                </div>

                {/* Review content */}
                <p className="text-sm text-text-secondary leading-relaxed flex-1">
                  &ldquo;{t.content}&rdquo;
                </p>

                {/* Author */}
                <div className="mt-5 pt-4 border-t border-border-default flex items-center justify-between">
                  <div>
                    <p className="text-sm font-bold text-text-primary">
                      {t.name}
                    </p>
                    <p className="text-[10px] text-text-tertiary">
                      {t.title}
                    </p>
                  </div>
                  <div className="flex items-center gap-2">
                    {t.verified && (
                      <Badge variant="success" size="sm">
                        Verified
                      </Badge>
                    )}
                    <Badge variant="default" size="sm">
                      {t.product}
                    </Badge>
                  </div>
                </div>
              </Card>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </Container>
    </section>
  );
}
