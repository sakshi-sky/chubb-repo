import { Component, computed, signal } from '@angular/core';
import { MarksEditor } from './marks-editor/marks-editor';
import { Marks } from './marks.model';

@Component({
  selector: 'app-root',
  imports: [MarksEditor],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  studentName = 'Arjun Kumar';
  maxTotal = 300;
  passPercentage = 40;

  // Parent owns the data
  marks = signal<Marks>({ mathematics: 75, science: 80, english: 85 });

  total = computed(() => {
    const m = this.marks();
    return m.mathematics + m.science + m.english;
  });

  percentage = computed(() => (this.total() / this.maxTotal) * 100);

  result = computed(() => (this.percentage() >= this.passPercentage ? 'PASS' : 'FAIL'));

  // Called when the child emits output()
  onMarksChanged(updated: Marks) {
    this.marks.set(updated);
  }
}
