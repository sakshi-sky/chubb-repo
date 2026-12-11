import { Component, input, output } from '@angular/core';

@Component({
  selector: 'app-employee-comm',
  imports: [],
  templateUrl: './employee-comm.html',
  styleUrl: './employee-comm.css'
})
export class EmployeeComm {

  // Data coming IN from the parent (App) -- @Input style
  employeeName = input<string>('');
  salary = input<number>(0);
  department = input<string>('');

  // Event going OUT to the parent (App) -- @Output style
  salaryChanged = output<number>();

  increaseSalary() {
    let newSalary = this.salary() + 5000;

    this.salaryChanged.emit(newSalary);
  }

  decreaseSalary() {
    let newSalary = this.salary() - 5000;

    this.salaryChanged.emit(newSalary);
  }

  resetSalary() {
    this.salaryChanged.emit(85000);
  }
}
