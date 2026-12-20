import { Component, OnDestroy, signal } from '@angular/core';
import { BehaviorSubject, Subscription } from 'rxjs';

@Component({
  selector: 'app-cricket-score',
  imports: [],
  templateUrl: './cricket-score.html',
  styleUrl: './cricket-score.css'
})
export class CricketScore implements OnDestroy {

  // BehaviorSubject with an initial score of 0
  score = new BehaviorSubject<number>(0);

  totalRuns = signal(0);

  subscriber1 = signal<number | null>(null);
  subscriber2 = signal<number | null>(null);

  subscription1?: Subscription;
  subscription2?: Subscription;

  addRuns(runs: number) {
    this.score.next(this.score.value + runs);
    this.totalRuns.set(this.score.value);
  }

  resetScore() {
    this.score.next(0);
    this.totalRuns.set(0);
  }

  subscribe1() {
    this.subscription1?.unsubscribe();
    this.subscription1 = this.score.subscribe(value => {
      this.subscriber1.set(value);
      console.log('Subscriber 1:', value);
    });
  }

  subscribe2() {
    // the second subscriber gets the current score immediately
    this.subscription2?.unsubscribe();
    this.subscription2 = this.score.subscribe(value => {
      this.subscriber2.set(value);
      console.log('Subscriber 2:', value);
    });
  }

  ngOnDestroy() {
    this.subscription1?.unsubscribe();
    this.subscription2?.unsubscribe();
  }

}
