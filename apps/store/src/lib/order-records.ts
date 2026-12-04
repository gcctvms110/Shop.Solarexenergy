export type SavedOrderItem = {
  productId: string;
  productName: string;
  quantity: number;
  unitPrice: number;
};

export type SavedOrder = {
  orderNumber: string;
  status: "preview";
  total: number;
  createdAt: string;
  items: SavedOrderItem[];
};
