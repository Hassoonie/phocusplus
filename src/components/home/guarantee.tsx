import { ShieldCheck, RotateCcw, Thermometer, Package } from "lucide-react";
import { Container } from "@/components/ui/container";
import { FadeIn, StaggerContainer, StaggerItem } from "@/components/animations/fade-in";

const guarantees = [
  {
    icon: ShieldCheck,
    title: "Purity Guarantee",
    description:
      "Every product tested to 99%+ purity. If our COA doesn't meet your standards, we'll make it right.",
  },
  {
    icon: RotateCcw,
    title: "30-Day Returns",
    description:
      "Not satisfied? Return within 30 days for a full refund. No questions asked.",
  },
  {
    icon: Thermometer,
    title: "Temperature-Controlled Shipping",
    description:
      "Cold-chain packaging with ice packs ensures compound integrity from warehouse to lab.",
  },
  {
    icon: Package,
    title: "Discreet Packaging",
    description:
      "All orders ship in plain, unmarked packaging with no product details visible externally.",
  },
];

export function Guarantee() {
  return (
    <section className="py-20 lg:py-28">
      <Container>
        <FadeIn>
          <div className="text-center max-w-2xl mx-auto mb-14">
            <h2 className="text-3xl lg:text-4xl font-bold tracking-tight">
              The Phocus
              <span className="brand-gradient-text"> Promise</span>
            </h2>
            <p className="mt-3 text-text-secondary">
              We stand behind every product. Your confidence is our priority.
            </p>
          </div>
        </FadeIn>

        <StaggerContainer
          className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5"
          staggerDelay={0.08}
        >
          {guarantees.map((item) => {
            const Icon = item.icon;
            return (
              <StaggerItem key={item.title}>
                <div className="text-center p-6">
                  <div className="inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-brand-teal/10 border border-brand-teal/10 mb-4">
                    <Icon size={24} className="text-brand-teal" />
                  </div>
                  <h3 className="text-sm font-bold text-text-primary mb-2">
                    {item.title}
                  </h3>
                  <p className="text-xs text-text-tertiary leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </StaggerItem>
            );
          })}
        </StaggerContainer>
      </Container>
    </section>
  );
}
