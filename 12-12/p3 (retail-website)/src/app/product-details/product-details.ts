import { Component, computed, inject, linkedSignal, signal } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { CurrencyPipe, DatePipe } from '@angular/common';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { Product } from '../models/shop.models';
import { CartService } from '../services/cart-service';
import { ProductService } from '../services/product-service';
import { ProductCard } from '../product-card/product-card';
import { Rating } from '../rating/rating';

@Component({
  selector: 'app-product-details',
  imports: [RouterLink, CurrencyPipe, DatePipe, ProductCard, Rating],
  templateUrl: './product-details.html',
  styleUrl: './product-details.css'
})
export class ProductDetails {

  private route = inject(ActivatedRoute);
  private router = inject(Router);
  private cart = inject(CartService);
  products = inject(ProductService);

  // the :id in /products/:id
  private params = toSignal(this.route.paramMap, { initialValue: this.route.snapshot.paramMap });

  product = computed(() => this.products.byId(Number(this.params().get('id'))));

  // which photo is shown large; goes back to the first one whenever another product is opened
  imageIndex = linkedSignal(() => {
    this.product();
    return 0;
  });

  qty = signal(1);

  mainImage = computed(() => this.product()?.images[this.imageIndex()] ?? '');

  quantities = computed(() => {
    const max = Math.min(10, this.product()?.stock ?? 1);
    return Array.from({ length: max }, (_, i) => i + 1);
  });

  related = computed(() => {
    const p = this.product();
    return p ? this.products.related(p) : [];
  });

  addToCart() {
    const p = this.product();
    if (p) this.cart.add(p, this.qty());
  }

  buyNow() {
    this.addToCart();
    this.router.navigate(['/cart']);
  }

  addRelated(p: Product) {
    this.cart.add(p);
  }
}
