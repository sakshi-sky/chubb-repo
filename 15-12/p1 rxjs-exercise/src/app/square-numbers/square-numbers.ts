import { Component, OnDestroy, signal } from '@angular/core';
import { Subscription, of } from 'rxjs';
import { map } from 'rxjs/operators';

@Component({
  selector: 'app-square-numbers',
  imports: [],
  templateUrl: './square-numbers.html',
  styleUrl: './square-numbers.css'
})
export class SquareNumbers implements OnDestroy {

  numbers = [1, 2, 3, 4, 5];

  results = signal<string[]>([]);

  status = signal('Ready');

  subscription?: Subscription;

  startObservable() {

    this.stopObservable();

    this.results.set([]);

    this.status.set('Running...');

    this.subscription = of(1, 2, 3, 4, 5).pipe(
      map(n => n * n)
    ).subscribe({

      next: value => {
        console.log(value);
        this.results.update(list => [...list, String(value)]);
      },

      complete: () => {
        console.log('Completed');
        this.status.set('Completed');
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
