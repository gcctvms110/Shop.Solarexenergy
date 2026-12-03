import Link from "next/link";
import type { Product } from "@/lib/products";
import { formatPrice } from "@/lib/products";
import { ProductActions } from "@/components/product-actions";
import { ProductVisual } from "@/components/product-visual";

export function ProductCard({ product }: { product: Product }) {
  return (
    <article className="product-card">
      <Link className="product-card-image" href={`/products/${product.slug}`} aria-label={`View ${product.name}`}>
        <ProductVisual kind={product.kind} />
        {product.tag && <span className="product-tag">{product.tag}</span>}
      </Link>
      <div className="product-card-content">
        <span className="product-brand">{product.brand}</span>
        <Link className="product-title" href={`/products/${product.slug}`}>{product.name}</Link>
        <strong className="product-price">{formatPrice(product.price)}</strong>
        <ProductActions productId={product.id} />
      </div>
    </article>
  );
}
