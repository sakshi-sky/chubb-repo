import { Component, inject } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';

@Component({
  selector: 'app-employee-details',
  imports: [],
  templateUrl: './employee-details.html',
  styleUrl: './employee-details.css'
})
export class EmployeeDetails {

  activatedRoute = inject(ActivatedRoute);

  router = inject(Router); // Dep Injection

  employeeId = this.activatedRoute.snapshot.paramMap.get('id');

  goBack() {
    this.router.navigate(['/employees']);
  }

}
