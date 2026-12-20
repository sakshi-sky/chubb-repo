import { Routes } from '@angular/router';
import { Home } from './home/home';
import { Login } from './login/login';
import { Employees } from './employees/employees';
import { Company } from './company/company';
import { EmployeeList } from './employee-list/employee-list';
import { AddEmployee } from './add-employee/add-employee';
import { EmployeeReports } from './employee-reports/employee-reports';
import { authGuard } from './auth-guard';
import { reportsResolver } from './reports-resolver';

export const routes: Routes = [
  { path: '', component: Home },
  { path: 'login', component: Login },

  // 1. query parameters:  /employees?department=IT
  { path: 'employees', component: Employees },

  // 2. child routes:  /company/list, /company/add, /company/reports
  {
    path: 'company',
    component: Company,
    children: [
      { path: '', redirectTo: 'list', pathMatch: 'full' },
      { path: 'list', component: EmployeeList },
      { path: 'add', component: AddEmployee },
      { path: 'reports', component: EmployeeReports },
    ],
  },

  // 3. lazy loading + 4. route guard
  {
    path: 'payroll',
    canActivate: [authGuard],
    loadComponent: () => import('./payroll/payroll').then(m => m.Payroll),
  },

  // 3. lazy loading + 5. route resolver
  {
    path: 'reports',
    loadComponent: () => import('./reports/reports').then(m => m.Reports),
    resolve: { reportData: reportsResolver },
  },
];
