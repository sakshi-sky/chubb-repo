import { Component, inject } from '@angular/core';
import { CartService } from '../cart-service';

@Component({
  imports: [],
  selector: 'app-products',
  styleUrl: './products.css',
  templateUrl: './products.html',
})
export class Products {

  private cartService = inject(CartService);

  add() {
    this.cartService.addProduct();
  }

  remove() {
    this.cartService.removeProduct();
  }

}
