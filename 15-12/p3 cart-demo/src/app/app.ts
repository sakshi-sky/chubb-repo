import { Component, signal } from '@angular/core';
import { Products } from './products/products';
import { Cart } from './cart/cart';

@Component({
  selector: 'app-root',
  imports: [Products, Cart],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {

  showCart = signal(true);

  toggleCart() {
    this.showCart.update(value => !value);
    // if value is true, it will become false and vice versa
  }

}
