import type { Metadata } from "next";
import Link from "next/link";
import { PageShell } from "@/components/page-shell";
import { ProductCard } from "@/components/product-card";
import { products } from "@/lib/products";

export const metadata: Metadata = {
  title: "Solar Batteries & Inverters",
  description: "Browse Solarex solar batteries and hybrid inverters. Filter products and compare listed prices and specifications.",
  alternates: { canonical: "/products" },
};

type SearchParams = { q?: string; category?: string; sort?: string };

export default async function ProductsPage({ searchParams }: { searchParams: Promise<SearchParams> }) {
  const params = await searchParams;
  const query = params.q?.trim().toLowerCase() ?? "";
  const category = params.category ?? "all";
  const sort = params.sort ?? "featured";
  const visibleProducts = products
    .filter((product) => category === "all" || product.kind === category)
    .filter((product) => `${product.name} ${product.brand}`.toLowerCase().includes(query))
    .sort((a, b) => sort === "price-low" ? a.price - b.price : sort === "price-high" ? b.price - a.price : 0);

  return (
    <PageShell>
      <main className="container page-content">
        <div className="page-heading">
          <div><p className="eyebrow">SOLAREX ENERGY</p><h1>Solar products</h1><p>Browse current product listings. Confirm stock and specifications before purchasing.</p></div>
          <Link className="button button-outline" href="/compare">Compare list</Link>
        </div>
        <form className="filter-bar" action="/products">
          <input name="q" defaultValue={params.q} aria-label="Search products" placeholder="Search products" />
          <select name="category" defaultValue={category} aria-label="Filter by category">
            <option value="all">All categories</option><option value="battery">Batteries</option><option value="inverter">Inverters</option>
          </select>
          <select name="sort" defaultValue={sort} aria-label="Sort products">
            <option value="featured">Featured</option><option value="price-low">Price: low to high</option><option value="price-high">Price: high to low</option>
          </select>
          <button className="button button-primary" type="submit">Apply</button>
        </form>
        <p className="result-count">{visibleProducts.length} product{visibleProducts.length === 1 ? "" : "s"}</p>
        {visibleProducts.length
          ? <div className="product-grid">{visibleProducts.map((product) => <ProductCard key={product.id} product={product} />)}</div>
          : <div className="empty-state"><h2>No matches found</h2><p>Try a different search or category.</p><Link className="text-link" href="/products">Clear filters</Link></div>}
      </main>
    </PageShell>
  );
}
