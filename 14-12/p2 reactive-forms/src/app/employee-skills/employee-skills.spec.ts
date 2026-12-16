import { TestBed } from '@angular/core/testing';
import { EmployeeSkills } from './employee-skills';

describe('EmployeeSkills', () => {
  function setup() {
    const fixture = TestBed.createComponent(EmployeeSkills);
    return { fixture, comp: fixture.componentInstance, el: fixture.nativeElement as HTMLElement };
  }

  it('starts with one empty skill and an invalid form', async () => {
    const { fixture, comp, el } = setup();
    await fixture.whenStable();
    expect(comp.skills.length).toBe(1);
    expect(comp.employeeForm.valid).toBe(false);
    expect(el.querySelectorAll('input[type=text]').length).toBe(2);
  });

  it('adds and removes skills', async () => {
    const { fixture, comp, el } = setup();
    comp.addSkill();
    comp.addSkill();
    await fixture.whenStable();
    expect(comp.skills.length).toBe(3);
    expect(el.querySelectorAll('input[type=text]').length).toBe(4);

    comp.removeSkill(0);
    await fixture.whenStable();
    expect(comp.skills.length).toBe(2);
  });

  it('is valid only when the name and every skill are filled', () => {
    const { comp } = setup();
    comp.addSkill();
    comp.employeeForm.controls.name.setValue('Tiya');
    comp.skills.at(0).setValue('Angular');
    expect(comp.employeeForm.valid).toBe(false);
    comp.skills.at(1).setValue('TypeScript');
    expect(comp.employeeForm.valid).toBe(true);
    expect(comp.employeeForm.value.skills).toEqual(['Angular', 'TypeScript']);
  });

  it('logs the form value on submit when valid', () => {
    const { comp } = setup();
    const spy = vi.spyOn(console, 'log').mockImplementation(() => {});
    comp.submitForm();
    expect(spy).not.toHaveBeenCalled();
    comp.employeeForm.controls.name.setValue('Tiya');
    comp.skills.at(0).setValue('Angular');
    comp.submitForm();
    expect(spy).toHaveBeenCalledWith({ name: 'Tiya', skills: ['Angular'] });
    spy.mockRestore();
  });
});
