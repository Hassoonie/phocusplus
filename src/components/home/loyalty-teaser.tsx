import Link from "next/link";
import { Star, ArrowRight, Crown, Zap, Gift } from "lucide-react";
import { Container } from "@/components/ui/container";
import { Button } from "@/components/ui/button";
import { FadeIn, StaggerContainer, StaggerItem } from "@/components/animations/fade-in";

const tiers = [
  {
    name: "Bronze",
    color: "text-tier-bronze",
    bg: "bg-tier-bronze/10",
    border: "border-tier-bronze/20",
    multiplier: "1x",
    icon: Star,
  },
  {
    name: "Silver",
    color: "text-tier-silver",
    bg: "bg-tier-silver/10",
    border: "border-tier-silver/20",
    multiplier: "1.5x",
    icon: Zap,
  },
  {
    name: "Gold",
    color: "text-tier-gold",
    bg: "bg-tier-gold/10",
    border: "border-tier-gold/20",
    multiplier: "2x",
    icon: Gift,
  },
  {
    name: "Platinum",
    color: "text-tier-platinum",
    bg: "bg-tier-platinum/10",
    border: "border-tier-platinum/20",
    multiplier: "3x",
    icon: Crown,
  },
];

export function LoyaltyTeaser() {
  return (
    <section className="py-20 lg:py-28">
      <Container>
        <div className="text-center max-w-2xl mx-auto">
          <FadeIn>
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-brand-purple/10 border border-brand-purple/20 mb-6">
              <Crown size={14} className="text-brand-purple" />
              <span className="text-xs font-semibold text-brand-purple uppercase tracking-wider">
                Loyalty Program
              </span>
            </div>
          </FadeIn>
          <FadeIn delay={0.1}>
            <h2 className="text-3xl lg:text-4xl font-bold tracking-tight">
              Earn Rewards With
              <br />
              <span className="brand-gradient-text">Every Purchase</span>
            </h2>
          </FadeIn>
          <FadeIn delay={0.2}>
            <p className="mt-4 text-text-secondary max-w-md mx-auto">
              Join Phocus Rewards and earn points on every order. Unlock higher
              tiers for multiplied earnings, free shipping, and exclusive access.
            </p>
          </FadeIn>
        </div>

        <StaggerContainer
          className="mt-14 grid grid-cols-2 lg:grid-cols-4 gap-4"
          staggerDelay={0.1}
        >
          {tiers.map((tier) => {
            const Icon = tier.icon;
            return (
              <StaggerItem key={tier.name}>
                <div
                  className={`relative p-6 rounded-card border ${tier.border} ${tier.bg} text-center group hover:scale-[1.02] transition-transform duration-300`}
                >
                  <div
                    className={`inline-flex items-center justify-center w-12 h-12 rounded-full ${tier.bg} ${tier.color} mb-4`}
                  >
                    <Icon size={22} />
                  </div>
                  <h3 className={`text-lg font-bold ${tier.color}`}>
                    {tier.name}
                  </h3>
                  <p className="mt-2 text-2xl font-bold text-text-primary">
                    {tier.multiplier}
                  </p>
                  <p className="text-xs text-text-tertiary mt-1">
                    Points Multiplier
                  </p>
                </div>
              </StaggerItem>
            );
          })}
        </StaggerContainer>

        <FadeIn delay={0.5}>
          <div className="mt-10 text-center">
            <Link href="/register">
              <Button variant="gradient">
                Join Phocus Rewards
                <ArrowRight size={16} />
              </Button>
            </Link>
          </div>
        </FadeIn>
      </Container>
    </section>
  );
}
