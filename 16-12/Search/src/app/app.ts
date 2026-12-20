import { Component, inject, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { UserService } from './user-service';
import { UserSearch } from './user-search/user-search'; 
import { loggingInterceptor } from './logging-interceptor';

@Component({
  imports: [RouterOutlet, UserSearch],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  protected readonly title = signal('Search');
  // injecting logging-interceptor
  
}
