import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ProductList } from './product-list';

describe('ProductList', () => {
  let fixture: ComponentFixture<ProductList>;
  let component: ProductList;
  let el: HTMLElement;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ProductList],
    }).compileComponents();

    fixture = TestBed.createComponent(ProductList);
    component = fixture.componentInstance;
    el = fixture.nativeElement as HTMLElement;
    await fixture.whenStable();
  });

  const rows = () => el.querySelectorAll('tbody tr');

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should show 5 products with serial numbers 1 to 5', () => {
    expect(rows().length).toBe(5);
    expect(rows()[0].querySelector('td')?.textContent).toBe('1');
    expect(rows()[4].querySelector('td')?.textContent).toBe('5');
  });

  it('should show the right stock status', () => {
    const status = Array.from(rows()).map((r) => r.querySelectorAll('td')[6].textContent?.trim());
    expect(status).toEqual(['In Stock', 'Low Stock', 'Out of Stock', 'In Stock', 'Low Stock']);
  });

  it('should delete a product', async () => {
    component.deleteProduct(103);
    await fixture.whenStable();
    expect(rows().length).toBe(4);
  });

  it('should show "No products available" after Clear All', async () => {
    component.clearAll();
    await fixture.whenStable();
    expect(el.textContent).toContain('No products available');
  });

  it('should hide and show the table', async () => {
    component.toggleProducts();
    await fixture.whenStable();
    expect(el.querySelector('table')).toBeNull();
    component.toggleProducts();
    await fixture.whenStable();
    expect(el.querySelector('table')).not.toBeNull();
  });

  it('should switch category information', async () => {
    component.selectCategory('Furniture');
    await fixture.whenStable();
    expect(el.querySelector('.info')?.textContent).toContain('Desks, chairs');
  });
});
