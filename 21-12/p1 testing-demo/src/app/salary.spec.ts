import { TestBed } from '@angular/core/testing';
import { Salary } from './salary';
import { describe, it, expect, beforeEach } from 'vitest';

describe('Salary Service', () => {

  let service: Salary;

  beforeEach(() => { // Arrange
    service = TestBed.inject(Salary);
  });

  it('should calculate annual salary', () => {

    let result = service.calculateAnnualSalary(50000); // Act

    expect(result).toBe(600000); // Assert

  });

  it('should calculate 10 percent bonus', () => {

    let result = service.calculateBonus(50000);

    expect(result).toBe(5000);

  });

  it('should return zero for zero salary', () => {

    expect(service.calculateAnnualSalary(0)).toBe(0);

  });

});
