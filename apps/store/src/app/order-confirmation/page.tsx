"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { PageShell } from "@/components/page-shell";
import { formatPrice, getProductById } from "@/lib/products";
import { getCompletedOrder, type DemoOrder } from "@/lib/store-state";

export default function OrderConfirmationPage() {
  const [order, setOrder] = useState<DemoOrder | null>(null);

  useEffect(() => setOrder(getCompletedOrder()), []);

  return (
    <PageShell>
      <main className="container page-content checkout-page">
        {order ? (
          <>
            <nav className="checkout-progress" aria-label="Checkout progress">
              <span className="complete"><b>✓</b><span>Details</span></span>
              <span className="complete"><b>✓</b><span>Payment</span></span>
              <span className="current"><b>3</b><span>Thank you</span></span>
            </nav>
            <section className="thank-you-card">
              <div className="thank-you-heading">
                <span className="confirmation-check" aria-hidden="true">✓</span>
                <p className="eyebrow">CHECKOUT PREVIEW</p>
                <h1>Thank you!</h1>
                <p>Your checkout preview is complete.</p>
              </div>
              <div className="thank-you-notice">
                <strong>This is not a real order</strong>
                <p>No order was sent to Solarex and no payment was made. Please contact us to confirm product availability and pricing.</p>
              </div>
              <div className="thank-you-details">
                <div className="thank-you-reference"><span>Preview reference</span><strong>{order.number}</strong></div>
                <div className="thank-you-items">
                  <h2>Order summary</h2>
                  {order.lines.map((line) => {
                    const product = getProductById(line.productId);
                    return product ? <div className="summary-line" key={line.productId}><span>{product.name} × {line.quantity}</span><strong>{formatPrice(product.price * line.quantity)}</strong></div> : null;
                  })}
                  <div className="summary-total"><span>Estimated total</span><strong>{formatPrice(order.total)}</strong></div>
                </div>
              </div>
              <div className="thank-you-actions">
                <Link className="button button-primary" href="/products">Continue shopping</Link>
                <Link className="text-link" href="/contact">Contact Solarex</Link>
              </div>
            </section>
          </>
        ) : (
          <div className="empty-state"><h1>No order preview found</h1><p>Order previews are only available in the browser session where checkout was completed.</p><Link className="button button-primary" href="/products">Browse products</Link></div>
        )}
      </main>
    </PageShell>
  );
}
