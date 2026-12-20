import { Component, OnDestroy, signal } from '@angular/core';
import { Subscription, from } from 'rxjs';
import { filter } from 'rxjs/operators';

@Component({
  selector: 'app-high-salaries',
  imports: [],
  templateUrl: './high-salaries.html',
  styleUrl: './high-salaries.css'
})
export class HighSalaries implements OnDestroy {

  employees = [
    { name: 'Rahul', salary: 45000 },
    { name: 'Priya', salary: 62000 },
    { name: 'David', salary: 50000 },
    { name: 'Sneha', salary: 75000 },
    { name: 'Arjun', salary: 38000 },
    { name: 'Meera', salary: 55000 },
    { name: 'Kiran', salary: 90000 }
  ];

  results = signal<string[]>([]);

  status = signal('Ready');

  subscription?: Subscription;

  startObservable() {

    this.stopObservable();

    this.results.set([]);

    this.status.set('Running...');

    this.subscription = from(this.employees).pipe(
      filter(employee => employee.salary > 50000)
    ).subscribe({

      next: value => {
        console.log(value);
        this.results.update(list => [...list, value.name + ' - ₹' + value.salary.toLocaleString('en-IN')]);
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
