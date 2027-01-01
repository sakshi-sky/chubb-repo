import { Component, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CurrencyPipe } from '@angular/common';
import { ProductService, Product } from '../product-service';

@Component({
  imports: [RouterLink, CurrencyPipe],
  selector: 'app-products',
  styleUrl: './products.css',
  templateUrl: './products.html',
})
export class Products {

  private productService = inject(ProductService);

  products = signal<Product[]>([]);
  loading = signal(true);
  errorMessage = signal('');

  constructor() {
    this.loadProducts();
  }

  loadProducts() {
    this.loading.set(true);
    this.errorMessage.set('');

    this.productService.getProducts().subscribe({
      next: data => {
        this.products.set(data);
        this.loading.set(false);
      },
      error: err => {
        console.log('API Error:', err);
        this.errorMessage.set('Could not load the products. Check that ProductAPI is running.');
        this.loading.set(false);
      }
    });
  }

  deleteProduct(product: Product) {
    if (!confirm(`Delete "${product.title}"?`)) {
      return;
    }

    this.productService.deleteProduct(product.id).subscribe({
      // refresh the list when the delete succeeds
      next: () => this.loadProducts(),
      error: err => {
        console.log('API Error:', err);
        if (err.status === 404) {
          this.errorMessage.set('That product was not found. It may already be deleted.');
          this.loadProducts();
        } else {
          this.errorMessage.set('Could not delete the product. Check that ProductAPI is running.');
        }
      }
    });
  }

}
