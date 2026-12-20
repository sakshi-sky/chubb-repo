import { TestBed } from '@angular/core/testing';
import { ObservableSteps } from './observable-steps';

describe('ObservableSteps', () => {
  it('logs the expected output when Start Observable is clicked', async () => {
    const fixture = TestBed.createComponent(ObservableSteps);
    await fixture.whenStable();
    const spy = vi.spyOn(console, 'log').mockImplementation(() => {});
    (fixture.nativeElement.querySelector('button') as HTMLButtonElement).click();
    await fixture.whenStable();
    expect(spy.mock.calls.map(c => c.join(' '))).toEqual(['Step 1: Creating Observable','Step 2: Subscribing','Step 3: Observable started','Received: 10','Received: 20','Received: 30','Received: 40','Step 4: Finished']);
    spy.mockRestore();
  });
});
