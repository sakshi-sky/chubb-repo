import { Component, inject } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { RouterLink } from '@angular/router';
import { CourseService, Course } from '../course-service';
import { DecimalPipe } from '@angular/common';

@Component({
  imports: [RouterLink, DecimalPipe],
  selector: 'app-courses',
  styleUrl: './courses.css',
  templateUrl: './courses.html',
})
export class Courses {

  courseService = inject(CourseService);
  // decimalPipe = inject(DecimalPipe);

  route = inject(ActivatedRoute);

  courses = this.courseService.getCourses();

  selectedCategory = 'All';

  filterCourses(category : string, event : Event){
    event.preventDefault(); 
    this.selectedCategory = category;
  }

  get filteredCourses(): Course[] {
    if(this.selectedCategory === 'All'){
      return this.courses;
    }
    return this.courses.filter(course => course.category === this.selectedCategory);
  }
}
