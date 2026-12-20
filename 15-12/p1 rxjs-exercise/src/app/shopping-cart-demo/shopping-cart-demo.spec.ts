import { TestBed } from '@angular/core/testing';
import { ShoppingCartDemo } from './shopping-cart-demo';

describe('ShoppingCartDemo', () => {
  function setup() {
    const fixture = TestBed.createComponent(ShoppingCartDemo);
    vi.spyOn(console, 'log').mockImplementation(() => {});
    return { fixture, comp: fixture.componentInstance, el: fixture.nativeElement as HTMLElement };
  }

  it('adds and removes products, and Remove stops at zero', async () => {
    const { fixture, comp, el } = setup();
    await fixture.whenStable();
    expect((el.querySelector('.remove') as HTMLButtonElement).disabled).toBe(true);
    comp.addProduct();
    comp.addProduct();
    comp.removeProduct();
    comp.removeProduct();
    comp.removeProduct();
    expect(comp.count()).toBe(0);
  });

  it('a new subscriber immediately gets the current count', () => {
    const { comp } = setup();
    comp.addProduct();
    comp.addProduct();
    comp.addProduct();
    comp.toggle(comp.subscribers[0]);
    expect(comp.subscribers[0].value()).toBe(3);
    comp.addProduct();
    expect(comp.subscribers[0].value()).toBe(4);
    expect(comp.subscribers[1].value()).toBeNull();
    comp.toggle(comp.subscribers[1]);
    expect(comp.subscribers[1].value()).toBe(4);
  });

  it('unsubscribed users stop receiving, and reset clears everything', () => {
    const { comp } = setup();
    comp.toggle(comp.subscribers[0]);
    comp.toggle(comp.subscribers[0]);
    comp.addProduct();
    expect(comp.subscribers[0].value()).toBeNull();
    comp.toggle(comp.subscribers[1]);
    comp.resetDemo();
    expect(comp.count()).toBe(0);
    expect(comp.output()).toEqual([]);
    expect(comp.subscribers[1].subscribed()).toBe(false);
  });
});
