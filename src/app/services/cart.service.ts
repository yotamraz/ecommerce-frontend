import { Injectable, inject, signal, computed } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, tap, map } from 'rxjs';
import { CartItem, CartItemResponse } from '../models/cart.model';

function mapItem(raw: CartItemResponse): CartItem {
  return {
    id: raw.id,
    product_id: raw.product_id,
    product_name: raw.product?.name ?? 'Unknown',
    price: raw.product?.price ?? 0,
    quantity: raw.quantity,
    image_url: raw.product?.image_url ?? '',
  };
}

@Injectable({
  providedIn: 'root',
})
export class CartService {
  private http = inject(HttpClient);
  private baseUrl = '/api/cart';

  private cartItems = signal<CartItem[]>([]);

  readonly items = this.cartItems.asReadonly();
  readonly total = computed(() =>
    this.cartItems().reduce((sum, item) => sum + item.price * item.quantity, 0)
  );
  readonly itemCount = computed(() =>
    this.cartItems().reduce((sum, item) => sum + item.quantity, 0)
  );

  loadCart(): void {
    this.http.get<CartItemResponse[]>(this.baseUrl).subscribe({
      next: (rawItems) => {
        this.cartItems.set(rawItems.map(mapItem));
      },
      error: () => {
        this.cartItems.set([]);
      },
    });
  }

  addToCart(productId: number, quantity: number = 1): Observable<CartItem> {
    return this.http
      .post<CartItemResponse>(this.baseUrl, { product_id: productId, quantity })
      .pipe(
        map(mapItem),
        tap(() => this.loadCart())
      );
  }

  updateQuantity(itemId: number, quantity: number): Observable<CartItem> {
    return this.http
      .put<CartItemResponse>(`${this.baseUrl}/${itemId}`, { quantity })
      .pipe(
        map(mapItem),
        tap(() => this.loadCart())
      );
  }

  removeItem(itemId: number): Observable<unknown> {
    return this.http.delete(`${this.baseUrl}/${itemId}`).pipe(
      tap(() => this.loadCart())
    );
  }

  clearCart(): void {
    this.cartItems.set([]);
  }
}
