import { Routes } from '@angular/router';
import { Home } from './home/home';
import { About } from './about/about';
import { Policies } from './policies/policies';
import { PolicyDetails } from './policies-details/policies-details';
import { PageNotFound } from './page-not-found/page-not-found';

export const routes: Routes = [
    {
        path : '',
        redirectTo: 'home',
        pathMatch: 'full'
    },
    {
        path : 'home',
        component: Home
    },
    {
        path : 'about',
        component : About
    },
    {
        path : 'policies',
        component : Policies
    },
    {
        path : 'policy-details/:id',
        component : PolicyDetails
    },
    {
        path : '**',
        component : PageNotFound
    }
];
