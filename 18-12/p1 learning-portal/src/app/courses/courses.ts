import { Component, computed, inject, signal } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { CoursesService } from '../courses-service';

@Component({
  imports: [RouterLink],
  selector: 'app-courses',
  styleUrl: './courses.css',
  templateUrl: './courses.html',
})
export class Courses {
  route = inject(ActivatedRoute);
  coursesService = inject(CoursesService);

  category = signal('All');

  courses = computed(() =>
    this.category() === 'All'
      ? this.coursesService.getAll()
      : this.coursesService.getByCategory(this.category())
  );

  constructor() {
    // runs again every time ?category= changes (the same component stays on screen)
    this.route.queryParamMap.subscribe(params => {
      this.category.set(params.get('category') ?? 'All');
    });
  }
}
