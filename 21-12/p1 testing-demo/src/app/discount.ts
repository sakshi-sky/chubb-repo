import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class Discount {

  getDiscountPercentage(): number {
    return 10;
  }

}
