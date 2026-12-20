
import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class ShoppingCartService {

  private cartCount = new BehaviorSubject<number>(0);

  // Observable exposed to subscribers
  cartCount$ = this.cartCount.asObservable();

  addProduct() {
    this.cartCount.next(this.cartCount.value + 1);
  }

  removeProduct() {
    if (this.cartCount.value > 0) {
      this.cartCount.next(this.cartCount.value - 1);
    }
  }

  resetCart() {
    this.cartCount.next(0);
  }
}
