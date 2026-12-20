import { Service, signal } from '@angular/core';

@Service()
export class Auth {
  isLoggedIn = signal(false);

  login(username: string, password: string): boolean {
    if (username === 'admin' && password === '1234') {
      this.isLoggedIn.set(true);
      return true;
    }
    return false;
  }

  logout() {
    this.isLoggedIn.set(false);
  }
}
