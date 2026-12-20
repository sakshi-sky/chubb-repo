import { TestBed } from '@angular/core/testing';
import { PipeMap } from './pipe-map';

describe('PipeMap', () => {
  it('logs the expected output when Start Observable is clicked', async () => {
    const fixture = TestBed.createComponent(PipeMap);
    await fixture.whenStable();
    const spy = vi.spyOn(console, 'log').mockImplementation(() => {});
    (fixture.nativeElement.querySelector('button') as HTMLButtonElement).click();
    await fixture.whenStable();
    expect(spy.mock.calls.map(c => c.join(' '))).toEqual(['118','236','354','472']);
    spy.mockRestore();
  });
});
