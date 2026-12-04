import type { Metadata } from "next";
import Link from "next/link";
import { PageShell } from "@/components/page-shell";
import { ProductCard } from "@/components/product-card";
import { ProductVisual } from "@/components/product-visual";
import { products } from "@/lib/products";

export const metadata: Metadata = {
  title: "Solar Batteries & Hybrid Inverters",
  description: "Explore Solarex solar batteries and hybrid inverters. Compare listed products and contact the team to confirm availability.",
  alternates: { canonical: "/" },
};

export default function Home() {
  return (
    <PageShell>
      <main className="container home-page">
        <section className="hero-panel">
          <div className="hero-copy">
            <p className="eyebrow">SOLAREX ENERGY STORE</p>
            <h1>Power your home with the sun.</h1>
            <p className="lead">Explore solar batteries and hybrid inverters, compare product listings, and plan your next step.</p>
            <div className="button-row">
              <Link className="button button-primary" href="/products">Shop products</Link>
              <Link className="button button-outline" href="/compare">Compare products</Link>
            </div>
            <small className="hero-note">Prices and specifications should be confirmed with Solarex before purchase.</small>
          </div>
          <div className="hero-product">
            <span className="hero-orbit orbit-one" />
            <span className="hero-orbit orbit-two" />
            <ProductVisual kind="battery" />
            <span className="hero-product-label">SOLAR ENERGY · SMARTER LIVING</span>
          </div>
        </section>

        <section className="category-row" aria-label="Shop categories">
          <Link className="category-tile" href="/products?category=battery">
            <span className="category-icon">01</span><strong>Solar batteries</strong><small>Explore available models</small>
          </Link>
          <Link className="category-tile" href="/products?category=inverter">
            <span className="category-icon">02</span><strong>Solar inverters</strong><small>Explore available models</small>
          </Link>
          <Link className="category-tile" href="/products">
            <span className="category-icon">03</span><strong>All products</strong><small>Browse the store</small>
          </Link>
        </section>

        <section className="section-block">
          <div className="section-heading">
            <div><p className="eyebrow">CURATED FOR YOU</p><h2>Featured products</h2></div>
            <Link className="text-link" href="/products">View all products →</Link>
          </div>
          <div className="product-grid">
            {products.slice(0, 4).map((product) => <ProductCard key={product.id} product={product} />)}
          </div>
        </section>

        <section className="demo-banner">
          <div><p className="eyebrow">A CLEAR, SIMPLE PREVIEW</p><h2>Compare before you decide.</h2><p>Add up to three products to compare their listed details side by side.</p></div>
          <Link className="button button-light" href="/compare">Start comparing</Link>
        </section>
      </main>
    </PageShell>
  );
}
