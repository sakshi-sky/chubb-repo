import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { Auth } from './auth';

export const authGuard: CanActivateFn = (route, state) => {
  const auth = inject(Auth);
  const router = inject(Router);

  if (auth.isLoggedIn()) {
    return true;
  }

  // not logged in: send the user to /login and remember where they wanted to go
  return router.createUrlTree(['/login'], {
    queryParams: { returnUrl: state.url },
  });
};
