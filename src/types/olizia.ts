export type Locale = 'en' | 'fr' | 'ar';
export type Currency = 'EUR' | 'USD' | 'GBP' | 'TND';
export type ViewRoute = 'home' | 'collection' | 'product' | 'distribution' | 'admin' | 'track';

export interface LocalizedText {
  en: string;
  fr: string;
  ar: string;
}

export interface Product {
  id: string;
  sku: string;
  slug: string;
  volumeLabel: string; // Printed on 3D bottle texture e.g. '1L · 34 FL.OZ.'
  volumeMl: number;
  name: LocalizedText;
  category: 'signature' | 'reserve' | 'tasting' | 'gift';
  shortDesc: LocalizedText;
  description: LocalizedText;
  priceEur: number; // Base currency EUR (editable in Admin)
  stock: number;
  available: boolean;
  image: string;
  origin: LocalizedText;
  oliveVariety: string; // Empty string if pending verification
  harvestSeason: string; // Empty string if pending verification
  extractionMethod: LocalizedText;
  packaging: LocalizedText;
  nutritionNote: LocalizedText;
}

export interface CartItem {
  productId: string;
  quantity: number;
}

export interface OrderRecord {
  id: string;
  createdAt: string;
  status: 'pending_confirmation' | 'confirmed' | 'preparing' | 'shipped' | 'delivered';
  customerName: string;
  email: string;
  phone: string;
  country: string;
  city: string;
  address: string;
  currency: Currency;
  subtotal: number;
  shippingNote: string;
  items: { productId: string; name: string; volume: string; qty: number; unitPrice: number }[];
  paymentMethod: string;
}

export interface B2BInquiry {
  id: string;
  createdAt: string;
  companyName: string;
  contactPerson: string;
  country: string;
  email: string;
  phone: string;
  businessType: string;
  estimatedQuantity: string;
  message: string;
  status: 'new' | 'reviewed' | 'proposal_sent';
}

export interface CustomerReview {
  id: string;
  author: string;
  location: string;
  role: string;
  rating: number;
  comment: LocalizedText;
  verified: boolean;
  published: boolean;
  createdAt: string;
}

export interface ShippingZone {
  id: string;
  region: string;
  configured: boolean;
  estimatedDays: string;
  flatRateEur: number | null;
}

export interface PaymentGatewayConfig {
  id: string;
  label: string;
  configured: boolean;
  note: string;
}

export interface StoreContent {
  foundingYear: string;
  productionRegion: string;
  oliveVarieties: string;
  contactEmail: string;
  whatsappNumber: string;
  instagramHandle: string;
  catalogPdfUrl: string;
  profilePdfUrl: string;
  announcementBanner: LocalizedText;
  showAnnouncement: boolean;
}
