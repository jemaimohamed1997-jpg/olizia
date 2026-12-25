import React, { createContext, useContext, useEffect, useState } from 'react';
import {
  INITIAL_CONTENT,
  INITIAL_PAYMENT_GATEWAYS,
  INITIAL_PRODUCTS,
  INITIAL_REVIEWS,
  INITIAL_SHIPPING_ZONES,
} from '../data/defaultData';
import { TRANSLATIONS } from '../data/translations';
import {
  B2BInquiry,
  CartItem,
  Currency,
  CustomerReview,
  Locale,
  OrderRecord,
  PaymentGatewayConfig,
  Product,
  ShippingZone,
  StoreContent,
  ViewRoute,
} from '../types/olizia';

interface PersistedState {
  locale: Locale;
  currency: Currency;
  products: Product[];
  cart: CartItem[];
  orders: OrderRecord[];
  inquiries: B2BInquiry[];
  reviews: CustomerReview[];
  newsletterEmails: string[];
  shippingZones: ShippingZone[];
  paymentGateways: PaymentGatewayConfig[];
  content: StoreContent;
}

const STORAGE_KEY = 'olizia_luxury_store_v2';

function loadState(): PersistedState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      return {
        locale: parsed.locale ?? 'en',
        currency: parsed.currency ?? 'EUR',
        products: Array.isArray(parsed.products) && parsed.products.length > 0 ? parsed.products : INITIAL_PRODUCTS,
        cart: Array.isArray(parsed.cart) ? parsed.cart : [],
        orders: Array.isArray(parsed.orders) ? parsed.orders : [],
        inquiries: Array.isArray(parsed.inquiries) ? parsed.inquiries : [],
        reviews: Array.isArray(parsed.reviews) ? parsed.reviews : INITIAL_REVIEWS,
        newsletterEmails: Array.isArray(parsed.newsletterEmails) ? parsed.newsletterEmails : [],
        shippingZones: Array.isArray(parsed.shippingZones) ? parsed.shippingZones : INITIAL_SHIPPING_ZONES,
        paymentGateways: Array.isArray(parsed.paymentGateways) ? parsed.paymentGateways : INITIAL_PAYMENT_GATEWAYS,
        content: parsed.content ? { ...INITIAL_CONTENT, ...parsed.content } : INITIAL_CONTENT,
      };
    }
  } catch {
    // Fallback cleanly to defaults
  }
  return {
    locale: 'en',
    currency: 'EUR',
    products: INITIAL_PRODUCTS,
    cart: [],
    orders: [],
    inquiries: [],
    reviews: INITIAL_REVIEWS,
    newsletterEmails: [],
    shippingZones: INITIAL_SHIPPING_ZONES,
    paymentGateways: INITIAL_PAYMENT_GATEWAYS,
    content: INITIAL_CONTENT,
  };
}

interface StoreContextValue {
  locale: Locale;
  setLocale: (l: Locale) => void;
  t: (typeof TRANSLATIONS)['en'];
  currency: Currency;
  setCurrency: (c: Currency) => void;
  view: ViewRoute;
  selectedProductId: string;
  navigate: (v: ViewRoute, productId?: string, scrollAnchor?: string) => void;
  cartOpen: boolean;
  setCartOpen: (o: boolean) => void;
  products: Product[];
  updateProduct: (id: string, patch: Partial<Product>) => void;
  cart: CartItem[];
  addToCart: (productId: string, qty?: number) => void;
  updateCartQty: (productId: string, qty: number) => void;
  removeFromCart: (productId: string) => void;
  clearCart: () => void;
  cartCount: number;
  cartSubtotalEur: number;
  orders: OrderRecord[];
  placeOrder: (order: Omit<OrderRecord, 'id' | 'createdAt' | 'status'>) => OrderRecord;
  updateOrderStatus: (id: string, status: OrderRecord['status']) => void;
  inquiries: B2BInquiry[];
  submitInquiry: (inq: Omit<B2BInquiry, 'id' | 'createdAt' | 'status'>) => B2BInquiry;
  updateInquiryStatus: (id: string, status: B2BInquiry['status']) => void;
  reviews: CustomerReview[];
  addReview: (rev: Omit<CustomerReview, 'id' | 'createdAt'>) => void;
  toggleReviewPublished: (id: string) => void;
  deleteReview: (id: string) => void;
  newsletterEmails: string[];
  subscribeNewsletter: (email: string) => void;
  shippingZones: ShippingZone[];
  updateShippingZone: (id: string, patch: Partial<ShippingZone>) => void;
  paymentGateways: PaymentGatewayConfig[];
  updatePaymentGateway: (id: string, patch: Partial<PaymentGatewayConfig>) => void;
  content: StoreContent;
  updateContent: (patch: Partial<StoreContent>) => void;
}

const StoreContext = createContext<StoreContextValue | null>(null);

export function StoreProvider({ children }: { children: React.ReactNode }) {
  const [state, setState] = useState<PersistedState>(loadState);
  const [view, setView] = useState<ViewRoute>('home');
  const [selectedProductId, setSelectedProductId] = useState<string>('olizia-1l');
  const [cartOpen, setCartOpen] = useState(false);

  // Persist to localStorage
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore quota errors
    }
  }, [state]);

  // Dynamic multilingual RTL + SEO metadata sync
  useEffect(() => {
    const loc = state.locale;
    const seo = TRANSLATIONS[loc].seo;
    document.documentElement.lang = loc;
    document.documentElement.dir = loc === 'ar' ? 'rtl' : 'ltr';
    document.title = seo.title;
    const descMeta = document.querySelector('meta[name="description"]');
    if (descMeta) descMeta.setAttribute('content', seo.description);
    const ogTitle = document.querySelector('meta[property="og:title"]');
    if (ogTitle) ogTitle.setAttribute('content', seo.title);
    const ogDesc = document.querySelector('meta[property="og:description"]');
    if (ogDesc) ogDesc.setAttribute('content', seo.description);
  }, [state.locale]);

  const navigate = (v: ViewRoute, productId?: string, scrollAnchor?: string) => {
    if (productId) setSelectedProductId(productId);
    setView(v);
    if (scrollAnchor) {
      window.setTimeout(() => {
        const el = document.getElementById(scrollAnchor);
        el?.scrollIntoView({ behavior: 'smooth' });
      }, 60);
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const setLocale = (locale: Locale) => setState((s) => ({ ...s, locale }));
  const setCurrency = (currency: Currency) => setState((s) => ({ ...s, currency }));

  const updateProduct = (id: string, patch: Partial<Product>) =>
    setState((s) => ({
      ...s,
      products: s.products.map((p) => (p.id === id ? { ...p, ...patch } : p)),
    }));

  const addToCart = (productId: string, qty = 1) => {
    setState((s) => {
      const existing = s.cart.find((c) => c.productId === productId);
      if (existing) {
        return {
          ...s,
          cart: s.cart.map((c) =>
            c.productId === productId ? { ...c, quantity: c.quantity + qty } : c
          ),
        };
      }
      return { ...s, cart: [...s.cart, { productId, quantity: qty }] };
    });
    setCartOpen(true);
  };

  const updateCartQty = (productId: string, qty: number) => {
    setState((s) => ({
      ...s,
      cart:
        qty <= 0
          ? s.cart.filter((c) => c.productId !== productId)
          : s.cart.map((c) => (c.productId === productId ? { ...c, quantity: qty } : c)),
    }));
  };

  const removeFromCart = (productId: string) =>
    setState((s) => ({ ...s, cart: s.cart.filter((c) => c.productId !== productId) }));

  const clearCart = () => setState((s) => ({ ...s, cart: [] }));

  const cartCount = state.cart.reduce((sum, item) => sum + item.quantity, 0);
  const cartSubtotalEur = state.cart.reduce((sum, item) => {
    const prod = state.products.find((p) => p.id === item.productId);
    return sum + (prod ? prod.priceEur * item.quantity : 0);
  }, 0);

  const placeOrder = (
    orderData: Omit<OrderRecord, 'id' | 'createdAt' | 'status'>
  ): OrderRecord => {
    const seq = 1001 + state.orders.length;
    const record: OrderRecord = {
      ...orderData,
      id: `OLZ-2026-${seq}`,
      createdAt: new Date().toISOString(),
      status: 'pending_confirmation',
    };
    setState((s) => ({ ...s, orders: [record, ...s.orders], cart: [] }));
    return record;
  };

  const updateOrderStatus = (id: string, status: OrderRecord['status']) =>
    setState((s) => ({
      ...s,
      orders: s.orders.map((o) => (o.id === id ? { ...o, status } : o)),
    }));

  const submitInquiry = (
    inqData: Omit<B2BInquiry, 'id' | 'createdAt' | 'status'>
  ): B2BInquiry => {
    const record: B2BInquiry = {
      ...inqData,
      id: `B2B-${Date.now().toString().slice(-6)}`,
      createdAt: new Date().toISOString(),
      status: 'new',
    };
    setState((s) => ({ ...s, inquiries: [record, ...s.inquiries] }));
    return record;
  };

  const updateInquiryStatus = (id: string, status: B2BInquiry['status']) =>
    setState((s) => ({
      ...s,
      inquiries: s.inquiries.map((i) => (i.id === id ? { ...i, status } : i)),
    }));

  const addReview = (rev: Omit<CustomerReview, 'id' | 'createdAt'>) => {
    const record: CustomerReview = {
      ...rev,
      id: `REV-${Date.now().toString().slice(-6)}`,
      createdAt: new Date().toISOString(),
    };
    setState((s) => ({ ...s, reviews: [record, ...s.reviews] }));
  };

  const toggleReviewPublished = (id: string) =>
    setState((s) => ({
      ...s,
      reviews: s.reviews.map((r) => (r.id === id ? { ...r, published: !r.published } : r)),
    }));

  const deleteReview = (id: string) =>
    setState((s) => ({ ...s, reviews: s.reviews.filter((r) => r.id !== id) }));

  const subscribeNewsletter = (email: string) => {
    const clean = email.trim().toLowerCase();
    if (!clean) return;
    setState((s) => ({
      ...s,
      newsletterEmails: s.newsletterEmails.includes(clean)
        ? s.newsletterEmails
        : [clean, ...s.newsletterEmails],
    }));
  };

  const updateShippingZone = (id: string, patch: Partial<ShippingZone>) =>
    setState((s) => ({
      ...s,
      shippingZones: s.shippingZones.map((z) => (z.id === id ? { ...z, ...patch } : z)),
    }));

  const updatePaymentGateway = (id: string, patch: Partial<PaymentGatewayConfig>) =>
    setState((s) => ({
      ...s,
      paymentGateways: s.paymentGateways.map((g) => (g.id === id ? { ...g, ...patch } : g)),
    }));

  const updateContent = (patch: Partial<StoreContent>) =>
    setState((s) => ({ ...s, content: { ...s.content, ...patch } }));

  return (
    <StoreContext.Provider
      value={{
        locale: state.locale,
        setLocale,
        t: TRANSLATIONS[state.locale],
        currency: state.currency,
        setCurrency,
        view,
        selectedProductId,
        navigate,
        cartOpen,
        setCartOpen,
        products: state.products,
        updateProduct,
        cart: state.cart,
        addToCart,
        updateCartQty,
        removeFromCart,
        clearCart,
        cartCount,
        cartSubtotalEur,
        orders: state.orders,
        placeOrder,
        updateOrderStatus,
        inquiries: state.inquiries,
        submitInquiry,
        updateInquiryStatus,
        reviews: state.reviews,
        addReview,
        toggleReviewPublished,
        deleteReview,
        newsletterEmails: state.newsletterEmails,
        subscribeNewsletter,
        shippingZones: state.shippingZones,
        updateShippingZone,
        paymentGateways: state.paymentGateways,
        updatePaymentGateway,
        content: state.content,
        updateContent,
      }}
    >
      {children}
    </StoreContext.Provider>
  );
}

export function useStore() {
  const ctx = useContext(StoreContext);
  if (!ctx) throw new Error('useStore must be used inside StoreProvider');
  return ctx;
}
