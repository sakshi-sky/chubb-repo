import { HttpInterceptorFn } from '@angular/common/http';

export const headerInterceptor: HttpInterceptorFn = (req, next) => {

  // a request is immutable, so clone it and add the header on the copy
  const withHeader = req.clone({
    setHeaders: {
      'X-Application-Name': 'HttpDemo'
    }
  });

  return next(withHeader);

};
