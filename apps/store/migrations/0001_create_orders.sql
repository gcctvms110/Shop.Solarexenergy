CREATE TABLE orders (
  order_number TEXT PRIMARY KEY NOT NULL,
  user_id TEXT NOT NULL,
  total INTEGER NOT NULL CHECK (total >= 0),
  status TEXT NOT NULL CHECK (status = 'preview'),
  created_at TEXT NOT NULL
);

CREATE INDEX orders_by_user_created
ON orders (user_id, created_at DESC);

CREATE TABLE order_items (
  order_number TEXT NOT NULL REFERENCES orders (order_number) ON DELETE CASCADE,
  product_id TEXT NOT NULL,
  product_name TEXT NOT NULL,
  quantity INTEGER NOT NULL CHECK (quantity > 0),
  unit_price INTEGER NOT NULL CHECK (unit_price >= 0),
  PRIMARY KEY (order_number, product_id)
);
