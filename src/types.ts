export interface Product {
  id: string;
  name: string;
  price: number;
  image: string;
  category: 'figures' | 'plushies' | 'games';
  badge?: string;
  badgeType?: 'new' | 'hot' | 'limited';
  description?: string;
  rating?: number;
  originalPrice?: number;
}

export interface CartItem extends Product {
  quantity: number;
}
