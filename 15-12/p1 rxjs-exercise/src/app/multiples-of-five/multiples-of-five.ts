import { Component, OnDestroy, signal } from '@angular/core';
import { Subscription, interval } from 'rxjs';
import { map, take } from 'rxjs/operators';

@Component({
  selector: 'app-multiples-of-five',
  imports: [],
  templateUrl: './multiples-of-five.html',
  styleUrl: './multiples-of-five.css'
})
export class MultiplesOfFive implements OnDestroy {


  results = signal<string[]>([]);

  status = signal('Ready');

  subscription?: Subscription;

  startObservable() {

    this.stopObservable();

    this.results.set([]);

    this.status.set('Running...');

    this.subscription = interval(1000).pipe(
      take(10),
      map(n => (n + 1) * 5)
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
