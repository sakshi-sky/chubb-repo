import { Component, computed, input } from '@angular/core';
import { DecimalPipe } from '@angular/common';

@Component({
  selector: 'app-rating',
  imports: [DecimalPipe],
  templateUrl: './rating.html',
  styleUrl: './rating.css'
})
export class Rating {
  value = input.required<number>();
  reviews = input<number | null>(null);

  // width of the gold stars as a percentage of five stars
  fill = computed(() => (this.value() / 5) * 100);
}
