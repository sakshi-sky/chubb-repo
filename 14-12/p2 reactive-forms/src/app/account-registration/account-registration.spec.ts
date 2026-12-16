import { TestBed } from '@angular/core/testing';
import { AccountRegistration } from './account-registration';

describe('AccountRegistration', () => {
  function setup() {
    const fixture = TestBed.createComponent(AccountRegistration);
    return { fixture, comp: fixture.componentInstance, el: fixture.nativeElement as HTMLElement };
  }

  it('rejects a username with spaces', async () => {
    const { fixture, comp, el } = setup();
    comp.registrationForm.controls.username.setValue('rahul sharma');
    comp.registrationForm.controls.username.markAsDirty();
    await fixture.whenStable();
    expect(el.textContent).toContain('Username cannot contain spaces.');
    comp.registrationForm.controls.username.setValue('rahulsharma');
    expect(comp.registrationForm.controls.username.valid).toBe(true);
  });

  it('needs matching passwords', async () => {
    const { fixture, comp, el } = setup();
    comp.registrationForm.setValue({ username: 'rahul', mobileNumber: '9876543210', password: 'Angular123', confirmPassword: 'Angular456' });
    comp.registrationForm.controls.confirmPassword.markAsDirty();
    await fixture.whenStable();
    expect(el.textContent).toContain('Passwords do not match.');
    expect(comp.registrationForm.valid).toBe(false);
    comp.registrationForm.controls.confirmPassword.setValue('Angular123');
    expect(comp.registrationForm.valid).toBe(true);
  });

  it('validates the mobile number', () => {
    const { comp } = setup();
    const mobile = comp.registrationForm.controls.mobileNumber;
    expect(mobile.hasError('required')).toBe(true);
    for (const bad of ['98765', '98765432101', '98765abcde']) {
      mobile.setValue(bad);
      expect(mobile.hasError('notTenDigits')).toBe(true);
    }
    mobile.setValue('0987654321');
    expect(mobile.hasError('startsWithZero')).toBe(true);
    mobile.setValue('9876543210');
    expect(mobile.valid).toBe(true);
  });
});
