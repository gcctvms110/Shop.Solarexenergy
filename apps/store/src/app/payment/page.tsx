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
  const [notice, setNotice] = useState("");
  const [saving, setSaving] = useState(false);

  useEffect(() => setOrder(getPendingOrder()), []);

  async function finishDemoOrder() {
    if (!order || saving) return;
    setSaving(true);
    setNotice("");

    try {
      const response = await fetch("/api/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ lines: order.lines }),
      });
      const result = await response.json() as { order?: DemoOrder; error?: string };
      if (!response.ok || !result.order) {
        setNotice(result.error ?? "Unable to save this order preview. Please try again.");
        return;
      }

      completeDemoOrder(result.order);
      router.push("/order-confirmation");
    } catch (reason) {
      setNotice(reason instanceof Error ? reason.message : "Unable to save this order preview. Please try again.");
    } finally {
      setSaving(false);
    }
  }

  return (
    <PageShell>
      <main className="container page-content checkout-page">
        <nav className="checkout-progress" aria-label="Checkout progress">
          <span className="complete"><b>✓</b><span>Details</span></span>
          <span className="current"><b>2</b><span>Payment</span></span>
          <span><b>3</b><span>Thank you</span></span>
        </nav>
        <div className="checkout-intro">
          <div>
            <p className="eyebrow">PAYMENT</p>
            <h1>Review your order</h1>
            <p>Payment is not set up yet. No money will be collected.</p>
          </div>
          <Link className="checkout-back-link" href="/checkout">← Back to details</Link>
        </div>
        {!order ? (
          <div className="empty-state"><h2>No checkout in progress</h2><p>Start from your cart to review an order preview.</p><Link className="button button-primary" href="/cart">Return to cart</Link></div>
        ) : (
          <div className="checkout-layout">
            <section className="checkout-form payment-panel">
              <div className="payment-status">
                <span className="payment-status-icon" aria-hidden="true">i</span>
                <div><strong>Online payment is coming soon</strong><p>Payment setup is required before real orders can be placed.</p></div>
              </div>
              <div className="checkout-form-heading">
                <h2>Payment methods</h2>
                <p>These options will be available once checkout is connected.</p>
              </div>
              <div className="payment-option-list">{paymentOptions.map(([name, status]) => <div className="payment-option" key={name}><span className="payment-radio" aria-hidden="true" /><div><strong>{name}</strong><small>{status}</small></div><span className="setup-label">Coming soon</span></div>)}</div>
              {notice && <p className="account-error" role="alert">{notice}</p>}
              <button className="button button-primary checkout-submit" type="button" onClick={finishDemoOrder} disabled={saving}>{saving ? "Saving preview..." : "Continue to thank-you preview"} <span aria-hidden="true">→</span></button>
              <p className="payment-disclaimer">This button only completes a local preview. It does not place an order, contact the store, or charge you.</p>
            </section>
            <aside className="order-summary checkout-summary">
              <div className="checkout-summary-heading"><h2>Order summary</h2><span>PREVIEW</span></div>
              {order.lines.map((line) => {
                const product = getProductById(line.productId);
                return product ? <div className="summary-line" key={line.productId}><span>{product.name} × {line.quantity}</span><strong>{formatPrice(product.price * line.quantity)}</strong></div> : null;
              })}
              <div className="summary-total"><span>Estimated total</span><strong>{formatPrice(order.total)}</strong></div>
              <p className="checkout-summary-note">Order reference: {order.number}</p>
              <div className="checkout-preview-note"><span aria-hidden="true">ⓘ</span><span>No payment details are requested or stored.</span></div>
            </aside>
          </div>
        )}
      </main>
    </PageShell>
  );
}
