import { Component, signal } from '@angular/core';

@Component({
  selector: 'app-temperature',
  imports: [],
  templateUrl: './temperature.html',
  styleUrl: './temperature.css'
})
export class Temperature {

  readonly minTemperature = 16;
  readonly maxTemperature = 30;
  readonly defaultTemperature = 24;

  temperature = signal(this.defaultTemperature);

  // increase by 1, but never above 30
  increase() {
    if (this.temperature() < this.maxTemperature) {
      this.temperature.update(value => value + 1);
    }
  }

  // decrease by 1, but never below 16
  decrease() {
    if (this.temperature() > this.minTemperature) {
      this.temperature.update(value => value - 1);
    }
  }

  reset() {
    this.temperature.set(this.defaultTemperature);
  }

}
