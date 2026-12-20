
import { Component, OnDestroy } from '@angular/core';
import { AsyncPipe } from '@angular/common';
import { Subscription } from 'rxjs';
import { ScoreService } from './score';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [AsyncPipe],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App implements OnDestroy {

  sub1: Subscription | null = null;
  sub2: Subscription | null = null;

  subscriber1Score: number | null = null;
  subscriber2Score: number | null = null;

  constructor(public scoreService: ScoreService) {}

  // Subscriber 1
  subscribe1() {

    if (this.sub1) return;

    this.sub1 = this.scoreService.score$.subscribe(score => {
      this.subscriber1Score = score;
    });

  }

  // Subscriber 2
  subscribe2() {

    if (this.sub2) return;

    this.sub2 = this.scoreService.score$.subscribe(score => {
      this.subscriber2Score = score;
    });

  }

  // Increase score
  addRuns(runs: number) {
    this.scoreService.increaseScore(runs);
  }

  // Reset score
  resetScore() {
    this.scoreService.resetScore();
  }

  // Unsubscribe
  unsubscribe1() {
    this.sub1?.unsubscribe();
    this.sub1 = null;
    this.subscriber1Score = null;
  }

  unsubscribe2() {
    this.sub2?.unsubscribe();
    this.sub2 = null;
    this.subscriber2Score = null;
  }

  ngOnDestroy() {
    this.sub1?.unsubscribe();
    this.sub2?.unsubscribe();
  }

}
