import { Component, DestroyRef, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Product } from '../models/shop.models';
import { CartService } from '../services/cart-service';
import { ProductService } from '../services/product-service';
import { ProductCard } from '../product-card/product-card';

interface Slide {
  heading: string;
  text: string;
  category: string;
  productId: number;
  bg: string;
  ink: string;
}

interface CategoryCard {
  title: string;
  category: string;
  items: Product[];
}

@Component({
  selector: 'app-home',
  imports: [RouterLink, ProductCard],
  templateUrl: './home.html',
  styleUrl: './home.css'
})
export class Home {

  products = inject(ProductService);
  cart = inject(CartService);

  slides: Slide[] = [
    { heading: 'Upgrade to a new smartphone', text: 'Great prices on phones from Apple, Samsung, Oppo, Realme and Vivo',
      category: 'mobiles', productId: 123, bg: '#cddbe8', ink: '#13293d' },
    { heading: 'Work and study from anywhere', text: 'Laptops and tablets from the brands you know',
      category: 'computers', productId: 78, bg: '#e4dccd', ink: '#2e2a22' },
    { heading: 'Watches for every occasion', text: 'Classic dress watches and everyday wear, now with free delivery',
      category: 'watches', productId: 94, bg: '#d3e0d6', ink: '#1d3326' }
  ];

  current = signal(0);

  topCards: CategoryCard[] = [
    { title: 'Phones for every budget', category: 'mobiles', items: this.products.inCategory('mobiles', 4) },
    { title: 'Laptops and tablets', category: 'computers', items: this.products.inCategory('computers', 4) },
    { title: 'Watches for every wrist', category: 'watches', items: this.products.inCategory('watches', 4) },
    { title: 'Freshen up your home', category: 'home', items: this.products.inCategory('home', 4) }
  ];

  moreCards: CategoryCard[] = [
    { title: 'Shoes for walks and runs', category: 'footwear', items: this.products.inCategory('footwear', 4) },
    { title: 'Everyday clothing', category: 'clothing', items: this.products.inCategory('clothing', 4) },
    { title: 'Bags and eyewear', category: 'fashion', items: this.products.inCategory('fashion', 4) },
    { title: 'Beauty and fragrance', category: 'beauty', items: this.products.inCategory('beauty', 4) }
  ];

  deals = this.products.topDeals(5);
  bestSellers = this.products.bestSellers(5);

  constructor() {
    const timer = setInterval(() => this.next(), 5000);
    inject(DestroyRef).onDestroy(() => clearInterval(timer));
  }

  next() {
    this.current.update(i => (i + 1) % this.slides.length);
  }

  go(index: number) {
    this.current.set(index);
  }

  slideImage(s: Slide): string {
    return this.products.byId(s.productId)?.images[0] ?? '';
  }

  addToCart(product: Product) {
    this.cart.add(product);
  }
}
