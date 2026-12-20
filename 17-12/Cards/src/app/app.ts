import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { CardBox } from './card-box/card-box'

@Component({
  imports: [RouterOutlet, CardBox],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  protected readonly title = signal('Cards');
}
