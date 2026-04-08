import { Container } from "@/components/ui/container";
import { MapPin, Plus } from "lucide-react";
import { Button } from "@/components/ui/button";

export const metadata = {
  title: "Addresses",
  description: "Manage your shipping addresses.",
};

export default function AddressesPage() {
  return (
    <section className="py-16 lg:py-24">
      <Container size="lg">
        <div className="flex items-center justify-between mb-10">
          <div>
            <h1 className="text-3xl font-bold tracking-tight mb-2">
              Addresses
            </h1>
            <p className="text-text-secondary text-sm">
              Manage your saved shipping addresses.
            </p>
          </div>
          <Button variant="secondary" size="sm">
            <Plus size={16} />
            Add Address
          </Button>
        </div>

        <div className="text-center py-20 border border-dashed border-border-default rounded-card">
          <MapPin size={48} className="mx-auto text-text-tertiary/30 mb-4" />
          <p className="text-text-secondary">No saved addresses.</p>
        </div>
      </Container>
    </section>
  );
}
