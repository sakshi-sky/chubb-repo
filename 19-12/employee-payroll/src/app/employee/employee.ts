/*
import { Component, inject, signal } from '@angular/core';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-employee',
  imports: [],
  templateUrl: './employee.html',
  styleUrl: './employee.css'
})
export class Employee {

  route = inject(ActivatedRoute);

  department = signal('');

  constructor() {

    this.route.queryParamMap.subscribe(params => {

      this.department.set(params.get('department') ?? 'All');

    });

  }
}
  */


import { RouterLink, RouterOutlet } from '@angular/router';
import { Component, inject, signal } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
@Component({
  selector: 'app-employee',
  imports: [RouterLink, RouterOutlet],
  templateUrl: './employee.html',
  styleUrl: './employee.css'
})
export class Employee {

}