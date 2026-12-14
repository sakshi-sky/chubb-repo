import { Component, computed, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { Product, SortKey } from '../models/shop.models';
import { CartService } from '../services/cart-service';
import { ProductService } from '../services/product-service';
import { ProductCard } from '../product-card/product-card';

@Component({
  selector: 'app-products',
  imports: [RouterLink, ProductCard],
  templateUrl: './products.html',
  styleUrl: './products.css'
})
export class Products {

  private route = inject(ActivatedRoute);
  private router = inject(Router);
  private service = inject(ProductService);
  private cart = inject(CartService);

  readonly pageSize = 12;

  readonly sorts: { value: SortKey; label: string }[] = [
    { value: 'featured', label: 'Featured' },
    { value: 'price-asc', label: 'Price: Low to High' },
    { value: 'price-desc', label: 'Price: High to Low' },
    { value: 'rating', label: 'Avg. Customer Review' },
    { value: 'newest', label: 'Newest Arrivals' }
  ];

  // everything on this page is driven by the address bar: /products?q=phone&category=mobiles&sort=rating&page=2
  private params = toSignal(this.route.queryParamMap, { initialValue: this.route.snapshot.queryParamMap });

  q = computed(() => this.params().get('q') ?? '');
  category = computed(() => this.params().get('category') ?? 'all');
  sort = computed(() => (this.params().get('sort') ?? 'featured') as SortKey);
  page = computed(() => Math.max(1, Number(this.params().get('page') ?? 1) || 1));

  categoryName = computed(() => this.service.categoryName(this.category()));

  results = computed(() => this.service.search(this.q(), this.category(), this.sort()));
  totalPages = computed(() => Math.max(1, Math.ceil(this.results().length / this.pageSize)));
  currentPage = computed(() => Math.min(this.page(), this.totalPages()));
  pageItems = computed(() => {
    const start = (this.currentPage() - 1) * this.pageSize;
    return this.results().slice(start, start + this.pageSize);
  });
  pageNumbers = computed(() => Array.from({ length: this.totalPages() }, (_, i) => i + 1));

  from = computed(() => (this.results().length === 0 ? 0 : (this.currentPage() - 1) * this.pageSize + 1));
  to = computed(() => Math.min(this.currentPage() * this.pageSize, this.results().length));

  categories = this.service.categories;

  changeSort(value: string) {
    this.go({ sort: value === 'featured' ? null : value, page: null });
  }

  goToPage(n: number) {
    this.go({ page: n === 1 ? null : n });
  }

  private go(queryParams: Record<string, string | number | null>) {
    this.router.navigate([], { relativeTo: this.route, queryParams, queryParamsHandling: 'merge' });
  }

  addToCart(product: Product) {
    this.cart.add(product);
  }
}
