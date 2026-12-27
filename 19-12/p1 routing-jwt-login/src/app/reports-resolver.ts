import { ResolveFn } from '@angular/router';
import { delay, of } from 'rxjs';

export const reportsResolver: ResolveFn<any> = (route, state) => {
  console.log('Resolver started');

  // pretend this data comes from a slow server: it arrives after 3 seconds
  return of({
    totalEmployees: 150,
    totalDepartments: 5,
    activeEmployees: 140,
    inactiveEmployees: 10,
  }).pipe(delay(3000));
};
