import { Service, signal } from '@angular/core';
import { CartLine, Order } from '../models/shop.models';

@Service()
export class OrderService {

  readonly orders = signal<Order[]>([]);

  place(lines: CartLine[], total: number, method: string, paidWith: string): Order {
    const now = new Date();
    const stamp = `${now.getFullYear()}${String(now.getMonth() + 1).padStart(2, '0')}${String(now.getDate()).padStart(2, '0')}`;
    const order: Order = {
      id: `SZ-${stamp}-${Math.floor(1000 + Math.random() * 9000)}`,
      date: now,
      lines,
      total,
      method,
      paidWith
    };
    this.orders.update(list => [order, ...list]);
    return order;
  }
}
