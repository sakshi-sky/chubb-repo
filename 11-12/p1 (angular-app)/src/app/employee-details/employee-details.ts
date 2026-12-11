import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  imports: [FormsModule],
  selector: 'app-employee-details',
  styleUrl: './employee-details.css',
  templateUrl: './employee-details.html',
})
export class EmployeeDetails {
  // One Way data binding -- Interpolation
  // Two way data binding -- ngModel
  employeeId = 101;
  employeeName = 'Rahul Sharma';
  designation = 'Software Architect';
  experience = 18;
  salary = 85000;
  department = 'IT';

  // After getting the data from the front end, we can use the below method to update the details
  updateEmployeeDetails() {
    //call an api logic to update the employee details in the database
    console.log('Employee details updated successfully!');
  }
}
