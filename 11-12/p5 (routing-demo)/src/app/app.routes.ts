import { Routes } from '@angular/router';
import { Home } from './home/home';
import { Employees } from './employees/employees';
import { About } from './about/about';
import { EmployeeDetails } from './employee-details/employee-details';
import { Notfound } from './notfound/notfound';

export const routes: Routes = [
  { path: '', component: Home },
  { path: 'employees', component: Employees },
  { path: 'employees/:id', component: EmployeeDetails },
  { path: 'about', component: About },
  { path: '**', component: Notfound }
];
