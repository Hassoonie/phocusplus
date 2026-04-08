"use client";

import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import Link from "next/link";

const tiers = [
  { qty: "3+", discount: "10%", save: "$18", popular: false },
  { qty: "5+", discount: "15%", save: "$45", popular: false },
  { qty: "10+", discount: "20%", save: "$120", popular: false },
  { qty: "20+", discount: "25%", save: "$300", popular: true },
  { qty: "30+", discount: "30%", save: "$540", popular: false },
];

export function VolumePricing() {
  return (
    <section className="py-24 lg:py-32 bg-bg-secondary border-y border-border-default">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="grid lg:grid-cols-5 gap-16 lg:gap-20 items-start">
          {/* Text — right side on desktop */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="lg:col-span-2 lg:order-2 text-center lg:text-right lg:pt-4"
          >
            <p className="text-xs tracking-[0.2em] uppercase text-text-tertiary mb-4">
              Volume Pricing
            </p>
            <h2 className="font-display text-4xl lg:text-5xl tracking-tight">
              Order more,
              <br />
              <span className="italic text-accent-primary">save more.</span>
            </h2>
            <p className="mt-6 text-text-secondary leading-relaxed max-w-sm ml-auto">
              Bulk discounts are applied automatically at checkout.
              The more you order, the lower your cost per unit. No code needed.
            </p>
            <Link
              href="/products"
              className="inline-flex items-center gap-2 mt-8 brand-gradient-bg text-white text-sm font-semibold px-7 py-3.5 rounded-pill hover:opacity-90 transition-opacity"
            >
              Shop now
              <ArrowRight size={15} />
            </Link>
          </motion.div>

          {/* Pricing table — left side */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="lg:col-span-3 lg:order-1"
          >
            <div className="border border-border-default rounded-lg overflow-hidden bg-bg-primary">
              {/* Table header */}
              <div className="grid grid-cols-3 px-5 py-3 bg-bg-secondary text-[11px] font-semibold uppercase tracking-[0.12em] text-text-tertiary border-b border-border-default">
                <span>Quantity</span>
                <span className="text-center">You save</span>
                <span className="text-right">Discount</span>
              </div>

              {/* Rows */}
              {tiers.map((tier, i) => (
                <div
                  key={tier.qty}
                  className={`grid grid-cols-3 items-center px-5 py-4 transition-colors ${
                    i < tiers.length - 1 ? "border-b border-border-default" : ""
                  } ${tier.popular ? "bg-accent-primary/[0.03]" : "hover:bg-bg-secondary/50"}`}
                >
                  <div className="flex items-center gap-3">
                    <span className="text-[15px] font-semibold text-text-primary">
                      {tier.qty}
                    </span>
                    {tier.popular && (
                      <span className="text-[9px] font-bold uppercase tracking-wider text-white bg-accent-primary px-2 py-0.5 rounded-full">
                        Most popular
                      </span>
                    )}
                  </div>
                  <span className={`text-center text-sm font-mono font-semibold ${
                    tier.popular ? "text-accent-primary" : "text-success"
                  }`}>
                    {tier.save}
                  </span>
                  <span className="text-right text-sm font-semibold text-text-primary">
                    {tier.discount}
                  </span>
                </div>
              ))}
            </div>

            <p className="mt-4 text-xs text-text-tertiary text-center lg:text-left">
              Savings calculated on a $60 average product price. Applies to any mix of products.
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
