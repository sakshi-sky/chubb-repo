import { Component, inject, signal } from '@angular/core';
import { Router } from '@angular/router';
import { Auth } from '../auth';

@Component({
  selector: 'app-login',
  imports: [],
  templateUrl: './login.html',
  styleUrl: './login.css'
})
export class Login {

  auth = inject(Auth);
  router = inject(Router);

  errorMessage = signal('');

  login(username: string, password: string) {

    if (this.auth.login(username, password)) {

      this.router.navigate(['/payroll']);

    } else {

      this.errorMessage.set('Invalid username or password');

    }

  }

}