"use client";

import Link from "next/link";
import { ArrowRight, Shield, FlaskConical } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { FadeIn } from "@/components/animations/fade-in";

export function Hero() {
  return (
    <section className="relative overflow-hidden min-h-[90vh] flex items-center">
      {/* Background — layered gradient mesh */}
      <div className="absolute inset-0">
        {/* Base gradient */}
        <div className="absolute inset-0 bg-gradient-to-br from-bg-primary via-bg-secondary to-bg-primary" />

        {/* Radial accent glows */}
        <div className="absolute top-1/4 -left-1/4 w-[600px] h-[600px] rounded-full bg-brand-purple/[0.07] blur-[120px]" />
        <div className="absolute bottom-1/4 right-0 w-[500px] h-[500px] rounded-full bg-brand-teal/[0.06] blur-[100px]" />
        <div className="absolute top-0 right-1/3 w-[400px] h-[400px] rounded-full bg-brand-blue/[0.05] blur-[80px]" />

        {/* Grid pattern overlay */}
        <div
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage: `linear-gradient(rgba(90,199,213,0.3) 1px, transparent 1px),
                             linear-gradient(90deg, rgba(90,199,213,0.3) 1px, transparent 1px)`,
            backgroundSize: "60px 60px",
          }}
        />
      </div>

      <Container className="relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left — Text Content */}
          <div className="max-w-xl">
            <FadeIn delay={0.1}>
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-brand-teal/10 border border-brand-teal/20 mb-6">
                <FlaskConical size={14} className="text-brand-teal" />
                <span className="text-xs font-semibold text-brand-teal uppercase tracking-wider">
                  Research-Grade Compounds
                </span>
              </div>
            </FadeIn>

            <FadeIn delay={0.2}>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold leading-[1.05] tracking-tight">
                Precision
                <br />
                <span className="brand-gradient-text">Peptides.</span>
                <br />
                Verified Purity.
              </h1>
            </FadeIn>

            <FadeIn delay={0.35}>
              <p className="mt-6 text-lg text-text-secondary leading-relaxed max-w-md">
                Every batch independently tested. Every product ships with a
                Certificate of Analysis. Pharmaceutical-grade quality you can
                verify.
              </p>
            </FadeIn>

            <FadeIn delay={0.5}>
              <div className="mt-8 flex flex-wrap gap-3">
                <Link href="/products">
                  <Button size="lg" variant="gradient">
                    Explore Products
                    <ArrowRight size={18} />
                  </Button>
                </Link>
                <Link href="/lab-results">
                  <Button size="lg" variant="secondary">
                    View Lab Results
                  </Button>
                </Link>
              </div>
            </FadeIn>

            <FadeIn delay={0.65}>
              <div className="mt-10 flex flex-wrap items-center gap-6 text-text-tertiary">
                <div className="flex items-center gap-2">
                  <Shield size={16} className="text-brand-teal" />
                  <span className="text-xs font-medium">Third-Party Tested</span>
                </div>
                <div className="w-px h-4 bg-border-default" />
                <div className="flex items-center gap-2">
                  <FlaskConical size={16} className="text-brand-green" />
                  <span className="text-xs font-medium">99%+ Purity</span>
                </div>
                <div className="w-px h-4 bg-border-default" />
                <div className="flex items-center gap-2">
                  <span className="text-xs font-medium">US Lab Verified</span>
                </div>
              </div>
            </FadeIn>

            {/* Social Proof — Bandwagon Effect */}
            <FadeIn delay={0.8}>
              <div className="mt-6 flex items-center gap-3">
                <div className="flex -space-x-2">
                  {[...Array(4)].map((_, i) => (
                    <div
                      key={i}
                      className="w-7 h-7 rounded-full border-2 border-bg-primary bg-bg-elevated flex items-center justify-center text-[9px] font-bold text-brand-teal"
                    >
                      {["R", "K", "J", "M"][i]}
                    </div>
                  ))}
                </div>
                <p className="text-xs text-text-tertiary">
                  <span className="text-text-secondary font-semibold">2,400+</span> researchers trust Phocus
                </p>
              </div>
            </FadeIn>
          </div>

          {/* Right — Visual Element */}
          <FadeIn delay={0.3} direction="right" className="hidden lg:block">
            <div className="relative">
              {/* Molecular structure / abstract visual */}
              <div className="relative w-full aspect-square max-w-lg mx-auto">
                {/* Outer ring */}
                <div className="absolute inset-0 rounded-full border border-brand-teal/10 animate-[spin_60s_linear_infinite]">
                  <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 w-3 h-3 rounded-full bg-brand-teal/40" />
                  <div className="absolute bottom-0 left-1/2 -translate-x-1/2 translate-y-1/2 w-2 h-2 rounded-full bg-brand-purple/40" />
                </div>

                {/* Middle ring */}
                <div className="absolute inset-12 rounded-full border border-brand-purple/10 animate-[spin_45s_linear_infinite_reverse]">
                  <div className="absolute top-1/2 right-0 translate-x-1/2 -translate-y-1/2 w-2.5 h-2.5 rounded-full bg-brand-green/40" />
                  <div className="absolute top-1/2 left-0 -translate-x-1/2 -translate-y-1/2 w-2 h-2 rounded-full bg-brand-blue/40" />
                </div>

                {/* Inner ring */}
                <div className="absolute inset-24 rounded-full border border-brand-green/10 animate-[spin_30s_linear_infinite]">
                  <div className="absolute top-0 right-1/4 -translate-y-1/2 w-2 h-2 rounded-full bg-brand-teal/60" />
                </div>

                {/* Center glow */}
                <div className="absolute inset-32 rounded-full bg-gradient-to-br from-brand-teal/5 via-brand-purple/5 to-brand-green/5 backdrop-blur-sm border border-brand-teal/10">
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="w-16 h-16 rounded-full bg-brand-teal/10 animate-glow-pulse" />
                  </div>
                </div>

                {/* Floating data points */}
                <div className="absolute top-16 right-8 px-3 py-1.5 rounded-lg bg-bg-surface/80 backdrop-blur border border-border-default text-[10px] text-brand-teal font-mono">
                  PURITY: 99.3%
                </div>
                <div className="absolute bottom-20 left-4 px-3 py-1.5 rounded-lg bg-bg-surface/80 backdrop-blur border border-border-default text-[10px] text-brand-green font-mono">
                  VERIFIED
                </div>
                <div className="absolute top-1/2 right-0 px-3 py-1.5 rounded-lg bg-bg-surface/80 backdrop-blur border border-border-default text-[10px] text-brand-purple font-mono">
                  COA #2024-0847
                </div>
              </div>
            </div>
          </FadeIn>
        </div>
      </Container>
    </section>
  );
}
