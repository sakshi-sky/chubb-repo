import { Component, inject } from '@angular/core';
import { Employee } from './employee';
import { CalcComp } from './calc-comp/calc-comp';

@Component({
  selector: 'app-root',
  imports: [CalcComp],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {

  employeeService = inject(Employee); //new Employee(); // dependency injection

  employees = this.employeeService.getEmployees(); //Null Ref Exception

}
