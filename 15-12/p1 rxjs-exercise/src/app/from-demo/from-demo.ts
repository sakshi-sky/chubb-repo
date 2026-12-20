import { Component, OnDestroy, signal } from '@angular/core';
import { from, Subscription } from 'rxjs';

@Component({
  selector: 'app-from-demo',
  imports: [],
  templateUrl: './from-demo.html',
  styleUrl: './from-demo.css'
})
export class FromDemo implements OnDestroy {

  counter = signal(0);

  subscription?: Subscription;

  startObservable() {

    let employees = ['Rahul', 'Priya', 'David', 'Sneha'];

    let observable = from(employees);

    observable.subscribe({

      next: value => console.log(value),

      complete: () => console.log('Completed')

    });

  }

  stopObservable() {
    this.subscription?.unsubscribe();
  }

  ngOnDestroy() {
    this.stopObservable();
  }

}
