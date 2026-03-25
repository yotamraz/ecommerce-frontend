import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Order } from '../models/order.model';

@Injectable({
  providedIn: 'root',
})
export class OrderService {
  private http = inject(HttpClient);
  private baseUrl = '/api/orders';

  placeOrder(orderData: {
    customer_name: string;
    customer_email: string;
    shipping_address: string;
  }): Observable<Order> {
    return this.http.post<Order>(this.baseUrl, orderData);
  }

  getOrder(id: number): Observable<Order> {
    return this.http.get<Order>(`${this.baseUrl}/${id}`);
  }
}
