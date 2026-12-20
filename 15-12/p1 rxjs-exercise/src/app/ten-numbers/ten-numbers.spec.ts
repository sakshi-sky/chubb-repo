import { TestBed } from '@angular/core/testing';
import { TenNumbers } from './ten-numbers';

describe('TenNumbers', () => {
  it('produces the expected values and completes', async () => {
    const fixture = TestBed.createComponent(TenNumbers);
    await fixture.whenStable();
    vi.useFakeTimers();
    vi.spyOn(console, 'log').mockImplementation(() => {});
    (fixture.nativeElement.querySelector('button') as HTMLButtonElement).click();
    vi.advanceTimersByTime(11000);
    await fixture.whenStable();
    expect(fixture.componentInstance.results()).toEqual(['0','1','2','3','4','5','6','7','8','9']);
    expect(fixture.componentInstance.status()).toBe('Completed');
    vi.useRealTimers();
  });
});
