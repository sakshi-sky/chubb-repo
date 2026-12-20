import { Component, OnDestroy, signal } from '@angular/core';
import { of, Subscription } from 'rxjs';

@Component({
  selector: 'app-of-demo',
  imports: [],
  templateUrl: './of-demo.html',
  styleUrl: './of-demo.css'
})
export class OfDemo implements OnDestroy {

  counter = signal(0);

  subscription?: Subscription;

  startObservable() {

    this.stopObservable();

    let observable = of(10, 20, 30, 40); // next and complete will be called immediately after subscription

    this.subscription = observable.subscribe({

      next: value => {
        console.log(value);
        this.counter.set(value);
      },

      error: err => {
        console.log('Error:', err);
      },

      complete: () => {
        console.log('Completed');
      }

    });

  }

  stopObservable() {
    this.subscription?.unsubscribe();
  }

  ngOnDestroy() {
    this.stopObservable();
  }

}
