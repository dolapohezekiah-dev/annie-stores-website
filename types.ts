
export interface Review {
  id: string;
  user: string;
  rating: number;
  comment: string;
  date: string;
}

export interface Product {
  id: string;
  name: string;
  price: number;
  originalPrice: number;
  category: 'Sneakers' | 'Heels' | 'Boots' | 'Flats' | 'Sandals';
  image: string;
  images?: string[]; // Additional product images
  rating: number;
  reviews: number;
  reviewsList?: Review[];
  soldCount: string;
  discount: number;
  description: string;
  isFlashSale?: boolean;
}

export interface CartItem extends Product {
  quantity: number;
  selectedSize: string;
}

export interface ChatMessage {
  role: 'user' | 'model';
  content: string;
}
