"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { PageShell } from "@/components/page-shell";
import { formatPrice } from "@/lib/products";
import { getCompletedOrder, type DemoOrder } from "@/lib/store-state";

export default function OrderConfirmationPage() {
  const [order, setOrder] = useState<DemoOrder | null>(null);

  useEffect(() => setOrder(getCompletedOrder()), []);

  return (
    <PageShell>
      <main className="container page-content">
        {order ? (
          <section className="confirmation-card">
            <span className="confirmation-check">✓</span>
            <p className="eyebrow">DEMO CHECKOUT</p>
            <h1>Order preview complete</h1>
            <p>Your local demo reference is <strong>{order.number}</strong>.</p>
            <p className="demo-notice warning"><strong>This is not a real order.</strong><span>No order was sent to Solarex and no payment was made.</span></p>
            <div className="confirmation-total"><span>Preview total</span><strong>{formatPrice(order.total)}</strong></div>
            <Link className="button button-primary" href="/products">Continue shopping</Link>
          </section>
        ) : (
          <div className="empty-state"><h1>No demo order found</h1><p>Orders only exist in the browser session that created them.</p><Link className="button button-primary" href="/products">Browse products</Link></div>
        )}
      </main>
    </PageShell>
  );
}
