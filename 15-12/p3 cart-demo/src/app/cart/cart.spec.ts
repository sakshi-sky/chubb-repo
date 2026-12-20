import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Cart } from './cart';
import { CartService } from '../cart-service';

describe('Cart', () => {
  let component: Cart;
  let fixture: ComponentFixture<Cart>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Cart],
    }).compileComponents();

    fixture = TestBed.createComponent(Cart);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('shows the count from the service and updates live', async () => {
    const el = fixture.nativeElement as HTMLElement;
    expect(el.textContent).toContain('Cart Count: 0');
    const cart = TestBed.inject(CartService);
    cart.addProduct();
    cart.addProduct();
    await fixture.whenStable();
    expect(el.textContent).toContain('Cart Count: 2');
  });
});
