import { TestBed } from '@angular/core/testing';
import { BehaviorSubjectDemo } from './behavior-subject-demo';

describe('BehaviorSubjectDemo', () => {
  it('gives a new subscriber the latest value straight away', async () => {
    const fixture = TestBed.createComponent(BehaviorSubjectDemo);
    await fixture.whenStable();
    const spy = vi.spyOn(console, 'log').mockImplementation(() => {});
    (fixture.nativeElement.querySelector('button') as HTMLButtonElement).click();
    expect(spy.mock.calls.map(c => c.join(' '))).toEqual([
      'Subscriber 1: 0',
      'Subscriber 1: 10',
      'Subscriber 1: 20',
      'Subscriber 2: 20',
      'Subscriber 1: 30',
      'Subscriber 2: 30',
      'Subscriber 1: 40',
      'Subscriber 2: 40'
    ]);
    spy.mockRestore();
  });
});
