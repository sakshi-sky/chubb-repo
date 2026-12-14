import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-employee-form',
  imports: [FormsModule],
  templateUrl: './employee-form.html',
  styleUrl: './employee-form.css'
})
export class EmployeeForm {

  employee = {
    name: '',
    email: '',
    department: '',
    salary: null as number | null
  };

  submitted = false;

  registerEmployee() {
    this.submitted = true;
    console.log(this.employee);
  }

}
