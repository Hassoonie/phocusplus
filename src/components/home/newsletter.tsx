import { Mail } from "lucide-react";
import { Container } from "@/components/ui/container";
import { FadeIn } from "@/components/animations/fade-in";

export function Newsletter() {
  return (
    <section className="py-20 lg:py-28 bg-bg-secondary/50 border-t border-border-default">
      <Container size="md">
        <FadeIn>
          <div className="relative overflow-hidden rounded-2xl border border-border-default p-8 sm:p-12 text-center">
            {/* Background gradient */}
            <div className="absolute inset-0 bg-gradient-to-br from-brand-purple/5 via-brand-teal/5 to-brand-green/5" />
            <div className="absolute top-0 right-0 w-64 h-64 rounded-full bg-brand-teal/[0.04] blur-[80px]" />
            <div className="absolute bottom-0 left-0 w-48 h-48 rounded-full bg-brand-purple/[0.04] blur-[60px]" />

            <div className="relative z-10">
              <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-brand-teal/10 mb-5">
                <Mail size={22} className="text-brand-teal" />
              </div>

              <h2 className="text-2xl sm:text-3xl font-bold tracking-tight">
                Stay in the Loop
              </h2>
              <p className="mt-3 text-sm text-text-secondary max-w-md mx-auto">
                Be the first to know about new peptide releases, fresh COA
                results, and exclusive promotions.
              </p>

              <form className="mt-8 flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
                <input
                  type="email"
                  placeholder="your@email.com"
                  className="flex-1 rounded-pill bg-bg-surface border border-border-default px-5 py-3 text-sm text-text-primary placeholder:text-text-tertiary focus:border-brand-teal focus:outline-none focus:ring-1 focus:ring-brand-teal/30"
                  required
                />
                <button
                  type="submit"
                  className="rounded-pill brand-gradient-bg px-7 py-3 text-sm font-semibold text-white hover:opacity-90 transition-opacity shrink-0"
                >
                  Subscribe
                </button>
              </form>

              <p className="mt-4 text-[10px] text-text-tertiary">
                No spam. Unsubscribe anytime.
              </p>
            </div>
          </div>
        </FadeIn>
      </Container>
    </section>
  );
}
