// import { Routes } from '@angular/router';
// import { Employee } from './employee/employee';

// export const routes: Routes = [
//   { path: 'employee', component: Employee }


// ];

//2nd demo with child routes
/*
import { Routes } from '@angular/router';
import { Employee } from './employee/employee';
import { EmployeeList } from './employee-list/employee-list';
import { AddEmployee } from './add-employee/add-employee';
import { EmployeeReports } from './employee-reports/employee-reports';

export const routes: Routes = [

  {
    path: 'employee',
    component: Employee,

    children: [
      { path: 'list', component: EmployeeList },
      { path: 'add', component: AddEmployee },
      { path: 'reports', component: EmployeeReports },
      { path: '', redirectTo: 'list', pathMatch: 'full' }
    ]
  },

  { path: '', redirectTo: 'employee', pathMatch: 'full' }

];
*/


/* 3.Lazy loading demonstration 


// Lazy loading can be implemented here if needed in the future
// eager loading can be implemented here if needed in the future

import { Routes } from '@angular/router';
import { Home } from './home/home';

export const routes: Routes = [

  { path: '', component: Home },

  {
    path: 'payroll',
    loadComponent: () =>
      import('./payroll/payroll').then(m => m.Payroll)
  },

  {
    path: 'reports',
    loadComponent: () =>
      import('./reports/reports').then(m => m.Reports)
  }
];
*/


//4.routing with auth guard can be implemented here if needed in the future
/*

import { Routes } from '@angular/router';
import { Home } from './home/home';
import { Login } from './login/login';
import { authGuard } from './auth-guard';

export const routes: Routes = [

  { path: '', component: Home },

  { path: 'login', component: Login },

  {
    path: 'payroll',
    canActivate: [authGuard],
    loadComponent: () =>
      import('./payroll/payroll').then(m => m.Payroll)
  },

  {
    path: 'reports',
    loadComponent: () =>
      import('./reports/reports').then(m => m.Reports)
  }

];  */


//route resolver demonstration can be implemented here if needed in the future
import { Routes } from '@angular/router';
import { Home } from './home/home';
import { Login } from './login/login';
import { AuthGuard } from './auth-guard';
import { reportsResolver } from './reports-resolver';

export const routes: Routes = [

  { path: '', component: Home },

  { path: 'login', component: Login },

  {
    path: 'payroll',
    canActivate: [AuthGuard],
    loadComponent: () =>
      import('./payroll/payroll').then(m => m.Payroll)
  },

  {
    path: 'reports',

    loadComponent: () =>
      import('./reports/reports').then(m => m.Reports),

    resolve: {
      reportData: reportsResolver
    }
  }

];