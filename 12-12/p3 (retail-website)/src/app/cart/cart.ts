import { Component, inject } from '@angular/core';
import { CurrencyPipe, DatePipe } from '@angular/common';
import { RouterLink } from '@angular/router';
import { CartLine } from '../models/shop.models';
import { CartService } from '../services/cart-service';
import { ProductService } from '../services/product-service';

@Component({
  selector: 'app-cart',
  imports: [RouterLink, CurrencyPipe, DatePipe],
  templateUrl: './cart.html',
  styleUrl: './cart.css'
})
export class Cart {

  cart = inject(CartService);
  products = inject(ProductService);

  quantityOptions(line: CartLine): number[] {
    const max = Math.min(10, line.product.stock);
    return Array.from({ length: max }, (_, i) => i + 1);
  }

  changeQty(line: CartLine, value: string) {
    this.cart.setQty(line.productId, Number(value));
  }

  remove(line: CartLine) {
    this.cart.remove(line.productId);
  }
}
