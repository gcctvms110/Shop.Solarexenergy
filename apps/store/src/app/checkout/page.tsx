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
      <main className="container page-content">
        <div className="checkout-progress"><span className="current">1. Details</span><span>2. Payment</span><span>3. Confirmation</span></div>
        <div className="page-heading"><div><p className="eyebrow">GUEST CHECKOUT</p><h1>Delivery details</h1><p>Checkout is a local preview; details are not sent or saved.</p></div></div>
        {!loaded ? <div className="empty-state">Loading your cart…</div> : rows.length === 0 ? (
          <div className="empty-state"><h2>Your cart is empty</h2><Link className="button button-primary" href="/products">Browse products</Link></div>
        ) : (
          <div className="checkout-layout">
            <form className="checkout-form" onSubmit={continueToPayment}>
              <div className="demo-notice"><strong>Preview only</strong><span>This form sends no information and does not create a real order.</span></div>
              <div className="form-grid">
                <label>Full name<input name="name" autoComplete="name" required /></label>
                <label>Email address<input name="email" type="email" autoComplete="email" required /></label>
                <label>Phone number<input name="phone" type="tel" autoComplete="tel" required /></label>
                <label>City<input name="city" autoComplete="address-level2" required /></label>
                <label className="field-wide">Delivery address<textarea name="address" autoComplete="street-address" rows={3} required /></label>
              </div>
              {notice && <p className="form-message" role="alert">{notice}</p>}
              <button className="button button-primary" type="submit">Continue to payment</button>
            </form>
            <aside className="order-summary">
              <h2>Your order</h2>
              {rows.map(({ line, product }: { line: CartLine; product: Product }) => <div className="summary-line" key={product.id}><span>{product.name} × {line.quantity}</span><strong>{formatPrice(product.price * line.quantity)}</strong></div>)}
              <div className="summary-total"><span>Subtotal</span><strong>{formatPrice(total)}</strong></div>
              <p>Delivery charges and final availability are not calculated in this preview.</p>
            </aside>
          </div>
        )}
      </main>
    </PageShell>
  );
}
