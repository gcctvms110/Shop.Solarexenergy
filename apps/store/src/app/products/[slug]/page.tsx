import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PageShell } from "@/components/page-shell";
import { ProductActions } from "@/components/product-actions";
import { ProductVisual } from "@/components/product-visual";
import { formatPrice, getProductBySlug, products } from "@/lib/products";

export function generateStaticParams() {
  return products.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) {
    return {
      title: "Product not found",
      robots: { index: false, follow: false },
    };
  }

  const description = `${product.name} from Solarex. View listed pricing and product details; contact us to confirm current availability and specifications.`;
  return {
    title: product.name,
    description,
    alternates: { canonical: `/products/${product.slug}` },
    openGraph: { type: "website", title: product.name, description },
  };
}

export default async function ProductPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) notFound();

  const specifications = [
    ["Category", product.kind === "battery" ? "Solar battery" : "Solar inverter"],
    ["Brand", product.brand],
    ["Listed capacity", product.capacity],
    ["Listed power", product.power],
    ["Voltage", product.voltage],
    ["Protection rating", product.protection],
    ["Listed price", formatPrice(product.price)],
  ];

  return (
    <PageShell>
      <main className="container page-content">
        <nav className="breadcrumbs" aria-label="Breadcrumb"><Link href="/">Home</Link><span>/</span><Link href="/products">Products</Link><span>/</span><span>{product.name}</span></nav>
        <section className="product-detail">
          <div className="detail-art"><ProductVisual kind={product.kind} /></div>
          <div className="detail-copy">
            <p className="eyebrow">{product.brand}</p>
            <h1>{product.name}</h1>
            <p className="detail-price">{formatPrice(product.price)}</p>
            <p>Product listing for the Solarex Energy store. Contact the business to confirm current availability, final pricing, and full technical specifications.</p>
            <p className="availability-note">Availability and specifications must be confirmed before purchase.</p>
            <ProductActions productId={product.id} />
          </div>
        </section>
        <section className="section-block specs-section">
          <div className="section-heading"><div><p className="eyebrow">PRODUCT INFORMATION</p><h2>Listed details</h2></div></div>
          <dl className="spec-list">{specifications.map(([label, value]) => <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}</dl>
          <p className="fine-print">Technical information shown here is limited to the product name and current listing. Ask Solarex to verify specifications and compatibility for your installation.</p>
        </section>
      </main>
    </PageShell>
  );
}
