import { Service } from '@angular/core';
import { CATEGORIES, PRODUCTS } from '../data/products.data';
import { Category, Product, SortKey } from '../models/shop.models';

@Service()
export class ProductService {

  readonly categories: Category[] = CATEGORIES;
  readonly products: Product[] = PRODUCTS;

  // Delivery date shown on every product card
  readonly deliveryDate = new Date(Date.now() + 3 * 24 * 60 * 60 * 1000);

  byId(id: number): Product | undefined {
    return this.products.find(p => p.id === id);
  }

  categoryName(slug: string): string {
    return this.categories.find(c => c.slug === slug)?.name ?? 'All';
  }

  discount(p: Product): number {
    return Math.round(((p.mrp - p.price) / p.mrp) * 100);
  }

  // Featured order: well rated products with many reviews first
  private popularity(p: Product): number {
    return p.rating * Math.log10(p.reviews + 10);
  }

  // "shoes" -> "shoe", "watches" -> "watch", "batteries" -> "battery"
  private stem(word: string): string {
    if (word.length > 4 && word.endsWith('ies')) return word.slice(0, -3) + 'y';
    if (/(ches|shes|sses|xes)$/.test(word)) return word.slice(0, -2);
    if (word.length > 3 && word.endsWith('s') && !word.endsWith('ss')) return word.slice(0, -1);
    return word;
  }

  private tokens(query: string): string[] {
    return query
      .toLowerCase()
      .split(/[^a-z0-9]+/)
      .filter(t => t.length > 0)
      .map(t => this.stem(t));
  }

  private words(text: string): string[] {
    return text.toLowerCase().split(/[^a-z0-9]+/).filter(w => w.length > 0);
  }

  // How well does this product match the words typed? 0 means no match.
  // A typed word matches when it is the start of a word in the name, brand, tags or category,
  // so "phone" finds phones but not "headphones".
  private score(p: Product, tokens: string[]): number {
    const name = this.words(p.name);
    const brand = this.words(p.brand);
    const tags = p.tags.flatMap(t => this.words(t));
    const category = this.words(this.categoryName(p.category));

    let total = 0;
    for (const t of tokens) {
      let s = 0;
      if (name.some(w => w.startsWith(t))) s += 4;
      if (brand.some(w => w.startsWith(t))) s += 2;
      if (tags.some(w => w.startsWith(t))) s += 2;
      if (category.some(w => w.startsWith(t))) s += 1;
      if (s === 0) return 0; // every word must match something, like a real store
      total += s;
    }
    return total;
  }

  search(query: string, category: string, sort: SortKey): Product[] {
    const tokens = this.tokens(query);
    let list = this.products.filter(p => category === 'all' || !category || p.category === category);

    let scores = new Map<number, number>();
    if (tokens.length > 0) {
      list = list.filter(p => {
        const s = this.score(p, tokens);
        scores.set(p.id, s);
        return s > 0;
      });
    }

    const relevance = (p: Product) => (scores.get(p.id) ?? 0) * 100 + this.popularity(p);

    switch (sort) {
      case 'price-asc':  return [...list].sort((a, b) => a.price - b.price);
      case 'price-desc': return [...list].sort((a, b) => b.price - a.price);
      case 'rating':     return [...list].sort((a, b) => b.rating - a.rating || b.reviews - a.reviews);
      case 'newest':     return [...list].sort((a, b) => b.id - a.id);
      default:           return [...list].sort((a, b) => relevance(b) - relevance(a));
    }
  }

  // Auto-complete lines shown under the search box while typing:
  // names that contain the typed text come first, then the other matches
  suggest(query: string, category: string): string[] {
    const q = query.trim().toLowerCase();
    if (q.length < 1) return [];
    const names = this.search(q, category, 'featured').map(p => p.name);
    const direct = names.filter(n => n.toLowerCase().includes(q));
    const rest = names.filter(n => !n.toLowerCase().includes(q));
    return [...direct, ...rest].slice(0, 7);
  }

  related(p: Product, count = 4): Product[] {
    return this.products
      .filter(x => x.category === p.category && x.id !== p.id)
      .sort((a, b) => this.popularity(b) - this.popularity(a))
      .slice(0, count);
  }

  topDeals(count: number): Product[] {
    return [...this.products].sort((a, b) => this.discount(b) - this.discount(a)).slice(0, count);
  }

  bestSellers(count: number): Product[] {
    return [...this.products].sort((a, b) => this.popularity(b) - this.popularity(a)).slice(0, count);
  }

  inCategory(slug: string, count: number): Product[] {
    return this.search('', slug, 'featured').slice(0, count);
  }
}
