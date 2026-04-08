"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Download } from "lucide-react";

export function CoaSpotlight() {
  return (
    <section className="py-24 lg:py-32 bg-bg-dark text-text-inverse overflow-hidden">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="grid lg:grid-cols-5 gap-16 lg:gap-24 items-start">
          {/* Text — takes 2 cols, right-aligned */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="lg:col-span-2 lg:text-right lg:order-2 lg:pt-8"
          >
            <p className="text-xs tracking-[0.2em] uppercase text-white/40 mb-4">
              Transparency
            </p>
            <h2 className="font-display text-4xl lg:text-5xl leading-[1] tracking-tight text-white">
              Every batch tested.
              <br />
              <span className="italic text-brand-teal">Every result public.</span>
            </h2>
            <p className="mt-6 text-white/50 leading-relaxed text-[15px] max-w-sm ml-auto">
              We publish Certificates of Analysis for every product we sell.
              Independent HPLC testing by Janoshik Analytical. Downloadable,
              verifiable, no exceptions.
            </p>
            <Link
              href="/lab-results"
              className="inline-flex items-center gap-2 mt-8 text-sm font-semibold text-brand-teal hover:text-brand-teal/80 transition-colors"
            >
              Browse all lab results <ArrowRight size={15} />
            </Link>
          </motion.div>

          {/* COA card — takes 3 cols */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.15 }}
            className="lg:col-span-3 lg:order-1"
          >
            <div className="rounded-lg border border-white/10 bg-white/[0.04] p-6 sm:p-8">
              <div className="flex items-center justify-between mb-8">
                <div>
                  <p className="text-sm font-semibold text-white">BPC-157</p>
                  <p className="text-xs text-white/40 mt-0.5">Batch #PHO-2024-0847 &middot; March 2024</p>
                </div>
                <span className="text-[10px] font-semibold tracking-wider uppercase text-success bg-success/10 px-3 py-1 rounded-full">
                  Passed
                </span>
              </div>

              <div className="space-y-0">
                {[
                  { test: "Purity (HPLC)", result: "99.3%", pass: true },
                  { test: "Endotoxin", result: "<0.5 EU/mg", pass: true },
                  { test: "Heavy Metals", result: "<10 ppm", pass: true },
                  { test: "Sterility", result: "No growth", pass: true },
                  { test: "Identity (MS)", result: "Confirmed", pass: true },
                ].map((row, i) => (
                  <div
                    key={row.test}
                    className={`flex items-center justify-between py-4 ${i > 0 ? "border-t border-white/5" : ""}`}
                  >
                    <span className="text-[13px] text-white/50">{row.test}</span>
                    <div className="flex items-center gap-3">
                      <span className="text-[13px] font-mono font-semibold text-white">{row.result}</span>
                      <span className="w-1.5 h-1.5 rounded-full bg-success" />
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-6 pt-5 border-t border-white/5 flex items-center justify-between">
                <p className="text-xs text-white/30">
                  Testing lab: Janoshik Analytical &middot; Prague, CZ
                </p>
                <button className="inline-flex items-center gap-1.5 text-xs font-medium text-white/50 hover:text-brand-teal transition-colors">
                  <Download size={13} />
                  PDF
                </button>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
