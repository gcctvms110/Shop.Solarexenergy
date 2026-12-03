"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { PageShell } from "@/components/page-shell";
import { ProductVisual } from "@/components/product-visual";
import { formatPrice, getProductById, type Product } from "@/lib/products";
import { getCart, setCartQuantity, type CartLine } from "@/lib/store-state";

type CartRow = { line: CartLine; product: Product };

export default function CartPage() {
  const [lines, setLines] = useState<CartLine[]>([]);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    setLines(getCart());
    setLoaded(true);
  }, []);

  const rows = useMemo(() => lines.flatMap((line) => {
    const product = getProductById(line.productId);
    return product ? [{ line, product }] : [];
  }), [lines]);
  const total = rows.reduce((sum, row) => sum + row.product.price * row.line.quantity, 0);

  function changeQuantity(productId: string, quantity: number) {
    setCartQuantity(productId, quantity);
    setLines(getCart());
  }

  return (
    <PageShell>
      <main className="container page-content">
        <div className="page-heading"><div><p className="eyebrow">YOUR SELECTION</p><h1>Shopping cart</h1><p>Review products before continuing.</p></div></div>
        {!loaded ? <div className="empty-state">Loading your saved cart…</div> : rows.length === 0 ? (
          <div className="empty-state"><h2>Your cart is empty</h2><p>Browse the catalog and add a product to get started.</p><Link className="button button-primary" href="/products">Browse products</Link></div>
        ) : (
          <div className="cart-layout">
            <div className="cart-lines">{rows.map(({ line, product }) => (
              <article className="cart-row" key={product.id}>
                <Link className="cart-image" href={`/products/${product.slug}`}><ProductVisual kind={product.kind} /></Link>
                <div className="cart-product"><span className="product-brand">{product.brand}</span><Link href={`/products/${product.slug}`}><strong>{product.name}</strong></Link><span>{formatPrice(product.price)} each</span></div>
                <div className="quantity-control" aria-label={`Quantity for ${product.name}`}>
                  <button type="button" aria-label="Decrease quantity" onClick={() => changeQuantity(product.id, line.quantity - 1)}>−</button>
                  <span>{line.quantity}</span>
                  <button type="button" aria-label="Increase quantity" onClick={() => changeQuantity(product.id, line.quantity + 1)}>+</button>
                </div>
                <strong className="line-total">{formatPrice(product.price * line.quantity)}</strong>
                <button className="text-button remove-button" type="button" onClick={() => changeQuantity(product.id, 0)}>Remove</button>
              </article>
            ))}</div>
            <aside className="order-summary">
              <h2>Order summary</h2>
              <div><span>Subtotal</span><strong>{formatPrice(total)}</strong></div>
              <div><span>Delivery</span><span>To be confirmed</span></div>
              <p>Final price, delivery cost and availability need confirmation from the store.</p>
              <Link className="button button-primary button-full" href="/checkout">Continue to checkout</Link>
              <Link className="text-link" href="/products">Continue shopping</Link>
            </aside>
          </div>
        )}
      </main>
    </PageShell>
  );
}
