import { auth } from "@clerk/nextjs/server";
import { getCloudflareContext } from "@opennextjs/cloudflare";
import { getProductById } from "@/lib/products";
import type { CartLine } from "@/lib/store-state";
import type { SavedOrder } from "@/lib/order-records";

export const dynamic = "force-dynamic";

type OrderRow = {
  order_number: string;
  total: number;
  created_at: string;
  product_id: string | null;
  product_name: string | null;
  quantity: number | null;
  unit_price: number | null;
};

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null;
}

function parseLines(value: unknown): CartLine[] | null {
  if (!isRecord(value) || !Array.isArray(value.lines) || value.lines.length === 0) return null;

  const quantities = new Map<string, number>();
  for (const line of value.lines) {
    if (!isRecord(line)
      || typeof line.productId !== "string"
      || typeof line.quantity !== "number"
      || !Number.isSafeInteger(line.quantity)
      || line.quantity < 1
      || !getProductById(line.productId)) {
      return null;
    }

    const quantity = (quantities.get(line.productId) ?? 0) + line.quantity;
    if (!Number.isSafeInteger(quantity)) return null;
    quantities.set(line.productId, quantity);
  }

  return Array.from(quantities, ([productId, quantity]) => ({ productId, quantity }));
}

export async function GET() {
  if (!process.env.CLERK_SECRET_KEY || !process.env.NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY) {
    return Response.json({ error: "Authentication is not configured for this deployment." }, { status: 503 });
  }

  const { userId } = await auth();
  if (!userId) return Response.json({ error: "Sign in to view order history." }, { status: 401 });

  const { env } = await getCloudflareContext({ async: true });
  const { results } = await env.DB.prepare(
    `SELECT o.order_number, o.total, o.created_at,
            i.product_id, i.product_name, i.quantity, i.unit_price
     FROM orders o
     LEFT JOIN order_items i ON i.order_number = o.order_number
     WHERE o.user_id = ?
     ORDER BY o.created_at DESC, i.product_name ASC`,
  ).bind(userId).all<OrderRow>();

  const orders = new Map<string, SavedOrder>();
  for (const row of results) {
    let order = orders.get(row.order_number);
    if (!order) {
      order = {
        orderNumber: row.order_number,
        status: "preview",
        total: row.total,
        createdAt: row.created_at,
        items: [],
      };
      orders.set(row.order_number, order);
    }
    if (row.product_id && row.product_name && row.quantity !== null && row.unit_price !== null) {
      order.items.push({
        productId: row.product_id,
        productName: row.product_name,
        quantity: row.quantity,
        unitPrice: row.unit_price,
      });
    }
  }

  return Response.json({ orders: Array.from(orders.values()) });
}

export async function POST(request: Request) {
  if (!process.env.CLERK_SECRET_KEY || !process.env.NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY) {
    return Response.json({ error: "Authentication is not configured for this deployment." }, { status: 503 });
  }

  const { userId } = await auth();
  if (!userId) return Response.json({ error: "Sign in before checking out." }, { status: 401 });

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return Response.json({ error: "The order request must contain valid JSON." }, { status: 400 });
  }

  const lines = parseLines(body);
  if (!lines) return Response.json({ error: "The order does not contain valid products." }, { status: 400 });

  const items = lines.map((line) => {
    const product = getProductById(line.productId);
    if (!product) throw new Error(`Unknown product ${line.productId}.`);
    return {
      productId: product.id,
      productName: product.name,
      quantity: line.quantity,
      unitPrice: product.price,
    };
  });
  const total = items.reduce((sum, item) => sum + item.unitPrice * item.quantity, 0);
  if (!Number.isSafeInteger(total)) {
    return Response.json({ error: "The order total is too large." }, { status: 400 });
  }

  const orderNumber = `SE-${Date.now().toString(36).toUpperCase()}-${crypto.randomUUID().slice(0, 8).toUpperCase()}`;
  const createdAt = new Date().toISOString();
  const { env } = await getCloudflareContext({ async: true });
  const statements = [
    env.DB.prepare(
      "INSERT INTO orders (order_number, user_id, total, status, created_at) VALUES (?, ?, ?, 'preview', ?)",
    ).bind(orderNumber, userId, total, createdAt),
    ...items.map((item) => env.DB.prepare(
      "INSERT INTO order_items (order_number, product_id, product_name, quantity, unit_price) VALUES (?, ?, ?, ?, ?)",
    ).bind(orderNumber, item.productId, item.productName, item.quantity, item.unitPrice)),
  ];
  await env.DB.batch(statements);

  return Response.json({
    order: { number: orderNumber, lines, total },
  }, { status: 201 });
}
