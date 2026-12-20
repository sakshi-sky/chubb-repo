import { TestBed } from '@angular/core/testing';
import { SquareNumbers } from './square-numbers';

describe('SquareNumbers', () => {
  it('produces the expected values and completes', async () => {
    const fixture = TestBed.createComponent(SquareNumbers);
    await fixture.whenStable();
    vi.spyOn(console, 'log').mockImplementation(() => {});
    (fixture.nativeElement.querySelector('button') as HTMLButtonElement).click();
    await fixture.whenStable();
    expect(fixture.componentInstance.results()).toEqual(['1','4','9','16','25']);
    expect(fixture.componentInstance.status()).toBe('Completed');
  });
});
