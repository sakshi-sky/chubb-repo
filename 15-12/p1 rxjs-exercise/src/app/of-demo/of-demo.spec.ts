import { TestBed } from '@angular/core/testing';
import { OfDemo } from './of-demo';

describe('OfDemo', () => {
  it('logs the expected output when Start Observable is clicked', async () => {
    const fixture = TestBed.createComponent(OfDemo);
    await fixture.whenStable();
    const spy = vi.spyOn(console, 'log').mockImplementation(() => {});
    (fixture.nativeElement.querySelector('button') as HTMLButtonElement).click();
    await fixture.whenStable();
    expect(spy.mock.calls.map(c => c.join(' '))).toEqual(['10','20','30','40','Completed']);
    expect(fixture.nativeElement.querySelector('h3').textContent).toContain('40');
    spy.mockRestore();
  });
});
