"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useMemo, useState, type FormEvent } from "react";
import { PageShell } from "@/components/page-shell";
import { formatPrice, getProductById, type Product } from "@/lib/products";
import { getCart, savePendingOrder, type CartLine } from "@/lib/store-state";

export default function CheckoutPage() {
  const router = useRouter();
  const [lines, setLines] = useState<CartLine[]>([]);
  const [loaded, setLoaded] = useState(false);
  const [notice, setNotice] = useState("");

  useEffect(() => {
    setLines(getCart());
    setLoaded(true);
  }, []);

  const rows = useMemo(() => lines.flatMap((line) => {
    const product = getProductById(line.productId);
    return product ? [{ line, product }] : [];
  }), [lines]);
  const total = rows.reduce((sum, row) => sum + row.product.price * row.line.quantity, 0);

  function continueToPayment(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (rows.length === 0) {
      setNotice("Add a product to your cart before checking out.");
      return;
    }

    savePendingOrder({
      number: `SE-${Date.now().toString(36).toUpperCase()}`,
      lines: rows.map(({ line }) => line),
      total,
    });
    router.push("/payment");
  }

  return (
    <PageShell>
      <main className="container page-content checkout-page">
        <nav className="checkout-progress" aria-label="Checkout progress">
          <span className="current"><b>1</b><span>Details</span></span>
          <span><b>2</b><span>Payment</span></span>
          <span><b>3</b><span>Thank you</span></span>
        </nav>
        <div className="checkout-intro">
          <div>
            <p className="eyebrow">GUEST CHECKOUT</p>
            <h1>Delivery details</h1>
            <p>Enter your details to review this order preview.</p>
          </div>
          <Link className="checkout-back-link" href="/cart">← Back to cart</Link>
        </div>
        {!loaded ? <div className="empty-state">Loading your cart…</div> : rows.length === 0 ? (
          <div className="empty-state"><h2>Your cart is empty</h2><Link className="button button-primary" href="/products">Browse products</Link></div>
        ) : (
          <div className="checkout-layout">
            <form className="checkout-form" onSubmit={continueToPayment}>
              <div className="checkout-form-heading">
                <h2>Contact and delivery</h2>
                <p>This preview does not save or send your personal details.</p>
              </div>
              <div className="form-grid">
                <label>Full name<input name="name" autoComplete="name" required /></label>
                <label>Email address<input name="email" type="email" autoComplete="email" required /></label>
                <label>Phone number<input name="phone" type="tel" autoComplete="tel" required /></label>
                <label>City<input name="city" autoComplete="address-level2" required /></label>
                <label className="field-wide">Delivery address<textarea name="address" autoComplete="street-address" rows={3} required /></label>
              </div>
              {notice && <p className="form-message" role="alert">{notice}</p>}
              <button className="button button-primary checkout-submit" type="submit">Continue to payment <span aria-hidden="true">→</span></button>
            </form>
            <aside className="order-summary checkout-summary">
              <div className="checkout-summary-heading"><h2>Order summary</h2><span>PREVIEW</span></div>
              {rows.map(({ line, product }: { line: CartLine; product: Product }) => <div className="summary-line" key={product.id}><span>{product.name} × {line.quantity}</span><strong>{formatPrice(product.price * line.quantity)}</strong></div>)}
              <div className="summary-total"><span>Estimated total</span><strong>{formatPrice(total)}</strong></div>
              <p className="checkout-summary-note">Final availability, delivery charges, and pricing will need confirmation from Solarex.</p>
              <div className="checkout-preview-note"><span aria-hidden="true">ⓘ</span><span>This is a preview. No order or payment will be submitted.</span></div>
            </aside>
          </div>
        )}
      </main>
    </PageShell>
  );
}
