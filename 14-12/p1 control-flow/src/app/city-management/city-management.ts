import { Component } from '@angular/core';

@Component({
  selector: 'app-city-management',
  imports: [],
  templateUrl: './city-management.html',
  styleUrl: './city-management.css',
})
export class CityManagement {
  cities = ['Hyderabad', 'Mumbai', 'Delhi', 'Pune', 'Chennai'];
  showCities = true;

  deleteCity(index: number) {
    this.cities.splice(index, 1);
  }

  clearAll() {
    this.cities = [];
  }

  toggle() {
    this.showCities = !this.showCities;
  }
}
