import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-employees',
  imports: [RouterLink],
  templateUrl: './employees.html',
  styleUrl: './employees.css'
})
export class Employees {

  employees = [
    { id: 101, name: 'Rahul' },
    { id: 102, name: 'Priya' },
    { id: 103, name: 'David' }
  ];

}
