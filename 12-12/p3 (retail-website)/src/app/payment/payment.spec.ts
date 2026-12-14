import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { vi } from 'vitest';
import { Payment } from './payment';
import { CartService } from '../services/cart-service';
import { ProductService } from '../services/product-service';

describe('Payment', () => {
  beforeEach(async () => {
    localStorage.clear();
    vi.useFakeTimers();
    await TestBed.configureTestingModule({
      imports: [Payment],
      providers: [provideRouter([])],
    }).compileComponents();
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  it('should be prefilled with dummy card details', () => {
    const payment = TestBed.createComponent(Payment).componentInstance;
    expect(payment.card.number).toBe('4111 1111 1111 1111');
    expect(payment.cardBrand).toBe('Visa');
    expect(payment.last4).toBe('1111');
  });

  it('should format the card number and expiry while typing', () => {
    const payment = TestBed.createComponent(Payment).componentInstance;
    payment.onCardNumber('5555444433332222999');
    expect(payment.card.number).toBe('5555 4444 3333 2222');
    payment.onExpiry('1129');
    expect(payment.card.expiry).toBe('11/29');
  });

  it('should go from pay, to accept payment, to order placed, and empty the cart', () => {
    const cart = TestBed.inject(CartService);
    const product = TestBed.inject(ProductService).byId(104)!;
    cart.add(product, 2);

    const payment = TestBed.createComponent(Payment).componentInstance;
    expect(payment.step()).toBe('form');

    payment.pay();
    expect(payment.step()).toBe('processing');
    vi.advanceTimersByTime(1500);
    expect(payment.step()).toBe('accept');

    payment.accept();
    vi.advanceTimersByTime(1300);
    expect(payment.step()).toBe('success');
    expect(payment.order()?.total).toBe(product.price * 2);
    expect(payment.order()?.id).toMatch(/^SZ-/);
    expect(cart.count()).toBe(0);
  });

  it('should return to the form with a message when the payment is declined', () => {
    const payment = TestBed.createComponent(Payment).componentInstance;
    payment.pay();
    vi.advanceTimersByTime(1500);
    payment.decline();
    expect(payment.step()).toBe('form');
    expect(payment.notice()).toContain('declined');
  });
});
