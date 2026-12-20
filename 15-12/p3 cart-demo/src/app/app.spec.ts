import { TestBed } from '@angular/core/testing';
import { App } from './app';

describe('App', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [App],
    }).compileComponents();
  });

  it('should create the app', () => {
    const fixture = TestBed.createComponent(App);
    expect(fixture.componentInstance).toBeTruthy();
  });

  it('adding a product updates the cart, and the toggle hides it', async () => {
    const fixture = TestBed.createComponent(App);
    await fixture.whenStable();
    const el = fixture.nativeElement as HTMLElement;
    expect(el.textContent).toContain('Cart Count: 0');
    const buttons = () => el.querySelectorAll('button');
    (buttons()[0] as HTMLButtonElement).click();
    (buttons()[0] as HTMLButtonElement).click();
    await fixture.whenStable();
    expect(el.textContent).toContain('Cart Count: 2');
    (buttons()[2] as HTMLButtonElement).click();
    await fixture.whenStable();
    expect(el.querySelector('app-cart')).toBeNull();
    expect(el.querySelector('h1')?.textContent).toContain('Shopping Portal');
  });
});
