"use client";

import Link from "next/link";
import { useState } from "react";
import { addToCart, toggleCompared } from "@/lib/store-state";

export function ProductActions({ productId }: { productId: string }) {
  const [message, setMessage] = useState("");

  function compareProduct() {
    const result = toggleCompared(productId);
    setMessage(result === "limit"
      ? "Compare up to three products at a time."
      : result === "added" ? "Added to comparison." : "Removed from comparison.");
  }

  return (
    <div className="product-actions">
      <button className="button button-primary" type="button" onClick={() => {
        addToCart(productId);
        setMessage("Added to your cart.");
      }}>
        Add to cart
      </button>
      <button className="button button-outline" type="button" onClick={compareProduct}>
        Compare
      </button>
      {message && <span className="action-feedback" role="status">{message}</span>}
      <Link className="text-link" href="/compare">View comparison</Link>
    </div>
  );
}
