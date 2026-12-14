import { Component, inject, input, output } from '@angular/core';
import { CurrencyPipe, DatePipe } from '@angular/common';
import { RouterLink } from '@angular/router';
import { Product } from '../models/shop.models';
import { ProductService } from '../services/product-service';
import { Rating } from '../rating/rating';

@Component({
  selector: 'app-product-card',
  imports: [RouterLink, CurrencyPipe, DatePipe, Rating],
  templateUrl: './product-card.html',
  styleUrl: './product-card.css'
})
export class ProductCard {

  products = inject(ProductService);

  // data coming in from the parent
  product = input.required<Product>();

  // event going out to the parent
  addToCart = output<Product>();

  onAdd() {
    this.addToCart.emit(this.product());
  }
}
