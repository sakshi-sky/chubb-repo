import { Component, inject, signal } from '@angular/core';
import { DecimalPipe } from '@angular/common';
import { Discount } from '../discount';

@Component({
  selector: 'app-product',
  imports: [DecimalPipe],
  templateUrl: './product.html',
  styleUrl: './product.css'
})
export class Product {

  discountService = inject(Discount);

  price = 2000;

  // null until the button is clicked
  finalPrice = signal<number | null>(null);

  calculateFinalPrice() {

    const percentage = this.discountService.getDiscountPercentage();

    this.finalPrice.set(this.price - (this.price * percentage) / 100);

  }

}
