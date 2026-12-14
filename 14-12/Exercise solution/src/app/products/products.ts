import { Component } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-products',
  styleUrl: './products.css',
  templateUrl: './products.html',
})
export class Products {
  products = [
    { id: 101, name: 'Laptop', stock: 10 },
    { id: 102, name: 'Mouse', stock: 0 },
    { id: 103, name: 'Keyboard', stock: 3 },
    { id: 104, name: 'Monitor', stock: 15 }
  ];
}
