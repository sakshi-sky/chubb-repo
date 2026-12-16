import { TestBed } from '@angular/core/testing';
import { PurchaseOrder } from './purchase-order';

describe('PurchaseOrder', () => {
  function setup() {
    const fixture = TestBed.createComponent(PurchaseOrder);
    return { fixture, comp: fixture.componentInstance, el: fixture.nativeElement as HTMLElement };
  }

  it('totals price x quantity across added and removed products', async () => {
    const { fixture, comp, el } = setup();
    comp.products.at(0).patchValue({ name: 'Pen', price: 10, quantity: 3 });
    comp.addProduct();
    comp.products.at(1).patchValue({ name: 'Book', price: 50, quantity: 2 });
    expect(comp.totalAmount).toBe(130);
    comp.removeProduct(0);
    await fixture.whenStable();
    expect(el.textContent).toContain('Total Amount: 100');
  });

  it('submits only a valid order with at least one product', () => {
    const { comp } = setup();
    const spy = vi.spyOn(console, 'log').mockImplementation(() => {});
    comp.submitOrder();
    expect(spy).not.toHaveBeenCalled();
    comp.orderForm.controls.customerName.setValue('Tiya');
    comp.products.at(0).patchValue({ name: 'Pen', price: 10 });
    comp.submitOrder();
    expect(spy).toHaveBeenCalledWith('Total Amount:', 10);
    spy.mockClear();
    comp.removeProduct(0);
    comp.submitOrder();
    expect(spy).not.toHaveBeenCalled();
    spy.mockRestore();
  });
});
