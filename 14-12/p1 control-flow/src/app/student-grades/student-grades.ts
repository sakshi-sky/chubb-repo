import { Component } from '@angular/core';

@Component({
  selector: 'app-student-grades',
  imports: [],
  templateUrl: './student-grades.html',
  styleUrl: './student-grades.css',
})
export class StudentGrades {
  students = [
    { name: 'Rahul', marks: 85 },
    { name: 'Priya', marks: 72 },
    { name: 'David', marks: 45 },
    { name: 'Sneha', marks: 30 },
    { name: 'Arjun', marks: 95 }
  ];
}
