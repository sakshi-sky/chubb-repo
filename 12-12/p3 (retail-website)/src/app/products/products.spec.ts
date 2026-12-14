import { TestBed } from '@angular/core/testing';
import { provideRouter, Router } from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';
import { Products } from './products';
import { ProductService } from '../services/product-service';

describe('Products', () => {
  beforeEach(async () => {
    localStorage.clear();
    await TestBed.configureTestingModule({
      providers: [provideRouter([{ path: 'products', component: Products }])],
    }).compileComponents();
  });

  it('should list every product on the first page when nothing is searched', async () => {
    const harness = await RouterTestingHarness.create('/products');
    const cards = (harness.routeNativeElement as HTMLElement).querySelectorAll('app-product-card');
    expect(cards.length).toBe(12);
    expect(harness.routeNativeElement?.textContent).toContain('1-12 of 77 results');
  });

  it('should show only matching products for ?q=', async () => {
    const harness = await RouterTestingHarness.create('/products?q=watch');
    const cards = (harness.routeNativeElement as HTMLElement).querySelectorAll('app-product-card');
    expect(cards.length).toBe(Math.min(12, TestBed.inject(ProductService).search('watch', 'all', 'featured').length));
    expect(harness.routeNativeElement?.textContent).toContain('"watch"');
  });

  it('should say so when nothing matches', async () => {
    const harness = await RouterTestingHarness.create('/products?q=zzzz');
    expect(harness.routeNativeElement?.textContent).toContain('No results for "zzzz"');
  });

  it('should go to page 2 with the Next button', async () => {
    const harness = await RouterTestingHarness.create('/products');
    const next = Array.from((harness.routeNativeElement as HTMLElement).querySelectorAll('.pager button'))
      .find(b => b.textContent?.trim() === 'Next') as HTMLButtonElement;
    next.click();
    await harness.fixture.whenStable();
    expect(TestBed.inject(Router).url).toContain('page=2');
  });
});
