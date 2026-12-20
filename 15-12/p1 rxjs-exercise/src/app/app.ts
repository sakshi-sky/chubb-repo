import { Component } from '@angular/core';
import { RxjsDemo } from './rxjs-demo/rxjs-demo';
import { ObservableBasic } from './observable-basic/observable-basic';
import { ObservableSteps } from './observable-steps/observable-steps';
import { OfDemo } from './of-demo/of-demo';
import { FromDemo } from './from-demo/from-demo';
import { TimerOnce } from './timer-once/timer-once';
import { TimerRepeat } from './timer-repeat/timer-repeat';
import { PipeMap } from './pipe-map/pipe-map';
import { RetryDemo } from './retry-demo/retry-demo';
import { SubjectDemo } from './subject-demo/subject-demo';
import { NotificationDemo } from './notification-demo/notification-demo';
import { BehaviorSubjectDemo } from './behavior-subject-demo/behavior-subject-demo';
import { ShoppingCartDemo } from './shopping-cart-demo/shopping-cart-demo';
import { CricketScore } from './cricket-score/cricket-score';
import { EvenSquares } from './even-squares/even-squares';
import { MultiplesOfFive } from './multiples-of-five/multiples-of-five';
import { TenNumbers } from './ten-numbers/ten-numbers';
import { HighSalaries } from './high-salaries/high-salaries';
import { SquareNumbers } from './square-numbers/square-numbers';

@Component({
  selector: 'app-root',
  imports: [RxjsDemo, ObservableBasic, ObservableSteps, OfDemo, FromDemo, TimerOnce, TimerRepeat, PipeMap, RetryDemo, SubjectDemo, NotificationDemo, BehaviorSubjectDemo, ShoppingCartDemo, CricketScore, SquareNumbers, HighSalaries, TenNumbers, MultiplesOfFive, EvenSquares],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {

}
