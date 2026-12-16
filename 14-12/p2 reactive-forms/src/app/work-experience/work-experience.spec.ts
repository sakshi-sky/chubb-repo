import { TestBed } from '@angular/core/testing';
import { WorkExperience } from './work-experience';

describe('WorkExperience', () => {
  function setup() {
    const fixture = TestBed.createComponent(WorkExperience);
    return { fixture, comp: fixture.componentInstance, el: fixture.nativeElement as HTMLElement };
  }

  it('shows the totals from the screenshot', async () => {
    const { fixture, comp, el } = setup();
    await fixture.whenStable();
    expect(comp.experiences.length).toBe(2);
    expect(el.textContent).toContain('7 Years');
  });

  it('adds and removes experiences', () => {
    const { comp } = setup();
    comp.addExperience();
    expect(comp.experiences.length).toBe(3);
    expect(comp.experienceForm.valid).toBe(false);
    comp.removeExperience(0);
    expect(comp.totalExperience).toBe(4);
  });

  it('submits only when valid', () => {
    const { comp } = setup();
    vi.spyOn(console, 'log').mockImplementation(() => {});
    comp.submitForm();
    expect(comp.submitted).toBe(true);
    comp.addExperience();
    comp.submitForm();
    expect(comp.submitted).toBe(false);
  });
});
