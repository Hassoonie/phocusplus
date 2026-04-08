import Link from "next/link";
import { Container } from "@/components/ui/container";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  Package,
  Crown,
  MapPin,
  Settings,
  ArrowRight,
  Star,
} from "lucide-react";

export const metadata = {
  title: "My Account",
  description: "Manage your Phocus account, orders, and loyalty rewards.",
};

const accountLinks = [
  {
    href: "/account/orders",
    icon: Package,
    title: "Orders",
    description: "View order history and track shipments",
  },
  {
    href: "/account/loyalty",
    icon: Crown,
    title: "Loyalty Rewards",
    description: "Check your points balance and tier status",
  },
  {
    href: "/account/addresses",
    icon: MapPin,
    title: "Addresses",
    description: "Manage your shipping addresses",
  },
  {
    href: "/account/settings",
    icon: Settings,
    title: "Settings",
    description: "Update your profile and password",
  },
];

export default function AccountPage() {
  return (
    <section className="py-16 lg:py-24">
      <Container size="lg">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-10">
          <div>
            <h1 className="text-3xl font-bold tracking-tight">My Account</h1>
            <p className="text-text-secondary mt-1 text-sm">
              Welcome back! Manage your orders, rewards, and settings.
            </p>
          </div>
          <Badge variant="bronze">
            <Star size={12} />
            Bronze Member
          </Badge>
        </div>

        {/* Quick Stats */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-10">
          {[
            { label: "Orders", value: "0" },
            { label: "Points", value: "100" },
            { label: "Tier", value: "Bronze" },
            { label: "Saved", value: "$0.00" },
          ].map((stat) => (
            <Card key={stat.label} padding="sm" hover={false} glow="none">
              <p className="text-xs text-text-tertiary uppercase tracking-wider">
                {stat.label}
              </p>
              <p className="text-xl font-bold mt-1">{stat.value}</p>
            </Card>
          ))}
        </div>

        {/* Navigation Cards */}
        <div className="grid sm:grid-cols-2 gap-4">
          {accountLinks.map((link) => {
            const Icon = link.icon;
            return (
              <Link key={link.href} href={link.href} className="group">
                <Card className="flex items-center gap-4 h-full">
                  <div className="w-10 h-10 rounded-lg bg-brand-teal/10 flex items-center justify-center shrink-0">
                    <Icon size={20} className="text-brand-teal" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3 className="text-sm font-bold group-hover:text-brand-teal transition-colors">
                      {link.title}
                    </h3>
                    <p className="text-xs text-text-tertiary mt-0.5">
                      {link.description}
                    </p>
                  </div>
                  <ArrowRight
                    size={16}
                    className="text-text-tertiary group-hover:text-brand-teal transition-colors shrink-0"
                  />
                </Card>
              </Link>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
