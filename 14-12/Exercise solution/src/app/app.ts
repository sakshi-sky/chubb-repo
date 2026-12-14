import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Grades } from './grades/grades';
import { Products } from './products/products';
import { Weekday } from './weekday/weekday';
import { Cities } from './cities/cities';

@Component({
  imports: [RouterOutlet, Grades, Products, Weekday, Cities],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {}
