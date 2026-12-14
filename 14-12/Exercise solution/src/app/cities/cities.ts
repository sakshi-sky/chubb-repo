import { Component } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-cities',
  styleUrl: './cities.css',
  templateUrl: './cities.html',
})
export class Cities {
  cities = ['Hyderabad', 'Mumbai', 'Delhi', 'Pune', 'Chennai'];

  showCities = true;

  deleteCity(index : number){
    this.cities.splice(index, 1);
  }

  clearAll(){
    this.cities = [];
  }

  toggleShowCities(){
    this.showCities = !this.showCities;
  }
}
 