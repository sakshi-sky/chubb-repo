import { Component, input, output } from '@angular/core';
import { Marks } from '../marks.model';

@Component({
  selector: 'app-marks-editor',
  imports: [],
  templateUrl: './marks-editor.html',
  styleUrl: './marks-editor.css',
})
export class MarksEditor {
  // Data coming IN from the parent
  marks = input.required<Marks>();

  // Event going OUT to the parent
  marksChanged = output<Marks>();

  readonly step = 5;
  readonly maxMark = 100;
  readonly initialMarks: Marks = { mathematics: 75, science: 80, english: 85 };

  subjects: { key: keyof Marks; label: string }[] = [
    { key: 'mathematics', label: 'Mathematics' },
    { key: 'science', label: 'Science' },
    { key: 'english', label: 'English' },
  ];

  change(subject: keyof Marks, delta: number) {
    const current = this.marks()[subject];
    const value = Math.min(this.maxMark, Math.max(0, current + delta));

    this.marksChanged.emit({ ...this.marks(), [subject]: value });
  }

  resetMarks() {
    this.marksChanged.emit({ ...this.initialMarks });
  }
}
