import { HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { Router } from '@angular/router';
import { catchError, throwError } from 'rxjs';
import { Auth } from './auth';

export const errorInterceptor: HttpInterceptorFn = (req, next) => {

  const auth = inject(Auth);
  const router = inject(Router);

  return next(req).pipe(

    catchError(error => {

      if (error.status === 401 &&
          req.url === 'https://dummyjson.com/auth/me') {

        console.log('Authentication failed');

        auth.logout();

        router.navigate(['/login']);

      }

      return throwError(() => error);

    })

  );

};
