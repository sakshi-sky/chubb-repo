import { TestBed } from '@angular/core/testing';
import { EvenSquares } from './even-squares';

describe('EvenSquares', () => {
  it('produces the expected values and completes', async () => {
    const fixture = TestBed.createComponent(EvenSquares);
    await fixture.whenStable();
    vi.useFakeTimers();
    vi.spyOn(console, 'log').mockImplementation(() => {});
    (fixture.nativeElement.querySelector('button') as HTMLButtonElement).click();
    vi.advanceTimersByTime(11000);
    await fixture.whenStable();
    expect(fixture.componentInstance.results()).toEqual(['4','16','36','64','100']);
    expect(fixture.componentInstance.status()).toBe('Completed');
    vi.useRealTimers();
  });
});
