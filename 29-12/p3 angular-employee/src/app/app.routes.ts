import { Routes } from '@angular/router';
import { Home } from './home/home';
import { Employees } from './employees/employees';
import { ContactUs } from './contact-us/contact-us';
import { PageNotFound } from './page-not-found/page-not-found';

export const routes: Routes = [
  { path: 'home', component: Home },
  { path: 'employees', component: Employees },
  { path: 'contact-us', component: ContactUs },
  { path: '', redirectTo: '/home', pathMatch: 'full' },
  // any other address shows the 404 page
  { path: '**', component: PageNotFound },
];
