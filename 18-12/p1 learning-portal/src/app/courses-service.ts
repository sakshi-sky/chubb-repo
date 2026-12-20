import { Service } from '@angular/core';

export interface Course {
  id: number;
  name: string;
  category: 'Development' | 'Cloud' | 'Database';
  duration: string;
  fee: string;
}

@Service()
export class CoursesService {
  courses: Course[] = [
    { id: 101, name: 'Angular Fundamentals', category: 'Development', duration: '40 hours', fee: '₹5,000' },
    { id: 102, name: 'Azure Fundamentals', category: 'Cloud', duration: '24 hours', fee: '₹4,000' },
    { id: 103, name: 'Python Programming', category: 'Development', duration: '30 hours', fee: '₹3,500' },
    { id: 104, name: 'AWS Fundamentals', category: 'Cloud', duration: '25 hours', fee: '₹4,500' },
    { id: 105, name: 'SQL Fundamentals', category: 'Database', duration: '20 hours', fee: '₹3,000' },
    { id: 106, name: 'MongoDB', category: 'Database', duration: '15 hours', fee: '₹2,500' },
  ];

  getAll() {
    return this.courses;
  }

  getByCategory(category: string) {
    return this.courses.filter(course => course.category === category);
  }

  getById(id: number) {
    return this.courses.find(course => course.id === id);
  }
}
