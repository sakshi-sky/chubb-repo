import { Component, inject, signal } from '@angular/core';
import { Salary } from '../salary';

@Component({
  selector: 'app-payroll',
  imports: [],
  templateUrl: './payroll.html',
  styleUrl: './payroll.css'
})
export class Payroll {

  salaryService = inject(Salary);

  annualSalary = signal(0);

  calculate() {

    this.annualSalary.set(
      this.salaryService.calculateAnnualSalary(50000)
    );

  }

}
