import { Component } from '@angular/core';

@Component({
  selector: 'app-day-of-week',
  imports: [],
  templateUrl: './day-of-week.html',
  styleUrl: './day-of-week.css',
})
export class DayOfWeek {
  day = 1;
  numbers = [1, 2, 3, 4, 5, 6, 7];

  setDay(value: number) {
    this.day = value;
  }
}
