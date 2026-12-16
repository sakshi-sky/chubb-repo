import { Component } from '@angular/core';
import { PurchaseOrder } from './purchase-order/purchase-order';
import { WorkExperience } from './work-experience/work-experience';
import { AccountRegistration } from './account-registration/account-registration';
import { EmployeeForm } from './employee-form/employee-form';
import { EmployeeSkills } from './employee-skills/employee-skills';
import { ReactiveEmployeenew } from './reactive-employeenew/reactive-employeenew';

@Component({
  selector: 'app-root',
  imports: [PurchaseOrder, WorkExperience, AccountRegistration, EmployeeForm, EmployeeSkills, ReactiveEmployeenew],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {

}
