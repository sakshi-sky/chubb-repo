import { Component } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-weekday',
  styleUrl: './weekday.css',
  templateUrl: './weekday.html',
})
export class Weekday {
  day = 1;

  changeDay(value : number){
    this.day = value;
  }
}
