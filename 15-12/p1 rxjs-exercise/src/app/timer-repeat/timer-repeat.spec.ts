import { TestBed } from '@angular/core/testing';
import { TimerRepeat } from './timer-repeat';

describe('TimerRepeat', () => {
  it('fires after 3 seconds, then every second, until stopped', async () => {
    const fixture = TestBed.createComponent(TimerRepeat);
    await fixture.whenStable();
    vi.useFakeTimers();
    const spy = vi.spyOn(console, 'log').mockImplementation(() => {});
    const [start, stop] = fixture.nativeElement.querySelectorAll('button');
    start.click();
    vi.advanceTimersByTime(5000);
    stop.click();
    vi.advanceTimersByTime(5000);
    expect(spy.mock.calls.map(c => c.join(' '))).toEqual([
      'Started', 'Timer fired: 0', 'Timer fired: 1', 'Timer fired: 2'
    ]);
    spy.mockRestore();
    vi.useRealTimers();
  });
});
