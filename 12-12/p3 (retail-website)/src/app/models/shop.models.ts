export interface Product {
  id: number;
  name: string;
  brand: string;
  category: string;
  price: number;
  mrp: number;
  rating: number;
  reviews: number;
  stock: number;
  thumbnail: string;
  images: string[];
  highlights: string[];
  description: string;
  tags: string[];
}

export interface Category {
  slug: string;
  name: string;
}

export interface CartItem {
  productId: number;
  qty: number;
}

export interface CartLine extends CartItem {
  product: Product;
  lineTotal: number;
}

export interface Order {
  id: string;
  date: Date;
  lines: CartLine[];
  total: number;
  method: string;
  paidWith: string;
}

export type SortKey = 'featured' | 'price-asc' | 'price-desc' | 'rating' | 'newest';
