import { Component, inject } from '@angular/core';
import { AsyncPipe } from '@angular/common';
import { CartService } from '../cart-service';

@Component({
  selector: 'app-cart',
  imports: [AsyncPipe],
  templateUrl: './cart.html',
  styleUrl: './cart.css'
})
export class Cart {

  cartService = inject(CartService);

  cartCount$ = this.cartService.cartCount$;

}
