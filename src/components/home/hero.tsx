"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

export function Hero() {
  return (
    <section className="relative pt-16 pb-24 lg:pt-28 lg:pb-36 overflow-hidden">
      {/* Minimal ambient light */}
      <div className="absolute top-0 right-0 w-[40vw] h-[40vw] rounded-full bg-brand-teal/[0.03] blur-[100px] pointer-events-none" />

      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        {/* Overline */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.1 }}
          className="text-center text-xs tracking-[0.25em] uppercase text-text-tertiary mb-8"
        >
          Research-grade compounds &mdash; Verified purity &mdash; Third-party tested
        </motion.p>

        {/* Headline — editorial serif, large, centered */}
        <motion.h1
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
          className="text-center font-display text-5xl sm:text-6xl md:text-7xl lg:text-8xl leading-[0.95] tracking-tight"
        >
          Precision peptides,
          <br />
          <span className="italic text-accent-primary">independently</span> verified.
        </motion.h1>

        {/* Subline */}
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.45, ease: [0.22, 1, 0.36, 1] }}
          className="mt-8 text-center text-lg sm:text-xl text-text-secondary max-w-lg mx-auto leading-relaxed"
        >
          Every batch ships with a Certificate of Analysis. No exceptions.
        </motion.p>

        {/* CTA row */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.65 }}
          className="mt-10 flex justify-center gap-4"
        >
          <Link
            href="/products"
            className="inline-flex items-center gap-2 brand-gradient-bg text-white text-sm font-semibold px-7 py-3.5 rounded-pill hover:opacity-90 transition-opacity"
          >
            Shop Peptides
            <ArrowRight size={16} />
          </Link>
          <Link
            href="/lab-results"
            className="inline-flex items-center gap-2 border border-border-default text-text-primary text-sm font-semibold px-7 py-3.5 rounded-pill hover:border-accent-primary hover:text-accent-primary transition-colors"
          >
            Lab Results
          </Link>
        </motion.div>

        {/* Quiet social proof — just a line, not avatar stack */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.9 }}
          className="mt-14 text-center text-xs text-text-tertiary"
        >
          Trusted by 2,400+ researchers &amp; labs across the US
        </motion.p>

        {/* Thin rule to end the hero */}
        <motion.div
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: 1, delay: 1.1, ease: [0.22, 1, 0.36, 1] }}
          className="mt-16 mx-auto w-24 h-px bg-border-default origin-center"
        />
      </div>
    </section>
  );
}
