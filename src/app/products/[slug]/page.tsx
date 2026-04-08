import type { Metadata } from "next";
import { Container } from "@/components/ui/container";
import { VolumeBanner } from "@/components/product/volume-banner";
import { BreadcrumbJsonLd } from "@/components/seo/json-ld";

function formatName(slug: string) {
  return slug.replace(/-/g, " ").replace(/\b\w/g, (c) => c.toUpperCase());
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const name = formatName(slug);
  return {
    title: `${name} — Research Peptide`,
    description: `Buy ${name} from Phocus. 99%+ verified purity with Certificate of Analysis. Third-party lab tested. Same-day processing.`,
    alternates: { canonical: `/products/${slug}` },
  };
}

export default async function ProductDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const name = formatName(slug);

  return (
    <section className="py-16 lg:py-24">
      <BreadcrumbJsonLd
        items={[
          { name: "Home", href: "/" },
          { name: "Products", href: "/products" },
          { name, href: `/products/${slug}` },
        ]}
      />
      <Container>
        <p className="text-xs tracking-[0.15em] uppercase text-text-tertiary mb-4">
          Products / {name}
        </p>
        <h1 className="font-display text-4xl lg:text-5xl tracking-tight">{name}</h1>
        <p className="mt-4 text-text-secondary max-w-lg">
          Product detail page — will be populated from database.
        </p>

        <div className="mt-8 max-w-md">
          <VolumeBanner />
        </div>
      </Container>
    </section>
  );
}
