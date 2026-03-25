import { Component, inject, OnInit } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CurrencyPipe } from '@angular/common';
import { CartService } from '../../services/cart.service';

@Component({
  selector: 'app-cart',
  standalone: true,
  imports: [RouterLink, CurrencyPipe],
  templateUrl: './cart.html',
  styleUrl: './cart.scss',
})
export class CartPage implements OnInit {
  protected cartService = inject(CartService);

  ngOnInit(): void {
    this.cartService.loadCart();
  }

  incrementItem(itemId: number, currentQty: number): void {
    this.cartService.updateQuantity(itemId, currentQty + 1).subscribe();
  }

  decrementItem(itemId: number, currentQty: number): void {
    if (currentQty <= 1) {
      this.removeItem(itemId);
    } else {
      this.cartService.updateQuantity(itemId, currentQty - 1).subscribe();
    }
  }

  removeItem(itemId: number): void {
    this.cartService.removeItem(itemId).subscribe();
  }
}
