import { HttpInterceptorFn, HttpResponse } from '@angular/common/http';
import { tap } from 'rxjs';

export const performanceInterceptor: HttpInterceptorFn = (req, next) => {

  // 1. capture the request start time
  const startTime = Date.now();

  // 2. forward the request, 3. capture the response using tap()
  return next(req).pipe(

    tap(event => {

      if (event instanceof HttpResponse) {

        // 4. calculate the total execution time
        const duration = Date.now() - startTime;

        // 5. display method, url and time
        const path = new URL(req.url).pathname;

        console.log(`${req.method} ${path} completed in ${duration} ms`);

      }

    })

  );

};
