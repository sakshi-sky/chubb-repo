import { Component, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../services/auth.service';

@Component({
  selector: 'app-login',
  imports: [FormsModule],
  templateUrl: './login.html',
  styleUrl: './login.css'
})
export class Login {
  auth = inject(AuthService);
  router = inject(Router);

  username = '';
  password = '';

  error = signal('');
  loading = signal(false);

  async login() {
    this.error.set('');
    this.loading.set(true);

    try {
      await this.auth.login(this.username, this.password);
      this.router.navigate(['/dashboard']);
    } catch {
      this.error.set('Login failed. Check your credentials or connection.');
    } finally {
      this.loading.set(false);
    }
  }

  demoLogin(role: 'admin' | 'user') {
    this.auth.demoLogin(role);
    this.router.navigate(['/dashboard']);
  }
}