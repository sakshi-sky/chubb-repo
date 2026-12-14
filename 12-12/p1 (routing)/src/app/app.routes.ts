import { Routes } from '@angular/router';
import { Home } from './home/home';
import { Employees } from './employees/employees';
import { About } from './about/about';
import { EmployeeDetails } from './employee-details/employee-details';
import { Products } from './products/products';
import { ProductDetails } from './product-details/product-details';
import { ProductCatalog } from './product-catalog/product-catalog';
import { ProductNameDetails } from './product-name-details/product-name-details';
import { Notfound } from './notfound/notfound';

export const routes: Routes = [
  { path: '', component: Home },
  { path: 'employees', component: Employees },
  { path: 'employees/:id', component: EmployeeDetails },
  { path: 'products', component: Products },
  { path: 'products/:id', component: ProductDetails },
  { path: 'product-catalog', component: ProductCatalog },
  { path: 'product-details/:id/:name', component: ProductNameDetails },
  { path: 'about', component: About },
  { path: '**', component: Notfound }
];
