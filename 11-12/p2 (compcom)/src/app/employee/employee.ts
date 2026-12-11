import { Component, input, output } from '@angular/core';

@Component({
  selector: 'app-employee',
  imports: [],
  templateUrl: './employee.html',
  styleUrl: './employee.css'
})
export class Employee {

  employeeName = input<string>('');
  salary = input<number>(0);
  department = input<string>('');

  salaryChanged = output<number>();

  increaseSalary() {
    let newSalary = this.salary() + 5000;

    this.salaryChanged.emit(newSalary);
  }

  decreaseSalary() {
    let newSalary = this.salary() - 5000;

    this.salaryChanged.emit(newSalary);
  }
}
