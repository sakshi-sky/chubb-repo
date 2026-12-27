import { Injectable } from '@angular/core';

export interface Course{
    id : number, 
    name : string, 
    category : string, 
    duration : string,
    fee : number
}

@Injectable({
  providedIn: 'root'
})

export class CourseService {
  private courses: Course[] = [
    { id: 101, name: 'Angular Fundamentals', category: 'Development', duration: '40 hours', fee: 5000 },
    { id: 102, name: 'Azure Fundamentals', category: 'Cloud', duration: '24 hours', fee: 4000 },
    { id: 103, name: 'Python Programming', category: 'Development', duration: '30 hours', fee: 3500 },
    { id: 104, name: 'AWS Fundamentals', category: 'Cloud', duration: '25 hours', fee: 4500 },
    { id: 105, name: 'SQL Fundamentals', category: 'Database', duration: '20 hours', fee: 3000 },
    { id: 106, name: 'MongoDB', category: 'Database', duration: '15 hours', fee: 2500 }
  ];

  getCourses(): Course[] {
    return this.courses;
  }

  getCourseById(id: number): Course | undefined {
    return this.courses.find(course => course.id === id);
  }
}