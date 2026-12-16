import { TestBed } from '@angular/core/testing';
import { EmployeeForm } from './employee-form';

describe('EmployeeForm', () => {
  function setup() {
    const fixture = TestBed.createComponent(EmployeeForm);
    return { fixture, comp: fixture.componentInstance, el: fixture.nativeElement as HTMLElement };
  }

  it('starts invalid with the submit button disabled', async () => {
    const { fixture, comp, el } = setup();
    await fixture.whenStable();
    expect(comp.employeeForm.valid).toBe(false);
    expect((el.querySelector('button[type=submit]') as HTMLButtonElement).disabled).toBe(true);
  });

  it('shows the name error after touching a short name', async () => {
    const { fixture, comp, el } = setup();
    comp.employeeForm.controls.name.setValue('ab');
    comp.employeeForm.controls.name.markAsTouched();
    await fixture.whenStable();
    expect(el.textContent).toContain('Enter at least 3 characters.');
  });

  it('validates email and salary', () => {
    const { comp } = setup();
    comp.employeeForm.controls.email.setValue('nope');
    expect(comp.employeeForm.controls.email.valid).toBe(false);
    comp.employeeForm.controls.email.setValue('a@b.com');
    expect(comp.employeeForm.controls.email.valid).toBe(true);
    comp.employeeForm.controls.salary.setValue(9000);
    expect(comp.employeeForm.controls.salary.valid).toBe(false);
    comp.employeeForm.controls.salary.setValue(10000);
    expect(comp.employeeForm.controls.salary.valid).toBe(true);
  });

  it('registers a valid employee and resets', async () => {
    const { fixture, comp, el } = setup();
    comp.employeeForm.setValue({ name: 'Tiya', email: 'tiya@mail.com', department: 'IT', salary: 25000 });
    await fixture.whenStable();
    expect(comp.employeeForm.valid).toBe(true);
    (el.querySelector('form') as HTMLFormElement).dispatchEvent(new Event('submit'));
    await fixture.whenStable();
    expect(el.textContent).toContain('Employee registered successfully!');
    expect(el.querySelector('pre')!.textContent).toContain('"name": "Tiya"');

    (el.querySelector('button[type=button]') as HTMLButtonElement).click();
    await fixture.whenStable();
    expect(el.textContent).not.toContain('Employee registered successfully!');
    expect(comp.employeeForm.value.name).toBe('');
  });
});
