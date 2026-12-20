import { Component, OnDestroy, signal } from '@angular/core';
import { Subscription, interval } from 'rxjs';
import { filter, map, take } from 'rxjs/operators';

@Component({
  selector: 'app-even-squares',
  imports: [],
  templateUrl: './even-squares.html',
  styleUrl: './even-squares.css'
})
export class EvenSquares implements OnDestroy {


  results = signal<string[]>([]);

  status = signal('Ready');

  subscription?: Subscription;

  startObservable() {

    this.stopObservable();

    this.results.set([]);

    this.status.set('Running...');

    this.subscription = interval(1000).pipe(
      map(n => n + 1),
      filter(n => n % 2 === 0),
      map(n => n * n),
      take(5)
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
