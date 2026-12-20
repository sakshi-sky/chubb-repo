import { TestBed } from '@angular/core/testing';
import { Countdown } from './countdown';

describe('Countdown', () => {
  beforeEach(() => vi.useFakeTimers());
  afterEach(() => vi.useRealTimers());

  function setup() {
    return TestBed.createComponent(Countdown).componentInstance;
  }

  it('starts at 00:10 and counts down to zero', () => {
    const timer = setup();
    expect(timer.display).toBe('00:10');
    timer.startTimer();
    timer.startTimer();
    vi.advanceTimersByTime(3000);
    expect(timer.display).toBe('00:07');
    vi.advanceTimersByTime(7000);
    expect(timer.display).toBe('00:00');
    expect(timer.status()).toBe("Time's up!");
  });

  it('stops, resumes and resets', () => {
    const timer = setup();
    timer.startTimer();
    vi.advanceTimersByTime(4000);
    timer.stopTimer();
    vi.advanceTimersByTime(5000);
    expect(timer.display).toBe('00:06');
    timer.startTimer();
    vi.advanceTimersByTime(1000);
    expect(timer.display).toBe('00:05');
    timer.resetTimer();
    vi.advanceTimersByTime(2000);
    expect(timer.display).toBe('00:10');
    expect(timer.status()).toBe('Ready to start');
  });
});
