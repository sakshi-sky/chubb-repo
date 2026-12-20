
import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class ScoreService {

  private scoreSubject = new BehaviorSubject<number>(0);

  score$ = this.scoreSubject.asObservable();

  increaseScore(runs: number) {
    this.scoreSubject.next(this.scoreSubject.value + runs);
  }

  resetScore() {
    this.scoreSubject.next(0);
  }

}
