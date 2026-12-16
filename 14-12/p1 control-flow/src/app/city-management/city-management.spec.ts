import { TestBed } from '@angular/core/testing';
import { CityManagement } from './city-management';

describe('CityManagement', () => {
  it('deletes a city, clears all and shows the empty message', async () => {
    const fixture = TestBed.createComponent(CityManagement);
    await fixture.whenStable();
    const el = fixture.nativeElement as HTMLElement;
    expect(el.querySelectorAll('tbody tr').length).toBe(5);

    (el.querySelector('tbody button') as HTMLButtonElement).click();
    await fixture.whenStable();
    expect(el.querySelectorAll('tbody tr').length).toBe(4);
    expect(el.textContent).not.toContain('Hyderabad');

    (el.querySelectorAll('button')[1] as HTMLButtonElement).click();
    await fixture.whenStable();
    expect(el.textContent).toContain('No cities available');
  });

  it('hides and shows the list', async () => {
    const fixture = TestBed.createComponent(CityManagement);
    await fixture.whenStable();
    const el = fixture.nativeElement as HTMLElement;
    (el.querySelector('button') as HTMLButtonElement).click();
    await fixture.whenStable();
    expect(el.querySelector('table')).toBeNull();
    (el.querySelector('button') as HTMLButtonElement).click();
    await fixture.whenStable();
    expect(el.querySelector('table')).not.toBeNull();
  });
});
