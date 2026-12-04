export type CartLine = { productId: string; quantity: number };
export type DemoOrder = { number: string; lines: CartLine[]; total: number };

export const STORE_UPDATED_EVENT = "solarex-store-updated";

const CART_KEY = "solarex-store-cart";
const COMPARE_KEY = "solarex-store-compare";
const PENDING_ORDER_KEY = "solarex-demo-pending-order";
const COMPLETED_ORDER_KEY = "solarex-demo-completed-order";

function isCartLine(value: unknown): value is CartLine {
  return typeof value === "object"
    && value !== null
    && "productId" in value
    && typeof value.productId === "string"
    && "quantity" in value
    && typeof value.quantity === "number"
    && Number.isInteger(value.quantity)
    && value.quantity > 0;
}

function isDemoOrder(value: unknown): value is DemoOrder {
  return typeof value === "object"
    && value !== null
    && "number" in value
    && typeof value.number === "string"
    && "lines" in value
    && Array.isArray(value.lines)
    && value.lines.every(isCartLine)
    && "total" in value
    && typeof value.total === "number"
    && Number.isFinite(value.total)
    && value.total >= 0;
}

function announceChange() {
  window.dispatchEvent(new Event(STORE_UPDATED_EVENT));
}

function readOrder(key: string) {
  const raw = window.sessionStorage.getItem(key);
  if (raw === null) return null;

  const value: unknown = JSON.parse(raw);
  if (!isDemoOrder(value)) {
    throw new Error("The saved demo order is invalid. Start checkout again.");
  }
  return value;
}

export function getCart(): CartLine[] {
  const raw = window.localStorage.getItem(CART_KEY);
  if (raw === null) return [];

  const value: unknown = JSON.parse(raw);
  if (!Array.isArray(value) || !value.every(isCartLine)) {
    throw new Error("The saved cart is invalid. Clear it and try again.");
  }
  return value;
}

export function saveCart(lines: CartLine[]) {
  if (!lines.every(isCartLine)) throw new Error("Cannot save an invalid cart.");
  window.localStorage.setItem(CART_KEY, JSON.stringify(lines));
  announceChange();
}

export function addToCart(productId: string) {
  const lines = getCart();
  const existing = lines.find((line) => line.productId === productId);
  if (existing) {
    existing.quantity += 1;
  } else {
    lines.push({ productId, quantity: 1 });
  }
  saveCart(lines);
}

export function setCartQuantity(productId: string, quantity: number) {
  const lines = getCart()
    .map((line) => line.productId === productId ? { ...line, quantity } : line)
    .filter((line) => line.quantity > 0);
  saveCart(lines);
}

export function getComparedIds(): string[] {
  const raw = window.localStorage.getItem(COMPARE_KEY);
  if (raw === null) return [];

  const value: unknown = JSON.parse(raw);
  if (!Array.isArray(value) || !value.every((id) => typeof id === "string")) {
    throw new Error("The saved comparison list is invalid. Clear it and try again.");
  }
  return value;
}

export function toggleCompared(productId: string): "added" | "removed" | "limit" {
  const ids = getComparedIds();
  if (ids.includes(productId)) {
    window.localStorage.setItem(COMPARE_KEY, JSON.stringify(ids.filter((id) => id !== productId)));
    announceChange();
    return "removed";
  }
  if (ids.length >= 3) return "limit";

  window.localStorage.setItem(COMPARE_KEY, JSON.stringify([...ids, productId]));
  announceChange();
  return "added";
}

export function removeCompared(productId: string) {
  const ids = getComparedIds().filter((id) => id !== productId);
  window.localStorage.setItem(COMPARE_KEY, JSON.stringify(ids));
  announceChange();
}

export function savePendingOrder(order: DemoOrder) {
  if (!isDemoOrder(order)) throw new Error("Cannot save an invalid demo order.");
  window.sessionStorage.setItem(PENDING_ORDER_KEY, JSON.stringify(order));
}

export function getPendingOrder() {
  return readOrder(PENDING_ORDER_KEY);
}

export function getCompletedOrder() {
  return readOrder(COMPLETED_ORDER_KEY);
}

export function completeDemoOrder(order: DemoOrder) {
  if (!isDemoOrder(order)) throw new Error("Cannot complete an invalid demo order.");
  if (!getPendingOrder()) throw new Error("There is no pending demo order.");

  window.sessionStorage.setItem(COMPLETED_ORDER_KEY, JSON.stringify(order));
  window.sessionStorage.removeItem(PENDING_ORDER_KEY);
  saveCart([]);
}
