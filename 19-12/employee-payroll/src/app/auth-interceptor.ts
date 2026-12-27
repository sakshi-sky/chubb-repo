import { HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { Auth } from './auth';

export const authInterceptor: HttpInterceptorFn = (req, next) => {

  const auth = inject(Auth);

  const token = auth.token();

  if (token && req.url === 'https://dummyjson.com/auth/me') {

    const modifiedRequest = req.clone({

      setHeaders: {
        Authorization: `Bearer ${token}`
      }

    });

    return next(modifiedRequest);

  }

  return next(req);

};

