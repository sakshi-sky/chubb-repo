import { Component, inject, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';

interface User {
  firstName: string;
  lastName: string;
  email: string;
  username: string;
}

@Component({
  selector: 'app-payroll',
  imports: [],
  templateUrl: './payroll.html',
  styleUrl: './payroll.css'
})
export class Payroll {

  http = inject(HttpClient);

  user = signal<User | null>(null);

  errorMessage = signal('');

  getProfile() {

    this.http.get<User>(
      'https://dummyjson.com/auth/me'
    ).subscribe({

      next: response => {
        this.user.set(response);
        this.errorMessage.set('');
      },

      error: err => {
        this.user.set(null);
        this.errorMessage.set('Unable to retrieve profile');
      }

    });

  }

}
