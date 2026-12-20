import { Component, signal } from '@angular/core';
import { UserSearch } from './user-search/user-search';
import { Lifecycle } from './lifecycle/lifecycle';
import { Employee } from './employee/employee';
import { PipesDemo } from './pipes-demo/pipes-demo';
import { Customer } from './customer/customer';
import { PipeExercises } from './pipe-exercises/pipe-exercises';
import { DirectiveDemo } from './directive-demo/directive-demo';
import { ContentProjection } from './content-projection/content-projection';

@Component({
  imports: [UserSearch, Lifecycle, Employee, PipesDemo, Customer, PipeExercises, DirectiveDemo, ContentProjection],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  protected readonly title = signal('http-demo');

  show = signal(true);
  message = signal('Hello');

  showEmployee = signal(false);
  salary = signal(50000);
  showComponent() { this.showEmployee.set(true); }
  increaseSalary() { this.salary.update(value => value + 5000); }
  hideComponent() { this.showEmployee.set(false); }
}
