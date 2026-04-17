import { Product } from "@/types";
import { slugify } from "./utils";

export const products: Product[] = [
  {
    id: "1",
    slug: slugify("Barcelona Home 2024/25"),
    name: "Barcelona Home 2024/25",
    team: "Barcelona",
    season: "2024/25",
    price: 89.99,
    originalPrice: 120,
    category: "La Liga",
    description:
      "The iconic blaugrana stripes, reimagined for 2024/25. Engineered with Dri-FIT ADV technology for elite on-pitch performance.",
    sizes: ["XS", "S", "M", "L", "XL", "XXL"],
    colors: ["Blue/Red"],
    images: [
      "https://images.unsplash.com/photo-1551698618-1dfe5d97d256?w=800&q=80",
      "https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?w=800&q=80",
    ],
    badge: "SALE",
    rating: 4.8,
    reviewCount: 124,
    reviews: [
      {
        id: "r1",
        author: "James T.",
        rating: 5,
        date: "2024-10-12",
        body: "Incredible quality. Runs true to size and feels premium.",
      },
      {
        id: "r2",
        author: "Sofia M.",
        rating: 4,
        date: "2024-09-28",
        body: "Love the design. Slightly lighter fabric than expected but great overall.",
      },
    ],
  },
  {
    id: "2",
    slug: slugify("Atletico Madrid Home 2024/25"),
    name: "Atlético Madrid Home 2024/25",
    team: "Atlético Madrid",
    season: "2024/25",
    price: 84.99,
    category: "La Liga",
    description:
      "The red and white stripes that strike fear across Europe. Match-ready Atlético kit built for warriors.",
    sizes: ["XS", "S", "M", "L", "XL", "XXL"],
    colors: ["Red/White"],
    images: [
      "https://images.unsplash.com/photo-1579952363873-27f3bade9f55?w=800&q=80",
      "https://images.unsplash.com/photo-1611132668717-c4e44b4b5f48?w=800&q=80",
    ],
    rating: 4.7,
    reviewCount: 89,
    reviews: [
      {
        id: "r3",
        author: "Carlos R.",
        rating: 5,
        date: "2024-11-01",
        body: "Perfect fit, love the Atleti badge detail.",
      },
    ],
  },
  {
    id: "3",
    slug: slugify("Paris Saint-Germain Home 2024/25"),
    name: "Paris Saint-Germain Home 2024/25",
    team: "Paris Saint-Germain",
    season: "2024/25",
    price: 94.99,
    originalPrice: 125,
    category: "International",
    description:
      "Paris in a shirt. The PSG home kit blends fashion-forward design with elite performance fabric.",
    sizes: ["XS", "S", "M", "L", "XL", "XXL"],
    colors: ["Navy/Red"],
    images: [
      "https://images.unsplash.com/photo-1543326727-cf6c39e8f84c?w=800&q=80",
      "https://images.unsplash.com/photo-1612872087720-bb876e2e67d1?w=800&q=80",
    ],
    badge: "SALE",
    rating: 4.9,
    reviewCount: 201,
    reviews: [
      {
        id: "r4",
        author: "Lucas P.",
        rating: 5,
        date: "2024-10-20",
        body: "The best-looking PSG kit in years. Fast delivery too.",
      },
    ],
  },
  {
    id: "4",
    slug: slugify("Real Madrid Away 2024/25"),
    name: "Real Madrid Away 2024/25",
    team: "Real Madrid",
    season: "2024/25",
    price: 89.99,
    category: "La Liga",
    description:
      "Los Blancos venture into dark territory. The 2024/25 away kit — bold, modern, unmistakably Madrid.",
    sizes: ["XS", "S", "M", "L", "XL", "XXL"],
    colors: ["Black/Gold"],
    images: [
      "https://images.unsplash.com/photo-1508098682722-e99c43a406b2?w=800&q=80",
      "https://images.unsplash.com/photo-1614632537197-38a17061c2bd?w=800&q=80",
    ],
    badge: "NEW",
    rating: 4.9,
    reviewCount: 312,
    reviews: [
      {
        id: "r5",
        author: "Miguel A.",
        rating: 5,
        date: "2024-11-05",
        body: "Stunning kit. The gold detailing is exceptional.",
      },
    ],
  },
  {
    id: "5",
    slug: slugify("England Home 2024"),
    name: "England Home 2024",
    team: "England",
    season: "2024",
    price: 79.99,
    originalPrice: 110,
    category: "International",
    description:
      "The Three Lions, home. A modern interpretation of England's classic white — worn at Euro 2024.",
    sizes: ["XS", "S", "M", "L", "XL", "XXL"],
    colors: ["White/Navy"],
    images: [
      "https://images.unsplash.com/photo-1560272564-c83b66b1ad12?w=800&q=80",
      "https://images.unsplash.com/photo-1594470117722-de4b9a02ebed?w=800&q=80",
    ],
    badge: "SALE",
    rating: 4.6,
    reviewCount: 178,
    reviews: [
      {
        id: "r6",
        author: "Oliver W.",
        rating: 5,
        date: "2024-07-14",
        body: "Wore this to every England game. Fits brilliantly.",
      },
    ],
  },
  {
    id: "6",
    slug: slugify("Arsenal Home 2024/25"),
    name: "Arsenal Home 2024/25",
    team: "Arsenal",
    season: "2024/25",
    price: 84.99,
    category: "Premier League",
    description:
      "North London in all its glory. The Gunners' home shirt — cannon red, impeccably crafted.",
    sizes: ["XS", "S", "M", "L", "XL", "XXL"],
    colors: ["Red/White"],
    images: [
      "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=800&q=80",
      "https://images.unsplash.com/photo-1574629810360-7efbbe195018?w=800&q=80",
    ],
    badge: "NEW",
    rating: 4.8,
    reviewCount: 95,
    reviews: [
      {
        id: "r7",
        author: "Ethan B.",
        rating: 5,
        date: "2024-09-01",
        body: "Perfect Arsenal kit. Lightweight and comfortable.",
      },
    ],
  },
];

export const categories = ["Premier League", "La Liga", "International"] as const;

export function getProductBySlug(slug: string): Product | undefined {
  return products.find((p) => p.slug === slug);
}

export function getProductsByCategory(category: string): Product[] {
  return products.filter((p) => p.category === category);
}
