import { Component, inject, signal } from '@angular/core';
import { UserService, User } from '../user-service';

@Component({
  selector: 'app-users',
  imports: [],
  templateUrl: './users.html',
  styleUrl: './users.css'
})
export class Users {

  userService = inject(UserService);

  users = signal<User[]>([]);

  loadUsers() {

    this.userService.getUsers().subscribe({

      next: data => {

        console.log('Data received:', data);

        this.users.set(data);

      },

      error: err => {

        console.log('API Error:', err);

      },

      complete: () => {

        console.log('Request completed');

      }

    });

  }

}
