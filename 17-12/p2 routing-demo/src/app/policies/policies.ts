import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-policies',
  imports: [RouterLink],
  templateUrl: './policies.html',
  styleUrl: './policies.css'
})
export class Policies {
  policies = [
    { id: 1, name: 'Health Shield' },
    { id: 2, name: 'Life Secure' },
    { id: 3, name: 'Motor Protect' },
    { id: 4, name: 'Travel Safe' },
  ];
}
