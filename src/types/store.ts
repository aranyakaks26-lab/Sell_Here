export type Category = 'Women' | 'Men' | 'Kids';

export type GarmentArt =
  | 'kurta-set'
  | 'saree'
  | 'coord'
  | 'dupatta-set'
  | 'nehru-jacket'
  | 'linen-shirt'
  | 'trousers'
  | 'men-kurta'
  | 'kids-kurta'
  | 'frock'
  | 'kids-vest'
  | 'lehenga';

export interface ProductColor {
  name: string;
  hex: string;
}

export interface ProductImage {
  src?: string;
  alt: string;
  focus?: string;
  kind: 'photo' | 'illustration';
  artType?: GarmentArt;
  swatchHex?: string;
  caption?: string;
}

export interface Product {
  id: string;
  slug: string;
  name: string;
  category: Category;
  price: number;
  compareAtPrice?: number;
  shortDescription: string;
  description: string;
  fabric: string;
  care: string;
  fit: string;
  origin: string;
  sizes: string[];
  colors: ProductColor[];
  featured: boolean;
  newArrival: boolean;
  inStock: boolean;
  addedAt: string;
  images: ProductImage[];
}

export interface CartItem {
  productId: string;
  size: string;
  color: string;
  quantity: number;
}

export interface CheckoutDetails {
  fullName: string;
  phone: string;
  address: string;
  city: string;
  state: string;
  pincode: string;
  notes?: string;
}

export type SortOption = 'featured' | 'price-asc' | 'price-desc' | 'newest';
