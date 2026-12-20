import { TestBed } from '@angular/core/testing';
import { HighSalaries } from './high-salaries';

describe('HighSalaries', () => {
  it('produces the expected values and completes', async () => {
    const fixture = TestBed.createComponent(HighSalaries);
    await fixture.whenStable();
    vi.spyOn(console, 'log').mockImplementation(() => {});
    (fixture.nativeElement.querySelector('button') as HTMLButtonElement).click();
    await fixture.whenStable();
    expect(fixture.componentInstance.results()).toEqual(['Priya - ₹62,000','Sneha - ₹75,000','Meera - ₹55,000','Kiran - ₹90,000']);
    expect(fixture.componentInstance.status()).toBe('Completed');
  });
});
