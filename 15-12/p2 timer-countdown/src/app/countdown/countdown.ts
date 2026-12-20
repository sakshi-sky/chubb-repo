import { Component, OnDestroy, signal } from '@angular/core';
import { interval, Subscription } from 'rxjs';
import { take } from 'rxjs/operators';

@Component({
  selector: 'app-countdown',
  imports: [],
  templateUrl: './countdown.html',
  styleUrl: './countdown.css'
})
export class Countdown implements OnDestroy {

  readonly startFrom = 10;

  // signals, so the screen updates when the timer ticks
  seconds = signal(this.startFrom);
  status = signal('Ready to start');

  private timer?: Subscription;

  get display() {
    const minutes = Math.floor(this.seconds() / 60);
    const secs = this.seconds() % 60;
    return String(minutes).padStart(2, '0') + ':' + String(secs).padStart(2, '0');
  }

  startTimer() {
    // ignore extra clicks while running, or when already at zero
    if ((this.timer && !this.timer.closed) || this.seconds() === 0) {
      return;
    }

    this.status.set('Timer running...');

    this.timer = interval(1000)
      .pipe(take(this.seconds()))
      .subscribe({
        next: () => this.seconds.update(value => value - 1),
        complete: () => this.status.set("Time's up!")
      });
  }

  stopTimer() {
    if (!this.timer || this.timer.closed) {
      return;
    }

    this.timer.unsubscribe();
    this.status.set('Timer stopped');
  }

  resetTimer() {
    this.timer?.unsubscribe();
    this.seconds.set(this.startFrom);
    this.status.set('Ready to start');
  }

  ngOnDestroy() {
    this.timer?.unsubscribe();
  }

}
