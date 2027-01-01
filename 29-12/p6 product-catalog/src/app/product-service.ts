import { Service, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';

// Same fields as the Product returned by the API
export interface Product {
  id: number;
  title: string;
  description: string;
  category: string;
  price: number;
  stock: number;
  thumbnail: string;
}

@Service()
export class ProductService {

  private http = inject(HttpClient);

  // the actual URL of ProductAPI
  private apiUrl = 'http://localhost:5300/api/products';

  getProducts() {
    return this.http.get<Product[]>(this.apiUrl);
  }

  getProduct(id: number) {
    return this.http.get<Product>(`${this.apiUrl}/${id}`);
  }

  // no id is sent, SQL Server generates it
  addProduct(product: Omit<Product, 'id'>) {
    return this.http.post<Product>(this.apiUrl, product);
  }

  updateProduct(product: Product) {
    return this.http.put<void>(`${this.apiUrl}/${product.id}`, product);
  }

  deleteProduct(id: number) {
    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }

}
