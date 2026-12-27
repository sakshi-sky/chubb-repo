import { Component, inject } from '@angular/core';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-reports',
  imports: [],
  templateUrl: './reports.html',
  styleUrl: './reports.css',
})
export class Reports {
  route = inject(ActivatedRoute);

  // the data was already fetched by reportsResolver before this component was created
  report = this.route.snapshot.data['reportData'];

  constructor() {
    console.log('Reports component created');
    console.log(this.report);
  }
}
