import { TestBed } from '@angular/core/testing';
import { firstValueFrom } from 'rxjs';
import { CartService } from './cart-service';

describe('CartService', () => {
  let service: CartService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(CartService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('starts at 0, adds, and never goes below 0', async () => {
    expect(await firstValueFrom(service.cartCount$)).toBe(0);
    service.removeProduct();
    expect(await firstValueFrom(service.cartCount$)).toBe(0);
    service.addProduct();
    service.addProduct();
    service.removeProduct();
    expect(await firstValueFrom(service.cartCount$)).toBe(1);
  });

  it('a late subscriber gets the current count', async () => {
    service.addProduct();
    service.addProduct();
    expect(await firstValueFrom(service.cartCount$)).toBe(2);
  });
});
