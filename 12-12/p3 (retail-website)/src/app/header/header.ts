import { Component, computed, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { NavigationEnd, Router, RouterLink, RouterLinkActive } from '@angular/router';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { filter } from 'rxjs';
import { CartService } from '../services/cart-service';
import { ProductService } from '../services/product-service';

@Component({
  selector: 'app-header',
  imports: [FormsModule, RouterLink, RouterLinkActive],
  templateUrl: './header.html',
  styleUrl: './header.css'
})
export class Header {

  cart = inject(CartService);
  products = inject(ProductService);
  private router = inject(Router);

  query = signal('');
  category = signal('all');
  open = signal(false);
  active = signal(-1);

  // lines shown under the search box while typing
  suggestions = computed(() => this.products.suggest(this.query(), this.category()));

  constructor() {
    // keep the search box in step with the address bar, e.g. /products?q=phone
    this.router.events
      .pipe(filter(e => e instanceof NavigationEnd), takeUntilDestroyed())
      .subscribe(() => {
        const tree = this.router.parseUrl(this.router.url);
        const onProducts = tree.root.children['primary']?.segments[0]?.path === 'products'
          && tree.root.children['primary'].segments.length === 1;
        this.query.set(onProducts ? (tree.queryParams['q'] ?? '') : '');
        this.category.set(onProducts ? (tree.queryParams['category'] ?? 'all') : 'all');
        this.open.set(false);
        this.cart.lastAdded.set(null);
      });
  }

  search(text = this.query()) {
    const q = text.trim();
    this.open.set(false);
    this.active.set(-1);
    this.router.navigate(['/products'], {
      queryParams: {
        q: q || null,
        category: this.category() === 'all' ? null : this.category()
      }
    });
  }

  pick(text: string) {
    this.query.set(text);
    this.search(text);
  }

  onKey(event: KeyboardEvent) {
    const list = this.suggestions();
    if (event.key === 'ArrowDown' && list.length) {
      event.preventDefault();
      this.open.set(true);
      this.active.set((this.active() + 1) % list.length);
    } else if (event.key === 'ArrowUp' && list.length) {
      event.preventDefault();
      this.active.set((this.active() - 1 + list.length) % list.length);
    } else if (event.key === 'Escape') {
      this.open.set(false);
    } else if (event.key === 'Enter' && this.active() >= 0 && list[this.active()]) {
      event.preventDefault();
      this.pick(list[this.active()]);
    }
  }

  onType() {
    this.open.set(true);
    this.active.set(-1);
  }
}
