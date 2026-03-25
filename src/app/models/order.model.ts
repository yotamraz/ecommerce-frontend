export interface OrderItem {
  product_id: number;
  product_name: string;
  price: number;
  quantity: number;
}

export interface Order {
  id: number;
  customer_name: string;
  customer_email: string;
  shipping_address: string;
  items: OrderItem[];
  total: number;
  status: string;
  created_at: string;
}
