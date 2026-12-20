import { Component } from '@angular/core';
import { CurrencyPipe } from '@angular/common';
import { GradePipe } from './grade-pipe';
import { FileSizePipe } from './file-size-pipe';
import { DiscountPipe } from './discount-pipe';

@Component({
  selector: 'app-pipe-exercises',
  imports: [GradePipe, FileSizePipe, DiscountPipe, CurrencyPipe],
  templateUrl: './pipe-exercises.html',
})
export class PipeExercises {}
