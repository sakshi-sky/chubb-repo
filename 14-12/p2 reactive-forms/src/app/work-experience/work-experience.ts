import { Component } from '@angular/core';
import { FormArray, FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';

@Component({
  selector: 'app-work-experience',
  imports: [ReactiveFormsModule],
  templateUrl: './work-experience.html',
  styleUrl: './work-experience.css'
})
export class WorkExperience {

  experienceForm = new FormGroup({
    employeeName: new FormControl('Vikram Rao', Validators.required),
    email: new FormControl('vikram@example.com', [Validators.required, Validators.email]),
    experiences: new FormArray([
      this.createExperience('Infosys', 'Software Engineer', 3, 45000),
      this.createExperience('Microsoft', 'Senior Developer', 4, 85000)
    ])
  });

  submitted = false;

  createExperience(company = '', designation = '', years: number | null = null, salary: number | null = null) {
    return new FormGroup({
      company: new FormControl(company, Validators.required),
      designation: new FormControl(designation, Validators.required),
      years: new FormControl(years, [Validators.required, Validators.min(0)]),
      salary: new FormControl(salary, [Validators.required, Validators.min(0)])
    });
  }

  get experiences() {
    return this.experienceForm.controls.experiences;
  }

  get totalExperience() {
    return this.experiences.controls.reduce((total, item) => total + (item.controls.years.value ?? 0), 0);
  }

  addExperience() {
    this.experiences.push(this.createExperience());
    this.submitted = false;
  }

  removeExperience(index: number) {
    this.experiences.removeAt(index);
    this.submitted = false;
  }

  submitForm() {
    if (this.experienceForm.invalid) {
      this.experienceForm.markAllAsTouched();
      this.submitted = false;
      return;
    }
    this.submitted = true;
    console.log(this.experienceForm.value);
  }
}
