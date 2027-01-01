import { Component, inject, signal } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { CurrencyPipe } from '@angular/common';
import { ProductService, Product } from '../product-service';

@Component({
  imports: [RouterLink, CurrencyPipe],
  selector: 'app-product-details',
  styleUrl: './product-details.css',
  templateUrl: './product-details.html',
})
export class ProductDetails {

  private route = inject(ActivatedRoute);
  private productService = inject(ProductService);

  product = signal<Product | null>(null);
  loading = signal(true);
  errorMessage = signal('');

  constructor() {
    // the product id comes from the route parameter: /products/:id
    this.route.paramMap.subscribe(params => {
      const id = Number(params.get('id'));

      if (!Number.isInteger(id) || id <= 0) {
        this.showNotFound();
        return;
      }

      this.loadProduct(id);
    });
  }

  loadProduct(id: number) {
    this.loading.set(true);
    this.errorMessage.set('');

    this.productService.getProduct(id).subscribe({
      next: data => {
        this.product.set(data);
        this.loading.set(false);
      },
      error: err => {
        console.log('API Error:', err);
        if (err.status === 404) {
          this.showNotFound();
        } else {
          this.product.set(null);
          this.errorMessage.set('Could not load the product. Check that ProductAPI is running.');
          this.loading.set(false);
        }
      }
    });
  }

  private showNotFound() {
    this.product.set(null);
    this.errorMessage.set('Product not found. The ID may be wrong or the product may have been deleted.');
    this.loading.set(false);
  }

}
