import { ResolveFn } from '@angular/router';
import { of, delay } from 'rxjs';

export const reportsResolver: ResolveFn<any> = (route, state) => {

  console.log('Resolver started');

  return of({

    totalEmployees: 150,
    totalDepartments: 5,
    activeEmployees: 140,
    inactiveEmployees: 10

  }).pipe(delay(3000));

};