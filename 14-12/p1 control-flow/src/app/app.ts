import { Component, signal } from '@angular/core';
import { StudentGrades } from './student-grades/student-grades';
import { ProductStock } from './product-stock/product-stock';
import { DayOfWeek } from './day-of-week/day-of-week';
import { CityManagement } from './city-management/city-management';

@Component({
  imports: [StudentGrades, ProductStock, DayOfWeek, CityManagement],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  protected readonly title = signal('control-flow-demo');
}
