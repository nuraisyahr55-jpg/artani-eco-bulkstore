export type ProductCategory = 'tisane' | 'tea' | 'fruits';

export interface IngredientThumbnail {
  name: string;
  role: string;
  image: string;
}

export interface Product {
  id: string; // SKU code, e.g. 'TSN-ROS-015'
  name: string;
  category: ProductCategory;
  categoryLabel: string;
  weightGrams: number;
  weightLabel: string;
  price: number;
  formattedPrice: string;
  image: string;
  description: string;
  tastingNotes: string[];
  ingredients: string[];
  ingredientThumbnails?: IngredientThumbnail[];
  inStock: boolean;
  rating: number;
  reviewCount: number;
  isBestSeller?: boolean;
  isSignature?: boolean;
  relatedSku?: string; // e.g. for 15g/30g variant pairing
  variants?: {
    weightGrams: number;
    weightLabel: string;
    sku: string;
    price: number;
    inStock: boolean;
  }[];
}

export interface CartItem {
  product: Product;
  quantity: number;
  selectedWeightGrams: number;
  selectedSku: string;
  unitPrice: number;
}

export type ViewType = 'home' | 'shop' | 'product-detail' | 'cart' | 'checkout' | 'about' | 'promo';

export interface CheckoutForm {
  fullName: string;
  phone: string;
  email?: string;
  district: string;
  address: string;
  notes: string;
  paymentMethod: 'qris' | 'ewallet' | 'bank_transfer';
}
