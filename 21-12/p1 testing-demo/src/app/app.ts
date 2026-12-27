import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Counter } from './counter/counter';
import { Temperature } from './temperature/temperature';
import { Payroll } from './payroll/payroll';
import { Product } from './product/product';

@Component({
  imports: [RouterOutlet, Counter, Temperature, Payroll, Product],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {}
