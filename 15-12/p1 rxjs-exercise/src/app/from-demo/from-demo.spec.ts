import { TestBed } from '@angular/core/testing';
import { FromDemo } from './from-demo';

describe('FromDemo', () => {
  it('logs the expected output when Start Observable is clicked', async () => {
    const fixture = TestBed.createComponent(FromDemo);
    await fixture.whenStable();
    const spy = vi.spyOn(console, 'log').mockImplementation(() => {});
    (fixture.nativeElement.querySelector('button') as HTMLButtonElement).click();
    await fixture.whenStable();
    expect(spy.mock.calls.map(c => c.join(' '))).toEqual(['Rahul','Priya','David','Sneha','Completed']);
    spy.mockRestore();
  });
});
