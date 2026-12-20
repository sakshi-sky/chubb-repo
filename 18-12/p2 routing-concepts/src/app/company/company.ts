import { Component } from '@angular/core';
import { RouterLink, RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-company',
  imports: [RouterLink, RouterOutlet],
  templateUrl: './company.html',
  styleUrl: './company.css',
})
export class Company {}
