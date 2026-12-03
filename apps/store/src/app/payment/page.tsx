"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { PageShell } from "@/components/page-shell";
import { formatPrice, getProductById } from "@/lib/products";
import { completeDemoOrder, getPendingOrder, type DemoOrder } from "@/lib/store-state";

const paymentOptions = [
  ["Card or digital wallet", "Payment provider not connected"],
  ["Bank transfer", "Business payment instructions not configured"],
  ["Pay on delivery", "Availability and terms need business confirmation"],
];

export default function PaymentPage() {
  const router = useRouter();
  const [order, setOrder] = useState<DemoOrder | null>(null);

  useEffect(() => setOrder(getPendingOrder()), []);

  function finishDemoOrder() {
    completeDemoOrder();
    router.push("/order-confirmation");
  }

  return (
    <PageShell>
      <main className="container page-content">
        <div className="checkout-progress"><span>1. Details</span><span className="current">2. Payment</span><span>3. Confirmation</span></div>
        <div className="page-heading"><div><p className="eyebrow">PAYMENT PREVIEW</p><h1>Payment</h1><p>No payment methods are connected to this frontend.</p></div></div>
        {!order ? (
          <div className="empty-state"><h2>No checkout in progress</h2><p>Start from your cart to review a demo order.</p><Link className="button button-primary" href="/cart">Return to cart</Link></div>
        ) : (
          <div className="checkout-layout">
            <section className="checkout-form">
              <div className="demo-notice warning"><strong>No payment will be taken</strong><span>Do not enter card numbers, bank details, passwords, or payment tokens here.</span></div>
              <h2>Available after setup</h2>
              <div className="payment-option-list">{paymentOptions.map(([name, status]) => <div className="payment-option" key={name}><span className="payment-radio" /><div><strong>{name}</strong><small>{status}</small></div><span className="setup-label">Not active</span></div>)}</div>
              <button className="button button-primary" type="button" onClick={finishDemoOrder}>Complete demo order</button>
              <p className="fine-print">This only creates a temporary confirmation in this browser session. It does not notify the store or charge you.</p>
            </section>
            <aside className="order-summary">
              <h2>Order summary</h2>
              {order.lines.map((line) => {
                const product = getProductById(line.productId);
                return product ? <div className="summary-line" key={line.productId}><span>{product.name} × {line.quantity}</span><strong>{formatPrice(product.price * line.quantity)}</strong></div> : null;
              })}
              <div className="summary-total"><span>Preview total</span><strong>{formatPrice(order.total)}</strong></div>
              <p>Order reference: {order.number}</p>
            </aside>
          </div>
        )}
      </main>
    </PageShell>
  );
}
