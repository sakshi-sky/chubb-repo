import { Routes } from '@angular/router';
import { authGuard } from './auth-guard';
import { Home } from './home/home';
import { Login } from './login/login';
import { Profile } from './profile/profile';
import { Progress } from './progress/progress';

export const routes: Routes = [
  { path: '', component: Home },
  { path: 'login', component: Login },

  // lazy loaded: the code is downloaded only when the route is opened.
  // the category filter is a query parameter:  /courses?category=Cloud
  {
    path: 'courses',
    loadComponent: () => import('./courses/courses').then(m => m.Courses),
  },

  // route parameter:  /courses/101
  {
    path: 'courses/:id',
    loadComponent: () => import('./course-details/course-details').then(m => m.CourseDetails),
  },

  {
    // protected: authGuard sends a logged out user to /login
    path: 'dashboard',
    canActivate: [authGuard],
    loadComponent: () => import('./dashboard/dashboard').then(m => m.Dashboard),
    children: [
      { path: '', redirectTo: 'profile', pathMatch: 'full' },
      { path: 'profile', component: Profile },
      { path: 'progress', component: Progress },
    ],
  },

  { path: '**', redirectTo: '' },
];
