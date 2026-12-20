import { Component } from '@angular/core';
import {
  UpperCasePipe, LowerCasePipe, TitleCasePipe, CurrencyPipe,
  DatePipe, PercentPipe, DecimalPipe, SlicePipe, JsonPipe
} from '@angular/common';

@Component({
  selector: 'app-pipes-demo',
  imports: [
    UpperCasePipe, LowerCasePipe, TitleCasePipe, CurrencyPipe,
    DatePipe, PercentPipe, DecimalPipe, SlicePipe, JsonPipe
  ],
  templateUrl: './pipes-demo.html',
})
export class PipesDemo {
  name = 'tiya agarwal';
  salary = 50000;
  joiningDate = new Date(2027, 1, 1);
  performance = 0.85;
  rating = 4.5;

  employee = {
    name: this.name,
    salary: this.salary,
    joiningDate: this.joiningDate,
    performance: this.performance,
    rating: this.rating,
  };
}
