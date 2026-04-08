import Link from "next/link";
import { FileCheck, Download, ExternalLink, ArrowRight } from "lucide-react";
import { Container } from "@/components/ui/container";
import { Button } from "@/components/ui/button";
import { FadeIn } from "@/components/animations/fade-in";

export function CoaSpotlight() {
  return (
    <section className="py-20 lg:py-28 bg-bg-secondary/50 border-y border-border-default">
      <Container>
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Left — Text */}
          <FadeIn>
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-success/10 border border-success/20 mb-6">
                <FileCheck size={14} className="text-success" />
                <span className="text-xs font-semibold text-success uppercase tracking-wider">
                  Verified Quality
                </span>
              </div>

              <h2 className="text-3xl lg:text-4xl font-bold tracking-tight leading-tight">
                Every Product.
                <br />
                Every Batch.
                <br />
                <span className="brand-gradient-text">Verified.</span>
              </h2>

              <p className="mt-6 text-text-secondary leading-relaxed max-w-md">
                Transparency isn&apos;t optional. Every product ships with a
                Certificate of Analysis from independent third-party
                laboratories. View purity results, verify batch numbers, and
                download full reports.
              </p>

              <div className="mt-8 space-y-3">
                {[
                  "HPLC analysis for every batch",
                  "Independent third-party laboratory testing",
                  "Downloadable COA PDFs with every order",
                  "Publicly verifiable batch numbers",
                ].map((item) => (
                  <div key={item} className="flex items-center gap-3">
                    <div className="w-1.5 h-1.5 rounded-full bg-brand-teal shrink-0" />
                    <span className="text-sm text-text-secondary">{item}</span>
                  </div>
                ))}
              </div>

              <div className="mt-8">
                <Link href="/lab-results">
                  <Button variant="secondary">
                    View All Lab Results
                    <ArrowRight size={16} />
                  </Button>
                </Link>
              </div>
            </div>
          </FadeIn>

          {/* Right — COA Preview Card */}
          <FadeIn delay={0.2} direction="right">
            <div className="relative">
              {/* COA Document Preview */}
              <div className="bg-bg-surface rounded-card border border-border-default p-6 shadow-elevated">
                <div className="flex items-center justify-between mb-6">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-lg bg-brand-teal/10 flex items-center justify-center">
                      <FileCheck size={20} className="text-brand-teal" />
                    </div>
                    <div>
                      <p className="text-sm font-bold text-text-primary">
                        Certificate of Analysis
                      </p>
                      <p className="text-xs text-text-tertiary">
                        BPC-157 — Batch #PHO-2024-0847
                      </p>
                    </div>
                  </div>
                  <span className="px-2.5 py-1 rounded-full bg-success/10 text-success text-[10px] font-bold border border-success/20">
                    VERIFIED
                  </span>
                </div>

                {/* Result Rows */}
                <div className="space-y-3">
                  {[
                    { label: "Purity (HPLC)", value: "99.3%", status: "pass" },
                    { label: "Endotoxin", value: "<0.5 EU/mg", status: "pass" },
                    { label: "Heavy Metals", value: "<10 ppm", status: "pass" },
                    { label: "Sterility", value: "Negative", status: "pass" },
                  ].map((row) => (
                    <div
                      key={row.label}
                      className="flex items-center justify-between py-2.5 px-4 rounded-lg bg-bg-elevated/50"
                    >
                      <span className="text-xs text-text-secondary">
                        {row.label}
                      </span>
                      <div className="flex items-center gap-2">
                        <span className="text-xs font-bold text-text-primary font-mono">
                          {row.value}
                        </span>
                        <span className="w-1.5 h-1.5 rounded-full bg-success" />
                      </div>
                    </div>
                  ))}
                </div>

                <div className="mt-6 pt-4 border-t border-border-default flex items-center justify-between">
                  <div className="text-xs text-text-tertiary">
                    <span className="text-text-secondary font-medium">Lab:</span>{" "}
                    Janoshik Analytical
                    <br />
                    <span className="text-text-secondary font-medium">Date:</span>{" "}
                    March 15, 2024
                  </div>
                  <div className="flex gap-2">
                    <button className="p-2 rounded-lg bg-bg-elevated hover:bg-bg-elevated/80 text-text-secondary hover:text-brand-teal transition-colors">
                      <Download size={16} />
                    </button>
                    <button className="p-2 rounded-lg bg-bg-elevated hover:bg-bg-elevated/80 text-text-secondary hover:text-brand-teal transition-colors">
                      <ExternalLink size={16} />
                    </button>
                  </div>
                </div>
              </div>

              {/* Decorative shadow glow */}
              <div className="absolute -inset-4 -z-10 rounded-2xl bg-brand-teal/[0.03] blur-xl" />
            </div>
          </FadeIn>
        </div>
      </Container>
    </section>
  );
}
