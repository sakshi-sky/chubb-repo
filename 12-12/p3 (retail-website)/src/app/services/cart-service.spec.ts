import { TestBed } from '@angular/core/testing';
import { CartService } from './cart-service';
import { ProductService } from './product-service';

describe('CartService', () => {
  let cart: CartService;
  let products: ProductService;

  beforeEach(() => {
    localStorage.clear();
    TestBed.configureTestingModule({});
    cart = TestBed.inject(CartService);
    products = TestBed.inject(ProductService);
  });

  it('should start empty', () => {
    expect(cart.count()).toBe(0);
    expect(cart.subtotal()).toBe(0);
  });

  it('should add items and work out the total', () => {
    const a = products.byId(123)!;
    const b = products.byId(104)!;
    cart.add(a, 2);
    cart.add(b);
    expect(cart.count()).toBe(3);
    expect(cart.subtotal()).toBe(a.price * 2 + b.price);
  });

  it('should merge the same product into one line', () => {
    cart.add(products.byId(123)!);
    cart.add(products.byId(123)!);
    expect(cart.lines().length).toBe(1);
    expect(cart.count()).toBe(2);
  });

  it('should change quantity, remove and clear', () => {
    cart.add(products.byId(123)!);
    cart.setQty(123, 4);
    expect(cart.count()).toBe(4);
    cart.remove(123);
    expect(cart.count()).toBe(0);
    cart.add(products.byId(124)!);
    cart.clear();
    expect(cart.lines()).toEqual([]);
  });

  it('should work out how much the customer saves', () => {
    const p = products.byId(123)!;
    cart.add(p);
    expect(cart.savings()).toBe(p.mrp - p.price);
  });
});
