import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () =>
      import('./pages/product-list/product-list').then((m) => m.ProductList),
  },
  {
    path: 'products/:id',
    loadComponent: () =>
      import('./pages/product-detail/product-detail').then((m) => m.ProductDetail),
  },
  {
    path: 'cart',
    loadComponent: () =>
      import('./pages/cart/cart').then((m) => m.CartPage),
  },
  {
    path: 'checkout',
    loadComponent: () =>
      import('./pages/checkout/checkout').then((m) => m.CheckoutPage),
  },
  {
    path: 'orders/:id',
    loadComponent: () =>
      import('./pages/order-confirmation/order-confirmation').then(
        (m) => m.OrderConfirmation
      ),
  },
  {
    path: '**',
    redirectTo: '',
  },
];
