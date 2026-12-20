import { Component } from '@angular/core';
import { Observable, catchError, defer, interval, of, switchMap, take, throwError } from 'rxjs';

@Component({
  selector: 'app-retry-demo',
  imports: [],
  templateUrl: './retry-demo.html',
  styleUrl: './retry-demo.css'
})
export class RetryDemo {

  apiCallWithRetry<T>(apiCall: () => Observable<T>, retriesRemaining = 3): Observable<T> {
    return defer(apiCall).pipe(
      catchError(error => {
        if (retriesRemaining <= 0) {
          return throwError(() => error);
        }

        return interval(1000).pipe(
          take(1),
          switchMap(() => this.apiCallWithRetry(apiCall, retriesRemaining - 1))
        );
      })
    );
  }

  // a pretend API (no real network call): fails the first `failures` times
  private fakeApi(failures: number) {
    let attempt = 0;

    return () => {
      attempt++;
      console.log('Attempt', attempt);
      return attempt <= failures
        ? throwError(() => 'Server error')
        : of('Data received');
    };
  }

  startObservable() {
    this.apiCallWithRetry(this.fakeApi(2)).subscribe({
      next: value => console.log(value),
      error: err => console.log('Failed:', err),
      complete: () => console.log('Completed')
    });
  }

  startAlwaysFailing() {
    this.apiCallWithRetry(this.fakeApi(100)).subscribe({
      next: value => console.log(value),
      error: err => console.log('Failed:', err),
      complete: () => console.log('Completed')
    });
  }

}
