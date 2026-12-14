import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ProductService } from '../services/product-service';

@Component({
  selector: 'app-footer',
  imports: [RouterLink],
  templateUrl: './footer.html',
  styleUrl: './footer.css'
})
export class Footer {

  products = inject(ProductService);

  year = new Date().getFullYear();

  backToTop() {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }
}
