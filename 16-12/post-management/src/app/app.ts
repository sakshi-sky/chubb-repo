
import { Component } from '@angular/core';
import { PostManagement } from './components/post-management/post-management';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [PostManagement],
  template: `<app-post-management />`
})
export class App {
}
