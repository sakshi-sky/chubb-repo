import { Routes } from '@angular/router';
import { Home } from './home/home';
import { Policies } from './policies/policies';
import { PolicyDetails } from './policy-details/policy-details';
import { About } from './about/about';
import { PageNotFound } from './page-not-found/page-not-found';

export const routes: Routes = [
  { path: 'home', component: Home },
  { path: 'policies', component: Policies },
  { path: 'policy-details/:id', component: PolicyDetails },
  { path: 'about', component: About },
  { path: '', redirectTo: '/home', pathMatch: 'full' },
  { path: '**', component: PageNotFound },
];
