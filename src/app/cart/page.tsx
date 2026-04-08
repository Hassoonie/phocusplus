import { Container } from "@/components/ui/container";
import { ShoppingCart } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";

export const metadata = {
  title: "Cart",
  description: "Review your cart items.",
};

export default function CartPage() {
  return (
    <section className="py-16 lg:py-24">
      <Container size="lg">
        <h1 className="text-3xl font-bold tracking-tight mb-8">Your Cart</h1>

        {/* Empty cart state */}
        <div className="text-center py-20 border border-dashed border-border-default rounded-card">
          <ShoppingCart
            size={48}
            className="mx-auto text-text-tertiary/30 mb-4"
          />
          <p className="text-text-secondary mb-6">Your cart is empty.</p>
          <Link href="/products">
            <Button variant="secondary">Browse Products</Button>
          </Link>
        </div>
      </Container>
    </section>
  );
}
