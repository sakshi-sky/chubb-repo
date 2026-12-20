import { TestBed } from '@angular/core/testing';
import { MultiplesOfFive } from './multiples-of-five';

describe('MultiplesOfFive', () => {
  it('produces the expected values and completes', async () => {
    const fixture = TestBed.createComponent(MultiplesOfFive);
    await fixture.whenStable();
    vi.useFakeTimers();
    vi.spyOn(console, 'log').mockImplementation(() => {});
    (fixture.nativeElement.querySelector('button') as HTMLButtonElement).click();
    vi.advanceTimersByTime(11000);
    await fixture.whenStable();
    expect(fixture.componentInstance.results()).toEqual(['5','10','15','20','25','30','35','40','45','50']);
    expect(fixture.componentInstance.status()).toBe('Completed');
    vi.useRealTimers();
  });
});
