import { Component, inject } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { CourseService, Course } from '../course-service';
import { RouterLink } from '@angular/router';

@Component({
  imports: [RouterLink],
  selector: 'app-course-details',
  styleUrl: './course-details.css',
  templateUrl: './course-details.html',
})
export class CourseDetails {
  route = inject(ActivatedRoute);
  courseService = inject(CourseService);

  id = Number(this.route.snapshot.paramMap.get('id'));

  course = this.courseService.getCourseById(this.id);
}
