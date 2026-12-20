import { Service } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

@Service()
export class CartService { // only cart service should control addition and removal of products from the cart

  private cart = new BehaviorSubject<number>(0);

  cartCount$ = this.cart.asObservable();
  // if you expose the behavior subject directly,
  // it can be modified from outside the service

  addProduct() {

    let count = this.cart.getValue();

    this.cart.next(count + 1);

  }

  removeProduct() {

    let count = this.cart.getValue();

    if (count > 0) {
      this.cart.next(count - 1);
    }

  }

}
