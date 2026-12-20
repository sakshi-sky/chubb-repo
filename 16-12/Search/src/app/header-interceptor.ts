import { HttpInterceptorFn } from '@angular/common/http';

export const headerInterceptor: HttpInterceptorFn = (req, next) => {

  const modifiedRequest = req.clone({ // request object is immutable, so we need to clone it and modify the clone

    setHeaders: {

      'X-Application-Name': 'AngularDemo'

    }

  });

  return next(modifiedRequest);

};
    