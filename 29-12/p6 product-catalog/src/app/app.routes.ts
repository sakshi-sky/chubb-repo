import { Routes } from '@angular/router';
import { Products } from './products/products';
import { ProductDetails } from './product-details/product-details';
import { ProductForm } from './product-form/product-form';
import { PageNotFound } from './page-not-found/page-not-found';

export const routes: Routes = [
  { path: 'products', component: Products },
  // "new" must come before ":id", otherwise "new" would be read as an id
  { path: 'products/new', component: ProductForm },
  { path: 'products/:id', component: ProductDetails },
  { path: 'products/:id/edit', component: ProductForm },
  { path: '', redirectTo: '/products', pathMatch: 'full' },
  { path: '**', component: PageNotFound },
];
