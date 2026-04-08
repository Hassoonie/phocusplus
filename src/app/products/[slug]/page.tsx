import { Container } from "@/components/ui/container";

export default async function ProductDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;

  return (
    <section className="py-16 lg:py-24">
      <Container>
        <p className="text-text-tertiary mb-2 text-sm">Products / {slug}</p>
        <h1 className="text-3xl font-bold tracking-tight capitalize">
          {slug.replace(/-/g, " ")}
        </h1>
        <p className="mt-4 text-text-secondary">
          Product detail page — will be populated from database.
        </p>
      </Container>
    </section>
  );
}
