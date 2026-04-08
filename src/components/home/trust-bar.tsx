import {
  Shield,
  FlaskConical,
  Truck,
  BadgeCheck,
  Lock,
  HeartHandshake,
} from "lucide-react";

const icons = {
  Shield,
  FlaskConical,
  Truck,
  BadgeCheck,
  Lock,
  HeartHandshake,
} as const;

const trustItems = [
  { icon: "Shield" as const, label: "Pharmaceutical Grade" },
  { icon: "FlaskConical" as const, label: "99%+ Verified Purity" },
  { icon: "Truck" as const, label: "Same-Day Processing" },
  { icon: "BadgeCheck" as const, label: "Third-Party Tested" },
  { icon: "Lock" as const, label: "Secure Payments" },
  { icon: "HeartHandshake" as const, label: "Satisfaction Guaranteed" },
];

export function TrustBar() {
  return (
    <section className="border-y border-border-default bg-bg-secondary/50">
      <div className="overflow-hidden">
        <div className="animate-marquee flex items-center py-5">
          {[...trustItems, ...trustItems].map((item, i) => {
            const Icon = icons[item.icon];
            return (
              <div
                key={i}
                className="flex items-center gap-2.5 mx-8 shrink-0"
              >
                <Icon size={18} className="text-brand-teal" />
                <span className="text-sm font-medium text-text-secondary whitespace-nowrap">
                  {item.label}
                </span>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
