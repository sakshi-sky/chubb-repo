import { TestBed } from '@angular/core/testing';
import { OrderService } from './order-service';

describe('OrderService', () => {
  it('should place an order with an id and remember it', () => {
    TestBed.configureTestingModule({});
    const service = TestBed.inject(OrderService);
    const order = service.place([], 1000, 'UPI', 'UPI (a@upi)');
    expect(order.id).toMatch(/^SZ-\d{8}-\d{4}$/);
    expect(order.total).toBe(1000);
    expect(service.orders().length).toBe(1);
  });
});
