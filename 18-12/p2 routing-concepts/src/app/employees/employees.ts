import { Component, inject, signal } from '@angular/core';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-employees',
  imports: [],
  templateUrl: './employees.html',
  styleUrl: './employees.css',
})
export class Employees {
  route = inject(ActivatedRoute);

  department = signal('');

  constructor() {
    // runs again every time the ?department= value changes (the component is reused)
    this.route.queryParamMap.subscribe(params => {
      this.department.set(params.get('department') ?? 'All');
    });
  }
}
