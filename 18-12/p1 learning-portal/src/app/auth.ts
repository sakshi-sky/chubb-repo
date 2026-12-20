import { Service, computed, inject, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';
import { Observable, tap } from 'rxjs';

export interface User {
  id: number;
  username: string;
  email: string;
  firstName: string;
  lastName: string;
}

@Service()
export class Auth {
  private http = inject(HttpClient);
  private router = inject(Router);

  // the logged in user (null means nobody is logged in)
  user = signal<User | null>(null);
  isLoggedIn = computed(() => this.user() !== null);

  login(username: string, password: string): Observable<User> {
    return this.http
      .post<User>('https://dummyjson.com/auth/login', { username, password })
      .pipe(tap(user => this.user.set(user)));
  }

  logout() {
    this.user.set(null);
    this.router.navigate(['/login']);
  }
}
