
import {
  HttpInterceptorFn,
  HttpErrorResponse
} from '@angular/common/http';

import { catchError, throwError } from 'rxjs';

export const errorInterceptor: HttpInterceptorFn = (req, next) => {

  return next(req).pipe(

    catchError((error: HttpErrorResponse) => {

      console.log('HTTP Error Occurred!');

      console.log('Request URL:', req.url);

      console.log('Error Status:', error.status);

      console.log('Error Message:', error.message);

      return throwError(() => error);

    })

  );

};
