export interface Product {
  id: string;
  slug: string;
  name: string;
  team: string;
  season: string;
  price: number;
  originalPrice?: number;
  category: "Premier League" | "La Liga" | "International";
  description: string;
  sizes: string[];
  colors: string[];
  images: string[];
  badge?: string;
  rating: number;
  reviewCount: number;
  reviews: Review[];
}

export interface Review {
  id: string;
  author: string;
  rating: number;
  date: string;
  body: string;
}

export interface CartItem {
  product: Product;
  size: string;
  quantity: number;
}

export interface FilterState {
  category: string[];
  priceRange: [number, number];
  sizes: string[];
}
