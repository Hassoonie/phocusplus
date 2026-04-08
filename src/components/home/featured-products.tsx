"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, FlaskConical } from "lucide-react";
import { FadeIn } from "@/components/animations/fade-in";

const products = [
  { slug: "bpc-157", name: "BPC-157", category: "Recovery", tagline: "Body Protective Compound", price: 60, purity: "99.3%", lowStock: false },
  { slug: "tb-500", name: "TB-500", category: "Recovery", tagline: "Thymosin Beta-4 Fragment", price: 55, purity: "99.1%", lowStock: false },
  { slug: "nad-plus", name: "NAD+", category: "Longevity", tagline: "Nicotinamide Adenine Dinucleotide", price: 60, purity: "99.5%", lowStock: true },
  { slug: "ghk-cu", name: "GHK-Cu", category: "Longevity", tagline: "Copper Peptide Complex", price: 70, purity: "99.2%", lowStock: false },
  { slug: "selank", name: "Selank", category: "Cognitive", tagline: "Anxiolytic Neuropeptide", price: 45, purity: "99.4%", lowStock: false },
  { slug: "cjc-1295", name: "CJC-1295", category: "Growth", tagline: "Growth Hormone Releasing Hormone", price: 80, purity: "99.1%", lowStock: true },
];

export function FeaturedProducts() {
  return (
    <section className="py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        {/* Section header — right-aligned */}
        <FadeIn>
          <div className="text-right mb-16">
            <p className="text-xs tracking-[0.2em] uppercase text-text-tertiary mb-3">
              Catalog
            </p>
            <h2 className="font-display text-4xl lg:text-5xl tracking-tight">
              What researchers are ordering
            </h2>
          </div>
        </FadeIn>

        {/* Product list — clean table-like rows, not cards */}
        <div className="border-t border-border-default">
          {products.map((p, i) => (
            <motion.div
              key={p.slug}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.06 }}
            >
              <Link
                href={`/products/${p.slug}`}
                className="group grid grid-cols-12 items-center gap-4 py-6 border-b border-border-default hover:bg-bg-secondary/50 transition-colors px-2 -mx-2 rounded-sm"
              >
                {/* Icon + Name */}
                <div className="col-span-5 sm:col-span-4 flex items-center gap-4">
                  <div className="w-10 h-10 rounded-lg bg-bg-secondary flex items-center justify-center shrink-0 group-hover:bg-accent-primary/8 transition-colors">
                    <FlaskConical size={18} className="text-text-tertiary group-hover:text-accent-primary transition-colors" />
                  </div>
                  <div>
                    <span className="text-base font-semibold group-hover:text-accent-primary transition-colors">
                      {p.name}
                    </span>
                    <span className="block text-xs text-text-tertiary mt-0.5 hidden sm:block">{p.tagline}</span>
                  </div>
                </div>

                {/* Category */}
                <div className="col-span-2 hidden sm:block">
                  <span className="text-xs text-text-tertiary tracking-wide uppercase">{p.category}</span>
                </div>

                {/* Purity */}
                <div className="col-span-2 text-right sm:text-center">
                  <span className="text-xs font-mono text-success font-semibold">{p.purity}</span>
                </div>

                {/* Price + low stock */}
                <div className="col-span-3 sm:col-span-2 text-right flex items-center justify-end gap-3">
                  {p.lowStock && (
                    <span className="text-[10px] text-warning font-medium hidden sm:inline-flex items-center gap-1">
                      <span className="w-1 h-1 rounded-full bg-warning animate-pulse" />
                      Low stock
                    </span>
                  )}
                  <span className="text-sm font-semibold">${p.price}</span>
                </div>

                {/* Arrow */}
                <div className="col-span-2 hidden sm:flex justify-end">
                  <ArrowRight size={16} className="text-text-tertiary group-hover:text-accent-primary group-hover:translate-x-1 transition-all" />
                </div>
              </Link>
            </motion.div>
          ))}
        </div>

        <div className="mt-10 text-center">
          <Link
            href="/products"
            className="inline-flex items-center gap-2 text-sm font-semibold text-accent-primary hover:text-accent-hover transition-colors"
          >
            View full catalog <ArrowRight size={15} />
          </Link>
        </div>
      </div>
    </section>
  );
}
