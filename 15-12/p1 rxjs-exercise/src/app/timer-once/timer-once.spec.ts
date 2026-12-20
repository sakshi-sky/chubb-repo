import { TestBed } from '@angular/core/testing';
import { TimerOnce } from './timer-once';

describe('TimerOnce', () => {
  it('logs the expected output when Start Observable is clicked', async () => {
    const fixture = TestBed.createComponent(TimerOnce);
    await fixture.whenStable();
    vi.useFakeTimers();
    const spy = vi.spyOn(console, 'log').mockImplementation(() => {});
    (fixture.nativeElement.querySelector('button') as HTMLButtonElement).click();
    vi.advanceTimersByTime(5000);
    await fixture.whenStable();
    expect(spy.mock.calls.map(c => c.join(' '))).toEqual(['Started','Timer fired: 0','Completed']);
    spy.mockRestore();
    vi.useRealTimers();
  });
});
