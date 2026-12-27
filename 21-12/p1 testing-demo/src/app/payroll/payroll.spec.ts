import { TestBed } from '@angular/core/testing';
import { Payroll } from './payroll';
import { Salary } from '../salary';
import { describe, it, expect, vi } from 'vitest';

describe('Payroll Component', () => {

  it('should calculate annual salary using mock service', () => {

    const mockSalaryService = {

      calculateAnnualSalary: vi.fn().mockReturnValue(999999)

    };

    TestBed.configureTestingModule({

      imports: [Payroll],

      providers: [
        {
          provide: Salary,
          useValue: mockSalaryService
        }
      ]

    });

    const fixture = TestBed.createComponent(Payroll);

    const component = fixture.componentInstance;

    component.calculate();

    expect(component.annualSalary()).toBe(999999);

    expect(
      mockSalaryService.calculateAnnualSalary
    ).toHaveBeenCalledWith(50000);

  });

});
