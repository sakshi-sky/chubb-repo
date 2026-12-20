import { Component, inject, signal } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { Course, CoursesService } from '../courses-service';

@Component({
  imports: [RouterLink],
  selector: 'app-course-details',
  styleUrl: './course-details.css',
  templateUrl: './course-details.html',
})
export class CourseDetails {
  route = inject(ActivatedRoute);
  coursesService = inject(CoursesService);

  course = signal<Course | undefined>(undefined);

  constructor() {
    // :id from the URL (/courses/101) is a string, so convert it to a number
    this.route.paramMap.subscribe(params => {
      this.course.set(this.coursesService.getById(Number(params.get('id'))));
    });
  }
}
