import { Container } from "@/components/ui/container";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Crown, Star, Zap, Gift } from "lucide-react";

export const metadata = {
  title: "Loyalty Rewards",
  description: "Track your Phocus Rewards points and tier status.",
};

const tiers = [
  {
    id: "bronze",
    name: "Bronze",
    points: 0,
    multiplier: "1x",
    perks: ["Earn 1 point per $1 spent"],
    icon: Star,
    variant: "bronze" as const,
    active: true,
  },
  {
    id: "silver",
    name: "Silver",
    points: 1000,
    multiplier: "1.5x",
    perks: ["1.5x point earning", "Free standard shipping"],
    icon: Zap,
    variant: "silver" as const,
    active: false,
  },
  {
    id: "gold",
    name: "Gold",
    points: 5000,
    multiplier: "2x",
    perks: ["2x point earning", "Free shipping", "Early access"],
    icon: Gift,
    variant: "gold" as const,
    active: false,
  },
  {
    id: "platinum",
    name: "Platinum",
    points: 15000,
    multiplier: "3x",
    perks: ["3x point earning", "Free shipping", "Early access", "Exclusives"],
    icon: Crown,
    variant: "platinum" as const,
    active: false,
  },
];

export default function LoyaltyPage() {
  return (
    <section className="py-16 lg:py-24">
      <Container size="lg">
        <h1 className="text-3xl font-bold tracking-tight mb-2">
          Phocus Rewards
        </h1>
        <p className="text-text-secondary text-sm mb-10">
          Earn points on every purchase. Redeem for discounts.
        </p>

        {/* Points Summary */}
        <div className="grid sm:grid-cols-3 gap-4 mb-12">
          <Card hover={false} glow="none">
            <p className="text-xs text-text-tertiary uppercase tracking-wider">
              Available Points
            </p>
            <p className="text-3xl font-bold mt-1 brand-gradient-text">100</p>
          </Card>
          <Card hover={false} glow="none">
            <p className="text-xs text-text-tertiary uppercase tracking-wider">
              Current Tier
            </p>
            <div className="flex items-center gap-2 mt-1">
              <Badge variant="bronze">
                <Star size={12} />
                Bronze
              </Badge>
            </div>
          </Card>
          <Card hover={false} glow="none">
            <p className="text-xs text-text-tertiary uppercase tracking-wider">
              Points to Silver
            </p>
            <p className="text-3xl font-bold mt-1">900</p>
          </Card>
        </div>

        {/* Tier Progress */}
        <h2 className="text-lg font-bold mb-4">Tier Progress</h2>
        <div className="mb-8">
          <div className="h-2 rounded-full bg-bg-elevated overflow-hidden">
            <div
              className="h-full rounded-full brand-gradient-bg"
              style={{ width: "6.67%" }}
            />
          </div>
          <div className="flex justify-between mt-2 text-[10px] text-text-tertiary">
            <span>Bronze (0)</span>
            <span>Silver (1K)</span>
            <span>Gold (5K)</span>
            <span>Platinum (15K)</span>
          </div>
        </div>

        {/* Tier Cards */}
        <h2 className="text-lg font-bold mb-4">Reward Tiers</h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {tiers.map((tier) => {
            const Icon = tier.icon;
            return (
              <Card
                key={tier.id}
                glow="none"
                hover={false}
                className={tier.active ? "ring-1 ring-brand-teal/30" : "opacity-60"}
              >
                <div className="flex items-center gap-2 mb-3">
                  <Badge variant={tier.variant} size="sm">
                    <Icon size={10} />
                    {tier.name}
                  </Badge>
                  {tier.active && (
                    <span className="text-[10px] text-brand-teal font-semibold">
                      CURRENT
                    </span>
                  )}
                </div>
                <p className="text-xl font-bold">{tier.multiplier}</p>
                <p className="text-[10px] text-text-tertiary mb-3">
                  points multiplier
                </p>
                <ul className="space-y-1">
                  {tier.perks.map((perk) => (
                    <li
                      key={perk}
                      className="text-xs text-text-secondary flex items-center gap-1.5"
                    >
                      <div className="w-1 h-1 rounded-full bg-brand-teal shrink-0" />
                      {perk}
                    </li>
                  ))}
                </ul>
              </Card>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
