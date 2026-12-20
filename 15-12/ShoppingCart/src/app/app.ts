
import { Component, OnInit, OnDestroy } from '@angular/core';
import { Subscription } from 'rxjs';
import { ShoppingCartService } from './shopping';

@Component({
  selector: 'app-root',
  standalone: true,
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App implements OnInit, OnDestroy {

  cartCount = 0;

  subscriber1Active = false;
  subscriber2Active = false;

  subscriber1Value = '—';
  subscriber2Value = '—';

  consoleOutput: string[] = [];

  private cartSubscription!: Subscription;
  private subscriber1!: Subscription;
  private subscriber2!: Subscription;

  constructor(private cartService: ShoppingCartService) {}

  ngOnInit() {

    // Main component listens to cart count
    this.cartSubscription = this.cartService.cartCount$.subscribe(
      count => {
        this.cartCount = count;
      }
    );

  }

  addProduct() {
    this.cartService.addProduct();
  }

  removeProduct() {
    this.cartService.removeProduct();
  }

  subscribe1() {

    if (this.subscriber1Active) {
      this.subscriber1.unsubscribe();
      this.subscriber1Active = false;
      this.addLog('Subscriber 1 unsubscribed');
      return;
    }

    this.subscriber1 = this.cartService.cartCount$.subscribe(count => {
      this.subscriber1Value = count.toString();
      this.addLog('Subscriber 1 received: ' + count);
    });

    this.subscriber1Active = true;
  }

  subscribe2() {

    if (this.subscriber2Active) {
      this.subscriber2.unsubscribe();
      this.subscriber2Active = false;
      this.addLog('Subscriber 2 unsubscribed');
      return;
    }

    this.subscriber2 = this.cartService.cartCount$.subscribe(count => {
      this.subscriber2Value = count.toString();
      this.addLog('Subscriber 2 received: ' + count);
    });

    this.subscriber2Active = true;
  }

  addLog(message: string) {
    this.consoleOutput.unshift(message);

    // Keep only the latest 8 messages
    this.consoleOutput = this.consoleOutput.slice(0, 8);
  }

  resetDemo() {

    if (this.subscriber1Active) {
      this.subscriber1.unsubscribe();
    }

    if (this.subscriber2Active) {
      this.subscriber2.unsubscribe();
    }

    this.subscriber1Active = false;
    this.subscriber2Active = false;

    this.subscriber1Value = '—';
    this.subscriber2Value = '—';

    this.consoleOutput = [];

    this.cartService.resetCart();
  }

  ngOnDestroy() {
    this.cartSubscription?.unsubscribe();

    if (this.subscriber1Active) {
      this.subscriber1?.unsubscribe();
    }

    if (this.subscriber2Active) {
      this.subscriber2?.unsubscribe();
    }
  }
}
