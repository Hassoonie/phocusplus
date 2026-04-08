import { Container } from "@/components/ui/container";
import { Package } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";

export const metadata = {
  title: "Orders",
  description: "View your order history and track shipments.",
};

export default function OrdersPage() {
  return (
    <section className="py-16 lg:py-24">
      <Container size="lg">
        <h1 className="text-3xl font-bold tracking-tight mb-2">My Orders</h1>
        <p className="text-text-secondary text-sm mb-10">
          View your order history and track shipments.
        </p>

        {/* Empty state */}
        <div className="text-center py-20 border border-dashed border-border-default rounded-card">
          <Package size={48} className="mx-auto text-text-tertiary/30 mb-4" />
          <p className="text-text-secondary mb-2">No orders yet.</p>
          <p className="text-xs text-text-tertiary mb-6">
            Once you place an order, it will appear here.
          </p>
          <Link href="/products">
            <Button variant="secondary">Browse Products</Button>
          </Link>
        </div>
      </Container>
    </section>
  );
}
