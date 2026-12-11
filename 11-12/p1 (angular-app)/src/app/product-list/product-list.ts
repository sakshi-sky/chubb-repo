import { Component, signal } from '@angular/core';

interface Product {
  id: number;
  name: string;
  category: string;
  price: number;
  stock: number;
}

const SAMPLE_PRODUCTS: Product[] = [
  { id: 101, name: 'Laptop', category: 'Electronics', price: 55000, stock: 10 },
  { id: 102, name: 'Smartphone', category: 'Electronics', price: 25000, stock: 3 },
  { id: 103, name: 'Keyboard', category: 'Accessories', price: 1500, stock: 0 },
  { id: 104, name: 'Monitor', category: 'Electronics', price: 12000, stock: 15 },
  { id: 105, name: 'Mouse', category: 'Accessories', price: 800, stock: 2 },
];

@Component({
  imports: [],
  selector: 'app-product-list',
  styleUrl: './product-list.css',
  templateUrl: './product-list.html',
})
export class ProductList {
  products = signal<Product[]>([...SAMPLE_PRODUCTS]);

  // Requirement 6: show / hide products with @if
  showProducts = signal(true);

  // Requirement 10: category picked for the @switch block
  categories = ['Electronics', 'Accessories', 'Furniture'];
  selectedCategory = signal('Electronics');

  toggleProducts() {
    this.showProducts.update((value) => !value);
  }

  // Requirement 7: delete one product
  deleteProduct(id: number) {
    this.products.update((list) => list.filter((product) => product.id !== id));
  }

  // Requirement 8: clear all products
  clearAll() {
    this.products.set([]);
  }

  // Extra: bring the sample data back after deleting
  resetProducts() {
    this.products.set([...SAMPLE_PRODUCTS]);
  }

  selectCategory(category: string) {
    this.selectedCategory.set(category);
  }
}
