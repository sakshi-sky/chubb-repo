import { Component, inject } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';

@Component({
  selector: 'app-product-name-details',
  imports: [],
  templateUrl: './product-name-details.html',
  styleUrl: './product-name-details.css'
})
export class ProductNameDetails {

  route = inject(ActivatedRoute);
  router = inject(Router);

  productId = this.route.snapshot.paramMap.get('id');
  productName = this.route.snapshot.paramMap.get('name');

  products = [
    { id: 101, name: 'Laptop' },
    { id: 102, name: 'Smartphone' },
    { id: 103, name: 'Monitor' },
    { id: 104, name: 'Keyboard' },
    { id: 105, name: 'Mouse' }
  ];

  product = this.products.find(
    p => p.id === Number(this.productId)
  );

  goBack() {
    this.router.navigate(['/products']);
  }

}
