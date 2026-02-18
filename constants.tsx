
import { Product, Review } from './types';

const MOCK_REVIEWS: Review[] = [
  { id: 'r1', user: 'Amaka O.', rating: 5, comment: 'Best purchase ever! So comfortable.', date: '2 days ago' },
  { id: 'r2', user: 'Tunde W.', rating: 4, comment: 'Good quality for the price. Fast delivery.', date: '1 week ago' },
  { id: 'r3', user: 'Blessing E.', rating: 5, comment: 'Looks exactly like the picture. Love it!', date: '3 days ago' },
];

export const CATEGORIES = [
  { name: 'All', icon: '👟' },
  { name: 'Sneakers', icon: '👟' },
  { name: 'Heels', icon: '👠' },
  { name: 'Boots', icon: '👢' },
  { name: 'Flats', icon: '🥿' },
  { name: 'Sandals', icon: '👡' },
];

export const PRODUCTS: Product[] = [
  {
    id: '1',
    name: 'Air Max Stella White',
    price: 45000,
    originalPrice: 110000,
    category: 'Sneakers',
    image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?q=80&w=600&h=600&fit=crop',
    images: [
      'https://images.unsplash.com/photo-1542291026-7eec264c27ff?q=80&w=600&h=600&fit=crop',
      'https://images.unsplash.com/photo-1600185365483-26d7a4cc7519?q=80&w=600&h=600&fit=crop',
      'https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?q=80&w=600&h=600&fit=crop'
    ],
    rating: 4.8,
    reviews: 1240,
    reviewsList: MOCK_REVIEWS,
    soldCount: '5.2k+',
    discount: 58,
    description: 'Ultra-comfortable performance sneakers designed for everyday wear. Features breathable mesh and advanced cushioning.',
    isFlashSale: true,
  },
  {
    id: '2',
    name: 'Midnight Velvet Heels',
    price: 28000,
    originalPrice: 75000,
    category: 'Heels',
    image: 'https://images.unsplash.com/photo-1543163521-1bf539c55dd2?q=80&w=600&h=600&fit=crop',
    images: [
      'https://images.unsplash.com/photo-1543163521-1bf539c55dd2?q=80&w=600&h=600&fit=crop',
      'https://images.unsplash.com/photo-1596702994230-a925928bc3a6?q=80&w=600&h=600&fit=crop'
    ],
    rating: 4.9,
    reviews: 890,
    reviewsList: MOCK_REVIEWS,
    soldCount: '2k+',
    discount: 60,
    description: 'Stunning velvet finish with a comfortable 4-inch heel. Perfect for evening galas and formal events.',
  },
  {
    id: '3',
    name: 'Urban Explorer Boots',
    price: 65000,
    originalPrice: 130000,
    category: 'Boots',
    image: 'https://images.unsplash.com/photo-1608256246200-53e635b5b65f?q=80&w=600&h=600&fit=crop',
    images: [
      'https://images.unsplash.com/photo-1608256246200-53e635b5b65f?q=80&w=600&h=600&fit=crop',
      'https://images.unsplash.com/photo-1520639889313-7272a74b1c73?q=80&w=600&h=600&fit=crop'
    ],
    rating: 4.7,
    reviews: 450,
    reviewsList: MOCK_REVIEWS,
    soldCount: '800+',
    discount: 50,
    description: 'Durable leather boots with slip-resistant soles. Designed for all-weather exploration and style.',
    isFlashSale: true,
  },
  {
    id: '4',
    name: 'Classic Pink Ballerinas',
    price: 15000,
    originalPrice: 35000,
    category: 'Flats',
    image: 'https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?q=80&w=600&h=600&fit=crop',
    rating: 4.5,
    reviews: 2300,
    soldCount: '10k+',
    discount: 57,
    description: 'Sweet and simple flats for your daily commute. Lightweight and easy to pack.',
  },
  {
    id: '5',
    name: 'Golden Glow Sandals',
    price: 18500,
    originalPrice: 55000,
    category: 'Sandals',
    image: 'https://images.unsplash.com/photo-1603808033192-082d6919d3e1?q=80&w=600&h=600&fit=crop',
    rating: 4.6,
    reviews: 670,
    soldCount: '1.5k+',
    discount: 66,
    description: 'Breathable summer sandals with metallic strap details. Soft footbed for all-day comfort.',
  }
];
