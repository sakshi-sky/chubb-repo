import { TestBed } from '@angular/core/testing';
import { SubjectDemo } from './subject-demo';

describe('SubjectDemo', () => {
  it('subscriber 2 only gets values sent after it subscribed', async () => {
    const fixture = TestBed.createComponent(SubjectDemo);
    await fixture.whenStable();
    const spy = vi.spyOn(console, 'log').mockImplementation(() => {});
    (fixture.nativeElement.querySelector('button') as HTMLButtonElement).click();
    expect(spy.mock.calls.map(c => c.join(' '))).toEqual([
      'Subscriber 1: 10',
      'Subscriber 1: 20',
      'Subscriber 1: 30',
      'Subscriber 2: 30',
      'Subscriber 1: 40',
      'Subscriber 2: 40'
    ]);
    spy.mockRestore();
  });
});
