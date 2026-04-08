import { Container } from "@/components/ui/container";
import { FileCheck } from "lucide-react";

export const metadata = {
  title: "Lab Results — Certificates of Analysis",
  description: "View and download Certificates of Analysis for all Phocus research peptides. Independent HPLC testing by Janoshik Analytical.",
  alternates: { canonical: "/lab-results" },
};

export default function LabResultsPage() {
  return (
    <section className="py-16 lg:py-24">
      <Container>
        <div className="flex items-center gap-3 mb-3">
          <FileCheck size={28} className="text-brand-teal" />
          <h1 className="text-3xl lg:text-4xl font-bold tracking-tight">
            Lab Results
          </h1>
        </div>
        <p className="text-text-secondary max-w-lg mb-12">
          Certificates of Analysis for every product, every batch. Independently verified by third-party laboratories.
        </p>
        <div className="text-center py-20 text-text-tertiary border border-dashed border-border-default rounded-card">
          COA gallery coming soon.
        </div>
      </Container>
    </section>
  );
}
