
import { HttpInterceptorFn, HttpResponse } from '@angular/common/http';
import { tap } from 'rxjs';

export const timingInterceptor: HttpInterceptorFn = (req, next) => {

  // Capture request start time
  const startTime = Date.now();

  // Forward the HTTP request
  return next(req).pipe(

    tap(event => {

      // Capture HTTP response
      if (event instanceof HttpResponse) {

        // Calculate execution time
        const endTime = Date.now();

        const executionTime = endTime - startTime;

        // Display details in console
        console.log(
          `${req.method} ${req.url} completed in ${executionTime} ms`
        );

      }

    })

  );

};
