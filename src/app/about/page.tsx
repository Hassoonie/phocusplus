import { Container } from "@/components/ui/container";

export const metadata = {
  title: "About Phocus",
  description: "Learn about Phocus and our commitment to verified, independently tested research peptides.",
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return (
    <section className="py-16 lg:py-24">
      <Container size="md">
        <h1 className="text-3xl lg:text-4xl font-bold tracking-tight mb-6">
          About Phocus
        </h1>
        <div className="prose prose-invert prose-sm max-w-none text-text-secondary leading-relaxed space-y-4">
          <p>
            Phocus was founded with a singular mission: to provide researchers with the
            highest quality peptide compounds available, backed by rigorous testing and
            complete transparency.
          </p>
          <p>
            Every product we offer undergoes comprehensive third-party analysis, including
            HPLC purity testing, endotoxin screening, and heavy metals analysis. Research
            integrity starts with compound integrity.
          </p>
        </div>
      </Container>
    </section>
  );
}
