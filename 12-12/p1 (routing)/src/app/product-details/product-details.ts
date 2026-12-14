import { Component, inject } from '@angular/core';
import { CurrencyPipe } from '@angular/common';
import { ActivatedRoute, Router } from '@angular/router';

@Component({
  selector: 'app-product-details',
  imports: [CurrencyPipe],
  templateUrl: './product-details.html',
  styleUrl: './product-details.css'
})
export class ProductDetails {

  activatedRoute = inject(ActivatedRoute);

  router = inject(Router); // Dep Injection

  productId = this.activatedRoute.snapshot.paramMap.get('id');

  products = [
    { id: 101, name: 'Laptop', price: 55000 },
    { id: 102, name: 'Smartphone', price: 25000 },
    { id: 103, name: 'Monitor', price: 12000 },
    { id: 104, name: 'Keyboard', price: 1500 },
    { id: 105, name: 'Mouse', price: 800 }
  ];

  product = this.products.find(p => p.id === Number(this.productId));

  goBack() {
    this.router.navigate(['/products']);
  }

}
