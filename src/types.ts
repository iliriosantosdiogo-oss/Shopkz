export interface Product {
  id: string;
  name: string;
  description: string;
  price: number; // in Kwanza
  category: string;
  imageUrl: string;
  originalImageUrl?: string;
  isPromo: boolean;
  promoPrice?: number;
  aiSuggestedPrice?: number;
  aiSuggestedDescription?: string;
}

export interface StoreTheme {
  primaryColor: string; // Hex color strings
  secondaryColor: string;
  backgroundColor: string;
  textColor: string;
  fontFamily: 'font-sans' | 'font-mono' | 'font-serif';
  themeType: 'moda' | 'perfumes' | 'eletronicos' | 'comida' | 'cosmeticos' | 'streetwear' | 'afroluxury';
  glassmorphism: boolean;
}

export interface Store {
  id: string;
  slug: string; // e.g. "samakaka-luxo"
  name: string;
  description: string;
  whatsappNumber: string; // Angolan number (+244)
  logoUrl?: string;
  bannerUrl?: string;
  theme: StoreTheme;
  products: Product[];
  ownerId: string;
  createdAt: string;
  tagline: string;
  isPremium: boolean;
  customDomain?: string;
}

export interface Analytics {
  visits: number;
  productsSold: number;
  whatsappClicks: number;
  revenue: number;
  popularProducts: Array<{ productId: string; clicks: number }>;
}

export interface UserSession {
  userId: string;
  email: string;
  storeId?: string;
  isLoggedIn: boolean;
}
