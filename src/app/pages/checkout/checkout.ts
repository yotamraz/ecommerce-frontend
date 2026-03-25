import { Component, inject, OnInit, signal } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { CurrencyPipe } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { CartService } from '../../services/cart.service';
import { OrderService } from '../../services/order.service';

@Component({
  selector: 'app-checkout',
  standalone: true,
  imports: [CurrencyPipe, FormsModule, RouterLink],
  templateUrl: './checkout.html',
  styleUrl: './checkout.scss',
})
export class CheckoutPage implements OnInit {
  private router = inject(Router);
  protected cartService = inject(CartService);
  private orderService = inject(OrderService);

  customerName = signal('');
  customerEmail = signal('');
  shippingAddress = signal('');
  submitting = signal(false);
  error = signal('');

  ngOnInit(): void {
    this.cartService.loadCart();
  }

  placeOrder(): void {
    if (!this.customerName().trim() || !this.customerEmail().trim() || !this.shippingAddress().trim()) {
      this.error.set('Please fill in all fields.');
      return;
    }

    this.submitting.set(true);
    this.error.set('');

    this.orderService
      .placeOrder({
        customer_name: this.customerName(),
        customer_email: this.customerEmail(),
        shipping_address: this.shippingAddress(),
      })
      .subscribe({
        next: (order) => {
          this.cartService.clearCart();
          this.router.navigate(['/orders', order.id]);
        },
        error: (err) => {
          this.submitting.set(false);
          this.error.set(err.error?.error || 'Failed to place order. Please try again.');
        },
      });
  }
}
