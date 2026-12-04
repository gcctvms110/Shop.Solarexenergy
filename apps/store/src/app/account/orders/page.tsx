"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { formatPrice } from "@/lib/products";
import type { SavedOrder } from "@/lib/order-records";

type OrdersResponse = { orders?: SavedOrder[]; error?: string };

export default function AccountOrdersPage() {
  const [orders, setOrders] = useState<SavedOrder[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const controller = new AbortController();

    async function loadOrders() {
      try {
        const response = await fetch("/api/orders", { signal: controller.signal });
        const result = await response.json() as OrdersResponse;
        if (!response.ok) {
          setError(result.error ?? "Unable to load your order history.");
          return;
        }
        setOrders(result.orders ?? []);
      } catch (reason) {
        if (!controller.signal.aborted) {
          setError(reason instanceof Error ? reason.message : "Unable to load your order history.");
        }
      } finally {
        if (!controller.signal.aborted) setLoading(false);
      }
    }

    void loadOrders();
    return () => controller.abort();
  }, []);

  return (
    <section className="account-content">
      <div className="account-section-heading">
        <div><h2>Order history</h2><p className="muted-copy">Orders saved to your account appear here.</p></div>
        <Link className="text-link" href="/products">Browse products</Link>
      </div>
      {loading ? <p className="account-state">Loading your orders...</p> : error ? (
        <p className="account-error" role="alert">{error}</p>
      ) : orders.length === 0 ? (
        <div className="account-empty">
          <h3>No orders yet</h3>
          <p>Your saved order previews will show here after checkout.</p>
          <Link className="button button-primary" href="/products">Explore products</Link>
        </div>
      ) : (
        <div className="account-order-list">
          {orders.map((order) => (
            <article className="account-order-card" key={order.orderNumber}>
              <div className="account-order-heading">
                <div><span>Reference</span><strong>{order.orderNumber}</strong></div>
                <span className="account-order-status">Preview · not confirmed</span>
              </div>
              <p className="account-order-date">Saved {new Date(order.createdAt).toLocaleDateString()}</p>
              <ul>
                {order.items.map((item) => (
                  <li key={item.productId}>
                    <span>{item.productName} × {item.quantity}</span>
                    <strong>{formatPrice(item.unitPrice * item.quantity)}</strong>
                  </li>
                ))}
              </ul>
              <div className="account-order-total"><span>Estimated total</span><strong>{formatPrice(order.total)}</strong></div>
            </article>
          ))}
        </div>
      )}
    </section>
  );
}
