export const siteConfig = {
  name: "Phocus",
  tagline: "Pharmaceutical-Grade Peptides",
  description:
    "Premium research peptides with verified purity. Every batch tested. Every product certified.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://phocusplus.com",
  email: "support@phocusplus.com",
  nav: [
    { label: "Products", href: "/products" },
    { label: "Lab Results", href: "/lab-results" },
    { label: "About", href: "/about" },
    { label: "Contact", href: "/contact" },
  ] as const,
  trust: [
    { icon: "Shield", label: "Pharmaceutical Grade" },
    { icon: "FlaskConical", label: "99%+ Verified Purity" },
    { icon: "Truck", label: "Same-Day Processing" },
    { icon: "BadgeCheck", label: "Third-Party Tested" },
    { icon: "Lock", label: "Secure Payments" },
    { icon: "HeartHandshake", label: "Satisfaction Guaranteed" },
  ] as const,
  loyaltyTiers: [
    { id: "bronze", name: "Bronze", minPoints: 0, multiplier: 1, color: "#CD7F32" },
    { id: "silver", name: "Silver", minPoints: 1000, multiplier: 1.5, color: "#C0C0C0" },
    { id: "gold", name: "Gold", minPoints: 5000, multiplier: 2, color: "#FFD700" },
    { id: "platinum", name: "Platinum", minPoints: 15000, multiplier: 3, color: "#E5E4E2" },
  ] as const,
} as const;
