import { Component, inject, signal } from '@angular/core';
import { CurrencyPipe } from '@angular/common';
import { EmployeeService, Employee } from '../employee-service';

@Component({
  imports: [CurrencyPipe],
  selector: 'app-employees',
  styleUrl: './employees.css',
  templateUrl: './employees.html',
})
export class Employees {

  private employeeService = inject(EmployeeService);

  employees = signal<Employee[]>([]);
  loading = signal(true);
  errorMessage = signal('');

  // the Employee component calls the Employee API as soon as it opens
  constructor() {
    this.loadEmployees();
  }

  loadEmployees() {
    this.loading.set(true);
    this.errorMessage.set('');

    this.employeeService.getEmployees().subscribe({
      next: data => {
        this.employees.set(data);
        this.loading.set(false);
      },
      error: err => {
        console.log('API Error:', err);
        this.errorMessage.set('Could not load employees. Check that the Employee API is running.');
        this.loading.set(false);
      }
    });
  }

}
