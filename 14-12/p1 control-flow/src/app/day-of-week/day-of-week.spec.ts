import { TestBed } from '@angular/core/testing';
import { DayOfWeek } from './day-of-week';

describe('DayOfWeek', () => {
  it('starts on Monday and changes with the buttons', async () => {
    const fixture = TestBed.createComponent(DayOfWeek);
    await fixture.whenStable();
    const el = fixture.nativeElement as HTMLElement;
    expect(el.querySelector('h3')!.textContent).toContain('Monday');

    const buttons = el.querySelectorAll('button');
    expect(buttons.length).toBe(7);
    (buttons[6] as HTMLButtonElement).click();
    await fixture.whenStable();
    expect(el.querySelector('h3')!.textContent).toContain('Sunday');
  });

  it('shows Invalid Day for an unknown value', async () => {
    const fixture = TestBed.createComponent(DayOfWeek);
    fixture.componentInstance.setDay(9);
    await fixture.whenStable();
    expect(fixture.nativeElement.querySelector('h3').textContent).toContain('Invalid Day');
  });
});
