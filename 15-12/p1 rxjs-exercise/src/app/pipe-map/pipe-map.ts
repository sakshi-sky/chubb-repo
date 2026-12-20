import { Component } from '@angular/core';
import { of } from 'rxjs';
import { map } from 'rxjs/operators';

@Component({
  selector: 'app-pipe-map',
  imports: [],
  templateUrl: './pipe-map.html',
  styleUrl: './pipe-map.css'
})
export class PipeMap {

  startObservable() {

    let observable = of(100, 200, 300, 400);

    observable.pipe( // attach operators to the observable using pipe

      map(price => price + price * 0.18)

    ).subscribe(value => {

      console.log(value);

    });

  }

}
