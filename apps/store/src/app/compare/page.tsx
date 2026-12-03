"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { PageShell } from "@/components/page-shell";
import { ProductVisual } from "@/components/product-visual";
import { formatPrice, getProductById, type Product } from "@/lib/products";
import { getComparedIds, removeCompared, STORE_UPDATED_EVENT } from "@/lib/store-state";

export default function ComparePage() {
  const [compared, setCompared] = useState<Product[]>([]);

  useEffect(() => {
    const refresh = () => setCompared(getComparedIds()
      .map((id) => getProductById(id))
      .filter((product): product is Product => product !== undefined));
    refresh();
    window.addEventListener(STORE_UPDATED_EVENT, refresh);
    return () => window.removeEventListener(STORE_UPDATED_EVENT, refresh);
  }, []);

  const rows: Array<[string, (product: Product) => string]> = [
    ["Category", (product) => product.kind === "battery" ? "Solar battery" : "Solar inverter"],
    ["Brand", (product) => product.brand],
    ["Listed price", (product) => formatPrice(product.price)],
    ["Capacity", (product) => product.capacity],
    ["Power", (product) => product.power],
    ["Voltage", (product) => product.voltage],
    ["Protection rating", (product) => product.protection],
  ];

  return (
    <PageShell>
      <main className="container page-content">
        <div className="page-heading"><div><p className="eyebrow">PRODUCT TOOL</p><h1>Compare products</h1><p>Compare up to three saved products. Unlisted details are marked clearly.</p></div><Link className="button button-outline" href="/products">Browse products</Link></div>
        {compared.length === 0 ? (
          <div className="empty-state"><h2>Your comparison is empty</h2><p>Add products from the catalog to compare their listed details.</p><Link className="button button-primary" href="/products">Browse products</Link></div>
        ) : (
          <div className="comparison-wrap">
            <table className="comparison-table">
              <thead><tr><th scope="col">Product details</th>{compared.map((product) => <th scope="col" key={product.id}>
                <Link className="compare-product" href={`/products/${product.slug}`}><ProductVisual kind={product.kind} /><strong>{product.name}</strong></Link>
                <button className="text-button" type="button" onClick={() => removeCompared(product.id)}>Remove</button>
              </th>)}</tr></thead>
              <tbody>{rows.map(([label, value]) => <tr key={label}><th scope="row">{label}</th>{compared.map((product) => <td key={product.id}>{value(product)}</td>)}</tr>)}</tbody>
            </table>
            <p className="fine-print">Confirm current availability, prices and technical specifications with Solarex before ordering.</p>
          </div>
        )}
      </main>
    </PageShell>
  );
}
