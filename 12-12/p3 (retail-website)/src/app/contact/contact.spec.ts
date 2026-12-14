import { TestBed } from '@angular/core/testing';
import { Contact } from './contact';

describe('Contact', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({ imports: [Contact] }).compileComponents();
  });

  it('should create', async () => {
    const fixture = TestBed.createComponent(Contact);
    await fixture.whenStable();
    expect(fixture.componentInstance).toBeTruthy();
  });

  it('should not send an empty form and should show the errors', async () => {
    const fixture = TestBed.createComponent(Contact);
    await fixture.whenStable();
    const el = fixture.nativeElement as HTMLElement;
    (el.querySelector('form') as HTMLFormElement).dispatchEvent(new Event('submit'));
    await fixture.whenStable();
    expect(fixture.componentInstance.sent()).toBe(false);
    expect(el.textContent).toContain('Enter a valid email address.');
  });
});
