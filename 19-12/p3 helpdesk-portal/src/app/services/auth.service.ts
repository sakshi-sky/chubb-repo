import { Injectable, inject, signal, computed } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { firstValueFrom } from 'rxjs';

interface User {
  username: string;
  role: string;
  simulated: boolean;
}

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private http = inject(HttpClient);

  user = signal<User | null>(null);

  isLoggedIn = computed(() => this.user() !== null);

  isAdmin = computed(() => this.user()?.role === 'admin');

  async login(username: string, password: string) {
    const response = await firstValueFrom(
      this.http.post<{ accessToken: string }>(
        'https://dummyjson.com/auth/login',
        { username, password }
      )
    );

    const profile = await firstValueFrom(
      this.http.get<{ username: string; role: string }>(
        'https://dummyjson.com/auth/me',
        {
          headers: {
            Authorization: `Bearer ${response.accessToken}`
          }
        }
      )
    );

    this.user.set({
      username: profile.username,
      role: profile.role,
      simulated: false
    });
  }

  demoLogin(role: 'admin' | 'user') {
    this.user.set({
      username: `demo-${role}`,
      role: role,
      simulated: true
    });
  }

  logout() {
    this.user.set(null);
  }
}