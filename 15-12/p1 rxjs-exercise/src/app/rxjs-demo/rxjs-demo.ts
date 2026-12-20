import { Component } from '@angular/core';
import { of, interval, take, filter, map } from 'rxjs';

@Component({
  selector: 'app-rxjs-demo',
  imports: [],
  templateUrl: './rxjs-demo.html',
  styleUrl: './rxjs-demo.css'
})
export class RxjsDemo {

  startObservable() {

    interval(1000).pipe(

      take(5)

    ).subscribe({

      next: value => console.log(value),

      complete: () => console.log('Completed')

    });

  }

}
