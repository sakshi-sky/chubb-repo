import { Component, OnDestroy, signal } from '@angular/core';
import { BehaviorSubject, Subscription } from 'rxjs';

interface Subscriber {
  name: string;
  subscribed: ReturnType<typeof signal<boolean>>;
  value: ReturnType<typeof signal<number | null>>;
  subscription?: Subscription;
}

@Component({
  selector: 'app-shopping-cart-demo',
  imports: [],
  templateUrl: './shopping-cart-demo.html',
  styleUrl: './shopping-cart-demo.css'
})
export class ShoppingCartDemo implements OnDestroy {

  // BehaviorSubject: always holds the current cart count
  cartCount = new BehaviorSubject<number>(0);

  count = signal(0);

  output = signal<string[]>([]);

  subscribers: Subscriber[] = [
    { name: 'Subscriber 1', subscribed: signal(false), value: signal<number | null>(null) },
    { name: 'Subscriber 2', subscribed: signal(false), value: signal<number | null>(null) }
  ];

  addProduct() {
    this.changeCount(this.cartCount.value + 1);
  }

  removeProduct() {
    if (this.cartCount.value > 0) {
      this.changeCount(this.cartCount.value - 1);
    }
  }

  private changeCount(value: number) {
    this.cartCount.next(value);
    this.count.set(value);
  }

  toggle(subscriber: Subscriber) {

    if (subscriber.subscribed()) {
      subscriber.subscription?.unsubscribe();
      subscriber.subscribed.set(false);
      subscriber.value.set(null);
      this.log(subscriber.name + ' unsubscribed');
      return;
    }

    subscriber.subscribed.set(true);

    // a BehaviorSubject gives the current value straight away on subscribe
    subscriber.subscription = this.cartCount.subscribe(value => {
      subscriber.value.set(value);
      this.log(subscriber.name + ' received: ' + value);
    });
  }

  resetDemo() {
    this.unsubscribeAll();
    this.changeCount(0);
    this.output.set([]);
  }

  private log(message: string) {
    console.log(message);
    this.output.update(lines => [...lines, message]);
  }

  private unsubscribeAll() {
    for (const subscriber of this.subscribers) {
      subscriber.subscription?.unsubscribe();
      subscriber.subscribed.set(false);
      subscriber.value.set(null);
    }
  }

  ngOnDestroy() {
    this.unsubscribeAll();
  }

}
