import { Component } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-progress',
  styleUrl: './progress.css',
  templateUrl: './progress.html',
})
export class Progress {
  hoursCompleted = 10;
  coursesCompleted = 3;
  quizzesCompleted = 2;
}
