import { Component } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-employee',
  styleUrl: './employee.css',
  templateUrl: './employee.html',
})
export class Employee {
  // Salary buttons
  salary = 85000;

  increaseSalary() {
    this.salary = this.salary + 5000;
  }

  decreaseSalary() {
    this.salary = this.salary - 5000;
  }

  resetSalary() {
    this.salary = 85000;
  }

  // Checkbox
  isChecked = false;

  onCheckboxChange(event: Event) {
    this.isChecked = (event.target as HTMLInputElement).checked;
  }

  // Radio buttons
  selectedGender = '';

  onRadioChange(value: string) {
    this.selectedGender = value;
  }

  // Text box: change (fires when the box loses focus after editing) and blur
  changeValue = '';
  blurValue = '';
  blurCount = 0;

  onTextChange(event: Event) {
    this.changeValue = (event.target as HTMLInputElement).value;
  }

  onTextBlur(event: Event) {
    this.blurValue = (event.target as HTMLInputElement).value;
    this.blurCount++;
  }
}
