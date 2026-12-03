import type { ProductKind } from "@/lib/products";

export function ProductVisual({ kind }: { kind: ProductKind }) {
  return (
    <div className={`product-visual ${kind}`} aria-hidden="true">
      <div className="product-device">
        <span className="product-screen"><i /><i /><i /></span>
        <span className="product-sun">✦</span>
        <strong>SOLAREX</strong>
        <small>{kind === "battery" ? "ENERGY STORAGE" : "HYBRID INVERTER"}</small>
      </div>
    </div>
  );
}
