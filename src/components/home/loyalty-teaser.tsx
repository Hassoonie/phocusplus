"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

export function LoyaltyTeaser() {
  return (
    <section className="py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-24 items-center">
          {/* Tier visual — left */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="space-y-4"
          >
            {[
              { tier: "Bronze", pts: "0+", mult: "1x", active: true },
              { tier: "Silver", pts: "1,000+", mult: "1.5x", active: false },
              { tier: "Gold", pts: "5,000+", mult: "2x", active: false },
              { tier: "Platinum", pts: "15,000+", mult: "3x", active: false },
            ].map((t) => (
              <div
                key={t.tier}
                className={`flex items-center justify-between py-4 px-5 rounded-lg border transition-colors ${
                  t.active
                    ? "border-accent-primary/30 bg-accent-primary/[0.03]"
                    : "border-border-default hover:border-border-hover"
                }`}
              >
                <div className="flex items-center gap-4">
                  <span className={`text-sm font-semibold ${t.active ? "text-accent-primary" : "text-text-primary"}`}>
                    {t.tier}
                  </span>
                  <span className="text-xs text-text-tertiary">{t.pts} points</span>
                </div>
                <span className="text-sm font-mono font-semibold text-text-primary">{t.mult}</span>
              </div>
            ))}
          </motion.div>

          {/* Text — right */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="text-center lg:text-right"
          >
            <p className="text-xs tracking-[0.2em] uppercase text-text-tertiary mb-4">
              Phocus Rewards
            </p>
            <h2 className="font-display text-4xl lg:text-5xl tracking-tight">
              Every order earns
              <br />
              <span className="italic text-accent-primary">points back.</span>
            </h2>
            <p className="mt-6 text-text-secondary leading-relaxed max-w-sm ml-auto">
              Create an account to start earning. Higher tiers unlock free shipping,
              early access, and bigger multipliers.
            </p>
            <Link
              href="/register"
              className="inline-flex items-center gap-2 mt-8 brand-gradient-bg text-white text-sm font-semibold px-7 py-3.5 rounded-pill hover:opacity-90 transition-opacity"
            >
              Join Phocus Rewards
              <ArrowRight size={15} />
            </Link>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
