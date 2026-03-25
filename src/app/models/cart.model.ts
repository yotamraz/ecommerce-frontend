import { Product } from './product.model';

export interface CartItemResponse {
  id: number;
  product_id: number;
  quantity: number;
  product: Product;
}

export interface CartItem {
  id: number;
  product_id: number;
  product_name: string;
  price: number;
  quantity: number;
  image_url: string;
}
