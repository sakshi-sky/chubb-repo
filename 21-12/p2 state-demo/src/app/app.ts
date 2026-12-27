import { Component } from '@angular/core';
import { Library } from './library/library';

@Component({
  selector: 'app-root',
  imports: [Library],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {

}
