import { HttpInterceptorFn } from '@angular/common/http';
import { catchError, throwError } from 'rxjs';

export const errorInterceptor: HttpInterceptorFn = (req, next) => {

  return next(req).pipe(

    catchError(err => {

      console.log('Error on', req.method, req.url);
      console.log('Status:', err.status, '| Message:', err.message);

      // pass the error on so the component can still handle it
      return throwError(() => err);

    })

  );

};
