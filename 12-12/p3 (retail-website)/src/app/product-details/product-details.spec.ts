import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';
import { ProductDetails } from './product-details';
import { CartService } from '../services/cart-service';

describe('ProductDetails', () => {
  beforeEach(async () => {
    localStorage.clear();
    await TestBed.configureTestingModule({
      providers: [provideRouter([{ path: 'products/:id', component: ProductDetails }])],
    }).compileComponents();
  });

  it('should show the product for the id in the address', async () => {
    const harness = await RouterTestingHarness.create('/products/78');
    expect(harness.routeNativeElement?.textContent).toContain('MacBook Pro');
  });

  it('should say so when the id does not exist', async () => {
    const harness = await RouterTestingHarness.create('/products/999');
    expect(harness.routeNativeElement?.textContent).toContain('could not find that product');
  });

  it('should show the chosen photo large when a thumbnail is clicked', async () => {
    const harness = await RouterTestingHarness.create('/products/123');
    const el = harness.routeNativeElement as HTMLElement;
    const big = () => (el.querySelector('.big img') as HTMLImageElement).getAttribute('src');
    expect(big()).toContain('/123/1.webp');
    (el.querySelectorAll('.th')[1] as HTMLButtonElement).click();
    await harness.fixture.whenStable();
    expect(big()).toContain('/123/2.webp');
  });

  it('should add the quantity chosen to the cart', async () => {
    const harness = await RouterTestingHarness.create('/products/123');
    const el = harness.routeNativeElement as HTMLElement;
    const select = el.querySelector('.qty select') as HTMLSelectElement;
    select.value = '3';
    select.dispatchEvent(new Event('change'));
    await harness.fixture.whenStable();
    (Array.from(el.querySelectorAll('button')).find(b => b.textContent?.includes('Add to Cart')) as HTMLButtonElement).click();

    const lines = TestBed.inject(CartService).lines();
    expect(lines.length).toBe(1);
    expect(lines[0].qty).toBe(3);
  });
});
