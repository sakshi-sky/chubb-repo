import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-policies',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './policies.html',
  styleUrl: './policies.css'
})
export class Policies {

  policies = [
    {
      id: 101,
      name: 'Life Insurance',
      description: 'Financial protection for your family.',
      premium: 5000
    },
    {
      id: 102,
      name: 'Health Insurance',
      description: 'Medical coverage for unexpected expenses.',
      premium: 3000
    },
    {
      id: 103,
      name: 'Vehicle Insurance',
      description: 'Protection against vehicle-related damages.',
      premium: 2000
    }
  ];

}