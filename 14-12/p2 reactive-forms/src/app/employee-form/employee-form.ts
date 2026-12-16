import { Component } from '@angular/core';
import { JsonPipe } from '@angular/common';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';

@Component({
  selector: 'app-employee-form',
  imports: [ReactiveFormsModule, JsonPipe],
  templateUrl: './employee-form.html',
  styleUrl: './employee-form.css',
})
export class EmployeeForm {

  employeeForm = new FormGroup({
    name: new FormControl('', [Validators.required, Validators.minLength(3)]),
    email: new FormControl('', [Validators.required, Validators.email]),
    department: new FormControl('', Validators.required),
    salary: new FormControl<number | null>(null, [Validators.required, Validators.min(10000)])
  });

  submitted = false;

  registerEmployee() {
    if (this.employeeForm.invalid) {
      this.employeeForm.markAllAsTouched();
      return;
    }

    this.submitted = true;
    console.log(this.employeeForm.value);
  }

  resetForm() {
    this.employeeForm.reset({ name: '', email: '', department: '', salary: null });
    this.submitted = false;
  }
}
