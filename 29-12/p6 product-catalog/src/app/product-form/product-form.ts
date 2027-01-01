import { Component, inject, signal } from '@angular/core';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Observable } from 'rxjs';
import { ProductService } from '../product-service';

@Component({
  imports: [ReactiveFormsModule, RouterLink],
  selector: 'app-product-form',
  styleUrl: './product-form.css',
  templateUrl: './product-form.html',
})
export class ProductForm {

  private fb = inject(FormBuilder);
  private route = inject(ActivatedRoute);
  private router = inject(Router);
  private productService = inject(ProductService);

  // set when the route is /products/:id/edit, empty when the route is /products/new
  productId = signal<number | null>(null);
  isEdit = signal(false);
  loadFailed = signal(false);
  loading = signal(false);
  saving = signal(false);
  errorMessage = signal('');

  productForm = this.fb.nonNullable.group({
    title: ['', [Validators.required, Validators.maxLength(200)]],
    description: [''],
    category: ['', [Validators.required, Validators.maxLength(100)]],
    price: [0, [Validators.required, Validators.min(0.01)]],
    stock: [0, [Validators.required, Validators.min(0), Validators.pattern(/^\d+$/)]],
    thumbnail: ['', [Validators.required, Validators.pattern(/^https?:\/\/\S+$/)]],
  });

  constructor() {
    const idText = this.route.snapshot.paramMap.get('id');

    if (idText !== null) {
      this.isEdit.set(true);
      const id = Number(idText);

      if (!Number.isInteger(id) || id <= 0) {
        this.loadFailed.set(true);
        this.errorMessage.set('Product not found. The ID may be wrong or the product may have been deleted.');
        return;
      }

      this.productId.set(id);
      this.loadProduct(id);
    }
  }

  private loadProduct(id: number) {
    this.loading.set(true);

    this.productService.getProduct(id).subscribe({
      next: product => {
        this.productForm.patchValue(product);
        this.loading.set(false);
      },
      error: err => {
        console.log('API Error:', err);
        this.loadFailed.set(true);
        this.loading.set(false);
        if (err.status === 404) {
          this.errorMessage.set('Product not found. The ID may be wrong or the product may have been deleted.');
        } else {
          this.errorMessage.set('Could not load the product. Check that ProductAPI is running.');
        }
      }
    });
  }

  // shows an error under a field after the user has touched it
  hasError(name: string, error: string) {
    const control = this.productForm.get(name);
    return !!control && control.touched && control.hasError(error);
  }

  save() {
    if (this.productForm.invalid) {
      this.productForm.markAllAsTouched();
      return;
    }

    this.saving.set(true);
    this.errorMessage.set('');

    const values = this.productForm.getRawValue();
    const id = this.productId();

    const request: Observable<unknown> = id === null
      ? this.productService.addProduct(values)
      : this.productService.updateProduct({ id, ...values });

    request.subscribe({
      next: () => this.router.navigate(['/products']),
      error: err => {
        console.log('API Error:', err);
        this.saving.set(false);
        if (err.status === 404) {
          this.errorMessage.set('Product not found. It may have been deleted.');
        } else if (err.status === 400) {
          this.errorMessage.set('The API rejected the data. Check every field and try again.');
        } else {
          this.errorMessage.set('Could not save the product. Check that ProductAPI is running.');
        }
      }
    });
  }

}
