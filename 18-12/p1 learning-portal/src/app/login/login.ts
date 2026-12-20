import { Component, inject, signal } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { Auth } from '../auth';

@Component({
  imports: [],
  selector: 'app-login',
  styleUrl: './login.css',
  templateUrl: './login.html',
})
export class Login {
  auth = inject(Auth);
  router = inject(Router);
  route = inject(ActivatedRoute);

  errorMessage = signal('');
  loading = signal(false);

  login(username: string, password: string) {
    this.errorMessage.set('');
    this.loading.set(true);

    this.auth.login(username, password).subscribe({
      next: () => {
        this.loading.set(false);

        // go back to the page the guard stopped us from opening (default: dashboard)
        const returnUrl = this.route.snapshot.queryParamMap.get('returnUrl');
        const safeUrl = returnUrl && returnUrl.startsWith('/') && !returnUrl.startsWith('//')
          ? returnUrl
          : '/dashboard';
        this.router.navigateByUrl(safeUrl);
      },
      error: () => {
        this.loading.set(false);
        this.errorMessage.set('Invalid username or password');
      },
    });
  }
}
