
import { Component } from '@angular/core';
import { CurrencyPipe } from '@angular/common';

import { MarksPipe } from './marks-pipe';
import { SizePipe } from './size-pipe';
import { DiscountPipe } from './discount-pipe';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    MarksPipe,
    SizePipe,
    DiscountPipe,
    CurrencyPipe
  ],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {

}
