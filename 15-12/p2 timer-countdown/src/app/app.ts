import { Component } from '@angular/core';
import { Countdown } from './countdown/countdown';

@Component({
  selector: 'app-root',
  imports: [Countdown],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {

}
