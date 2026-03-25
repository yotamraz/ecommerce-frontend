import { Component, inject, OnInit, signal, computed } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CurrencyPipe } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ProductService } from '../../services/product.service';
import { CartService } from '../../services/cart.service';
import { Product } from '../../models/product.model';

interface CategoryGroup {
  name: string;
  products: Product[];
}

@Component({
  selector: 'app-product-list',
  standalone: true,
  imports: [RouterLink, CurrencyPipe, FormsModule],
  templateUrl: './product-list.html',
  styleUrl: './product-list.scss',
})
export class ProductList implements OnInit {
  private productService = inject(ProductService);
  private cartService = inject(CartService);

  products = signal<Product[]>([]);
  searchQuery = signal('');
  loading = signal(true);
  addingToCart = signal<number | null>(null);

  categoryGroups = computed<CategoryGroup[]>(() => {
    const query = this.searchQuery().toLowerCase().trim();
    let filtered = this.products();
    if (query) {
      filtered = filtered.filter(
        (p) =>
          p.name.toLowerCase().includes(query) ||
          p.description.toLowerCase().includes(query) ||
          p.category.toLowerCase().includes(query)
      );
    }

    const groupMap = new Map<string, Product[]>();
    for (const product of filtered) {
      const cat = product.category || 'Other';
      if (!groupMap.has(cat)) {
        groupMap.set(cat, []);
      }
      groupMap.get(cat)!.push(product);
    }

    return Array.from(groupMap.entries()).map(([name, products]) => ({
      name,
      products,
    }));
  });

  ngOnInit(): void {
    this.productService.getProducts().subscribe({
      next: (products) => {
        this.products.set(products);
        this.loading.set(false);
      },
      error: () => this.loading.set(false),
    });
  }

  onSearchChange(value: string): void {
    this.searchQuery.set(value);
  }

  addToCart(product: Product): void {
    this.addingToCart.set(product.id);
    this.cartService.addToCart(product.id, 1).subscribe({
      next: () => {
        setTimeout(() => this.addingToCart.set(null), 600);
      },
      error: () => this.addingToCart.set(null),
    });
  }
}
