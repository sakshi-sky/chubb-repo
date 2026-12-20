import { TestBed } from '@angular/core/testing';
import { RxjsDemo } from './rxjs-demo';

describe('RxjsDemo', () => {
  it('logs the expected output when Start Observable is clicked', async () => {
    const fixture = TestBed.createComponent(RxjsDemo);
    await fixture.whenStable();
    vi.useFakeTimers();
    const spy = vi.spyOn(console, 'log').mockImplementation(() => {});
    (fixture.nativeElement.querySelector('button') as HTMLButtonElement).click();
    vi.advanceTimersByTime(5000);
    await fixture.whenStable();
    expect(spy.mock.calls.map(c => c.join(' '))).toEqual(['0','1','2','3','4','Completed']);
    spy.mockRestore();
    vi.useRealTimers();
  });
});
