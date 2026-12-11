import { Service } from '@angular/core';

@Service()
export class CalcService {

  // hard coded variables (as per assignment)
  add() {
    return 3 + 4;
  }

  sub() {
    return 10 - 4;
  }

  mul() {
    return 3 * 4;
  }

  div() {
    return 12 / 4;
  }

}
