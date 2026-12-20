import { Component } from '@angular/core';
import { Subscription, timer } from 'rxjs';

@Component({
  selector: 'app-timer-once',
  imports: [],
  templateUrl: './timer-once.html',
  styleUrl: './timer-once.css'
})
export class TimerOnce {

  subscription?: Subscription;

  startObservable() {

    console.log('Started');

    timer(5000).subscribe({

      next: value => console.log('Timer fired:', value),

      complete: () => console.log('Completed')

    });

  }

  stopObservable() {

    this.subscription?.unsubscribe();

  }

}
