import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Employee } from './employee/employee';

interface User {
  id: number;
  name: string;
  email: string;
  address: { city: string };
  company: { name: string };
}

@Component({
  imports: [RouterOutlet, Employee],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  protected readonly title = signal('compcomm');

  // User Directory
  status = signal('');
  users = signal<User[]>([]);

  async loadUsers() {
    try {
      this.status.set('Loading users...');

      // Call the REST API
      const response = await fetch('https://jsonplaceholder.typicode.com/users');

      if (!response.ok) {
        throw new Error('API request failed');
      }

      // Convert response into JavaScript objects
      const users: User[] = await response.json();

      console.log(users);

      this.users.set(users);
      this.status.set('Users loaded successfully');
    } catch (error) {
      this.status.set((error as Error).message);
    }
  }

  // Parent to child communication
  name = 'Rahul Sharma';
  salary = 85000;
  department = 'IT';

  updateSalary(newSalary: number) {
    this.salary = newSalary;
  }
}
