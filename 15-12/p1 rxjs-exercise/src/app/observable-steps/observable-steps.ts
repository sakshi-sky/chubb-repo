import { Component } from '@angular/core';
import { Observable } from 'rxjs';

@Component({
  selector: 'app-observable-steps',
  imports: [],
  templateUrl: './observable-steps.html',
  styleUrl: './observable-steps.css'
})
export class ObservableSteps {

  startObservable() {

    console.log('Step 1: Creating Observable');

    let observable = new Observable<number>(subscriber => {

      console.log('Step 3: Observable started');

      subscriber.next(10);
      subscriber.next(20);
      subscriber.next(30);
      subscriber.next(40);

      subscriber.complete();

    });

    console.log('Step 2: Subscribing');

    observable.subscribe(value => {
      console.log('Received:', value);
    });

    console.log('Step 4: Finished');

  }

}
