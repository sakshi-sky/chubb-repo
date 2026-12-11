import { Component, inject, signal } from '@angular/core';
import { CalcService } from '../calc-service';

@Component({
  imports: [],
  selector: 'app-calc-comp',
  styleUrl: './calc-comp.css',
  templateUrl: './calc-comp.html',
})
export class CalcComp {

  calcService = inject(CalcService); // dependency injection

  operation = signal('');
  result = signal<number | null>(null);

  add() {
    this.operation.set('Add (3 + 4)');
    this.result.set(this.calcService.add());
  }

  sub() {
    this.operation.set('Sub (10 - 4)');
    this.result.set(this.calcService.sub());
  }

  mul() {
    this.operation.set('Mul (3 * 4)');
    this.result.set(this.calcService.mul());
  }

  div() {
    this.operation.set('Div (12 / 4)');
    this.result.set(this.calcService.div());
  }

}
