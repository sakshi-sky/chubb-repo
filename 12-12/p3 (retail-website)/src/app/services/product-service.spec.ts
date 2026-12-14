import { TestBed } from '@angular/core/testing';
import { ProductService } from './product-service';

describe('ProductService', () => {
  let service: ProductService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(ProductService);
  });

  it('should find a product by id', () => {
    expect(service.byId(123)?.name).toBe('iPhone 13 Pro');
    expect(service.byId(9999)).toBeUndefined();
  });

  it('should match plural words, so "shoes" finds the footwear', () => {
    const found = service.search('shoes', 'all', 'featured');
    expect(found.length).toBeGreaterThan(0);
    expect(found.every(p => p.category === 'footwear')).toBe(true);
  });

  it('should find phones for "phone", "phones" and "smartphone"', () => {
    const phone = service.search('phone', 'all', 'featured').map(p => p.id).sort();
    expect(phone.length).toBeGreaterThan(0);
    expect(service.search('phones', 'all', 'featured').map(p => p.id).sort()).toEqual(phone);
    const smart = service.search('smartphone', 'all', 'featured').map(p => p.id);
    expect(smart.length).toBeGreaterThan(0);
    expect(smart.every(id => phone.includes(id))).toBe(true);
    expect(phone).toContain(123); // iPhone 13 Pro
  });

  it('should keep "phone" and "headphones" apart', () => {
    const phones = service.search('phone', 'all', 'featured');
    expect(phones.some(p => p.name.toLowerCase().includes('headphone'))).toBe(false);
  });

  it('should need every word to match', () => {
    const results = service.search('apple watch', 'all', 'featured');
    expect(results.length).toBeGreaterThan(0);
    expect(results.every(p => p.name.toLowerCase().includes('apple') || p.brand === 'Apple')).toBe(true);
    expect(service.search('apple banana', 'all', 'featured')).toEqual([]);
  });

  it('should stay inside the selected category', () => {
    const all = service.search('', 'watches', 'featured');
    expect(all.length).toBe(8);
    expect(all.every(p => p.category === 'watches')).toBe(true);
    expect(service.search('phone', 'watches', 'featured')).toEqual([]);
  });

  it('should sort by price', () => {
    const asc = service.search('', 'all', 'price-asc').map(p => p.price);
    const desc = service.search('', 'all', 'price-desc').map(p => p.price);
    expect(asc).toEqual([...asc].sort((a, b) => a - b));
    expect(desc).toEqual([...desc].sort((a, b) => b - a));
  });

  it('should return nothing for words that match no product', () => {
    expect(service.search('zzzz', 'all', 'featured')).toEqual([]);
  });

  it('should suggest product names while typing', () => {
    const list = service.suggest('mac', 'all');
    expect(list.length).toBeGreaterThan(0);
    expect(list[0].toLowerCase()).toContain('mac');
    expect(service.suggest('', 'all')).toEqual([]);
  });

  it('should work out the discount percentage', () => {
    const p = service.byId(123)!;
    expect(service.discount(p)).toBe(Math.round(((p.mrp - p.price) / p.mrp) * 100));
    expect(service.discount(p)).toBeGreaterThan(0);
  });
});
