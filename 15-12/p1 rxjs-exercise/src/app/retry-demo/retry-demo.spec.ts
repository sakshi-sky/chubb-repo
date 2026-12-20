import { TestBed } from '@angular/core/testing';
import { RetryDemo } from './retry-demo';

describe('RetryDemo', () => {
  async function run(buttonIndex: number, ms: number) {
    const fixture = TestBed.createComponent(RetryDemo);
    await fixture.whenStable();
    vi.useFakeTimers();
    const spy = vi.spyOn(console, 'log').mockImplementation(() => {});
    (fixture.nativeElement.querySelectorAll('button')[buttonIndex] as HTMLButtonElement).click();
    vi.advanceTimersByTime(ms);
    const logs = spy.mock.calls.map(c => c.join(' '));
    spy.mockRestore();
    vi.useRealTimers();
    return logs;
  }

  it('retries after each failure, one second apart, until it works', async () => {
    expect(await run(0, 3000)).toEqual([
      'Attempt 1', 'Attempt 2', 'Attempt 3', 'Data received', 'Completed'
    ]);
  });

  it('gives up after 3 retries', async () => {
    expect(await run(1, 3000)).toEqual([
      'Attempt 1', 'Attempt 2', 'Attempt 3', 'Attempt 4', 'Failed: Server error'
    ]);
  });
});
