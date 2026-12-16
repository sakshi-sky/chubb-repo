import { TestBed } from '@angular/core/testing';
import { ProductStock } from './product-stock';

describe('ProductStock', () => {
  it('shows stock status and disables Purchase only when stock is zero', async () => {
    const fixture = TestBed.createComponent(ProductStock);
    await fixture.whenStable();
    const el = fixture.nativeElement as HTMLElement;
    const rows = Array.from(el.querySelectorAll('tbody tr'));
    const status = rows.map(r => r.querySelectorAll('td')[3].textContent!.trim());
    expect(status).toEqual(['In Stock', 'Out of Stock', 'Low Stock', 'In Stock']);
    const disabled = rows.map(r => r.querySelector('button')!.disabled);
    expect(disabled).toEqual([false, true, false, false]);
  });
});
