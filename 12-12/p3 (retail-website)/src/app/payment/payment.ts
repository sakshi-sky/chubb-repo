import { Component, DestroyRef, inject, signal } from '@angular/core';
import { CurrencyPipe, DatePipe } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { Order } from '../models/shop.models';
import { CartService } from '../services/cart-service';
import { OrderService } from '../services/order-service';
import { ProductService } from '../services/product-service';

type Step = 'form' | 'processing' | 'accept' | 'success';

@Component({
  selector: 'app-payment',
  imports: [FormsModule, RouterLink, CurrencyPipe, DatePipe],
  templateUrl: './payment.html',
  styleUrl: './payment.css'
})
export class Payment {

  cart = inject(CartService);
  products = inject(ProductService);
  private orders = inject(OrderService);
  private timers: ReturnType<typeof setTimeout>[] = [];

  step = signal<Step>('form');
  processingText = signal('');
  notice = signal('');
  order = signal<Order | null>(null);
  reference = signal('');

  // dummy data, so the page can be tried without typing anything
  method: 'card' | 'upi' = 'card';
  card = { number: '4111 1111 1111 1111', name: 'Test User', expiry: '12/30', cvv: '123' };
  upi = { id: 'testuser@upi' };
  upiVerified = signal(false);
  verifying = signal(false);

  total = this.cart.subtotal;

  constructor() {
    inject(DestroyRef).onDestroy(() => this.timers.forEach(t => clearTimeout(t)));
  }

  // ---- input helpers -------------------------------------------------

  onCardNumber(value: string) {
    this.card.number = value.replace(/\D/g, '').slice(0, 16).replace(/(.{4})(?=.)/g, '$1 ');
  }

  onExpiry(value: string) {
    const digits = value.replace(/\D/g, '').slice(0, 4);
    this.card.expiry = digits.length > 2 ? digits.slice(0, 2) + '/' + digits.slice(2) : digits;
  }

  onCvv(value: string) {
    this.card.cvv = value.replace(/\D/g, '').slice(0, 3);
  }

  onUpiChange(value: string) {
    this.upi.id = value.trim();
    this.upiVerified.set(false);
  }

  get cardBrand(): string {
    const first = this.card.number.charAt(0);
    if (first === '4') return 'Visa';
    if (first === '5') return 'Mastercard';
    if (first === '6') return 'RuPay';
    return '';
  }

  get last4(): string {
    return this.card.number.replace(/\D/g, '').slice(-4);
  }

  get paidWith(): string {
    return this.method === 'card'
      ? `${this.cardBrand || 'Card'} ending ${this.last4}`
      : `UPI (${this.upi.id})`;
  }

  fillDummy() {
    this.card = { number: '4111 1111 1111 1111', name: 'Test User', expiry: '12/30', cvv: '123' };
    this.upi.id = 'testuser@upi';
    this.upiVerified.set(false);
    this.notice.set('');
  }

  verifyUpi() {
    this.verifying.set(true);
    this.later(() => {
      this.verifying.set(false);
      this.upiVerified.set(true);
    }, 800);
  }

  // ---- the payment steps ---------------------------------------------

  // 1. customer presses Pay
  pay() {
    this.notice.set('');
    this.reference.set('TXN' + Math.floor(10000000 + Math.random() * 90000000));
    this.processingText.set(this.method === 'card' ? 'Contacting your bank...' : 'Sending a request to your UPI app...');
    this.step.set('processing');
    this.later(() => this.step.set('accept'), 1500);
  }

  // 2. the bank / UPI app asks for approval, customer presses Accept payment
  accept() {
    this.processingText.set('Confirming your payment...');
    this.step.set('processing');
    this.later(() => {
      // 3. payment accepted, so the order is placed and the cart is emptied
      const placed = this.orders.place(
        this.cart.lines(),
        this.cart.subtotal(),
        this.method === 'card' ? 'Credit / Debit card' : 'UPI',
        this.paidWith
      );
      this.order.set(placed);
      this.cart.clear();
      this.step.set('success');
    }, 1300);
  }

  decline() {
    this.notice.set('The payment was declined. No money has been taken. You can try again.');
    this.step.set('form');
  }

  private later(fn: () => void, ms: number) {
    this.timers.push(setTimeout(fn, ms));
  }
}
