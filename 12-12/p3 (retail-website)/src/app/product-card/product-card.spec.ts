import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { ProductCard } from './product-card';
import { ProductService } from '../services/product-service';

describe('ProductCard', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ProductCard],
      providers: [provideRouter([])],
    }).compileComponents();
  });

  it('should show the product and tell the parent when Add to Cart is pressed', async () => {
    const product = TestBed.inject(ProductService).byId(123)!;
    const fixture = TestBed.createComponent(ProductCard);
    fixture.componentRef.setInput('product', product);
    await fixture.whenStable();

    const added: unknown[] = [];
    fixture.componentInstance.addToCart.subscribe(p => added.push(p));

    const el = fixture.nativeElement as HTMLElement;
    expect(el.textContent).toContain('iPhone 13 Pro');
    expect(el.textContent).toContain('91,299');

    (el.querySelector('button') as HTMLButtonElement).click();
    expect(added).toEqual([product]);
  });
});
