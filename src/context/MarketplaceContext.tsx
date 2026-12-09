import React, { createContext, useContext, useState, useEffect } from 'react';
import {
  Product,
  CartItem,
  Coupon,
  Order,
  Review,
  ChatThread,
  ChatMessage,
  UserProfile,
  PaymentMethod,
  OrderStatus,
  ProductVariation,
  ShippingAddress,
} from '../types';
import {
  mockProducts,
  initialCoupons,
  mockReviews,
  initialChatThreads,
  initialUserProfile,
  adminUserProfile,
  initialOrders,
  ADMIN_EMAIL,
} from '../data/mockData';
import { generateRandomId, generatePixCode, generateTrackingCode, formatBRL } from '../utils/formatters';
import confetti from 'canvas-confetti';

export interface Toast {
  id: string;
  type: 'success' | 'info' | 'warning' | 'error';
  message: string;
  title?: string;
  imageUrl?: string;
  badgeText?: string;
  actionLabel?: string;
  onAction?: () => void;
}

export interface CartFeedbackEvent {
  id: string;
  productTitle: string;
  quantity: number;
  timestamp: number;
}

interface MarketplaceContextType {
  // Navigation & Views
  currentView: 'marketplace' | 'orders' | 'seller_center' | 'coupons' | 'profile' | 'favorites' | 'addresses' | 'login';
  setCurrentView: (view: 'marketplace' | 'orders' | 'seller_center' | 'coupons' | 'profile' | 'favorites' | 'addresses' | 'login') => void;
  selectedProduct: Product | null;
  setSelectedProduct: (product: Product | null) => void;
  
  // Products & Filter
  products: Product[];
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  selectedCategory: string;
  setSelectedCategory: (category: string) => void;
  selectedTag: string;
  setSelectedTag: (tag: string) => void;
  sortBy: 'relevance' | 'sales' | 'price_asc' | 'price_desc' | 'rating';
  setSortBy: (sort: 'relevance' | 'sales' | 'price_asc' | 'price_desc' | 'rating') => void;
  filteredProducts: Product[];
  addProduct: (newProduct: Omit<Product, 'id' | 'rating' | 'reviewCount' | 'salesCount' | 'seller'>) => void;

  // Cart
  cart: CartItem[];
  addToCart: (product: Product, quantity?: number, variation?: ProductVariation) => void;
  removeFromCart: (cartItemId: string) => void;
  updateCartQuantity: (cartItemId: string, quantity: number) => void;
  toggleCartItemSelection: (cartItemId: string) => void;
  toggleSelectAllCart: (selected: boolean) => void;
  isCartOpen: boolean;
  setIsCartOpen: (open: boolean) => void;
  cartTotal: number;
  cartSelectedCount: number;
  lastAddedCartItem: CartFeedbackEvent | null;

  // Coupons & Coins
  coupons: Coupon[];
  appliedCoupon: Coupon | null;
  setAppliedCoupon: (coupon: Coupon | null) => void;
  claimCoupon: (couponId: string) => void;
  useCoins: boolean;
  setUseCoins: (use: boolean) => void;
  userProfile: UserProfile;
  defaultAddress: ShippingAddress;
  addAddress: (address: Omit<ShippingAddress, 'id'>) => ShippingAddress;
  updateAddress: (addressId: string, updates: Omit<ShippingAddress, 'id'>) => void;
  deleteAddress: (addressId: string) => void;
  setDefaultAddress: (addressId: string) => void;

  // Checkout & Orders
  isCheckoutOpen: boolean;
  setIsCheckoutOpen: (open: boolean) => void;
  activeOrderForPayment: Order | null;
  setActiveOrderForPayment: (order: Order | null) => void;
  orders: Order[];
  createOrderFromCart: (paymentMethod: PaymentMethod, installments?: number, shippingAddress?: ShippingAddress) => Order;
  payOrder: (orderId: string) => void;
  advanceOrderStage: (orderId: string) => void;
  confirmOrderReceipt: (orderId: string) => void;
  selectedOrderForTracking: Order | null;
  setSelectedOrderForTracking: (order: Order | null) => void;

  // Reviews
  reviews: Record<string, Review[]>;
  addReview: (
    productId: string,
    rating: number,
    comment: string,
    aspects: { quality: number; shippingSpeed: number; packaging: number; sellerService: number },
    images?: string[],
    variationBought?: string
  ) => void;
  toggleHelpfulReview: (productId: string, reviewId: string) => void;
  reviewModalOrder: { orderId: string; product: Product; variation?: ProductVariation } | null;
  setReviewModalOrder: (val: { orderId: string; product: Product; variation?: ProductVariation } | null) => void;

  // Chat
  chatThreads: ChatThread[];
  activeChatThread: ChatThread | null;
  setActiveChatThread: (thread: ChatThread | null) => void;
  isChatOpen: boolean;
  setIsChatOpen: (open: boolean) => void;
  openChatWithSeller: (sellerId: string, sellerName: string, sellerAvatar: string, productContext?: Product) => void;
  openSupportChat: () => void;
  sendSupportReply: (text: string) => void;
  sendChatMessage: (threadId: string, text: string, offerPrice?: number, imageAttachment?: string) => void;
  respondToOffer: (threadId: string, messageId: string, accept: boolean) => void;
  totalUnreadChatCount: number;

  // Toasts
  toasts: Toast[];
  showToast: (
    message: string,
    type?: 'success' | 'info' | 'warning' | 'error',
    title?: string,
    options?: {
      imageUrl?: string;
      badgeText?: string;
      actionLabel?: string;
      onAction?: () => void;
    }
  ) => void;
  removeToast: (id: string) => void;
  
  // Favorites
  favorites: string[];
  toggleFavorite: (productId: string) => void;

  // Price Monitoring
  monitoredProductIds: string[];
  togglePriceMonitoring: (productId: string) => boolean;
  simulatePriceDrop: (productId: string) => void;

  // Authentication & Roles
  isAuthenticated: boolean;
  isAdmin: boolean;
  login: (email: string, password?: string, name?: string, requestedRole?: 'admin' | 'customer') => { success: boolean; error?: string };
  logout: () => void;
  adminViewMode: 'admin_dashboard' | 'client_preview';
  setAdminViewMode: (mode: 'admin_dashboard' | 'client_preview') => void;
  adminActiveTab: 'overview' | 'products' | 'orders' | 'reviews' | 'coupons' | 'users' | 'support';
  setAdminActiveTab: (tab: 'overview' | 'products' | 'orders' | 'reviews' | 'coupons' | 'users' | 'support') => void;

  // Admin Operations
  updateProduct: (productId: string, updates: Partial<Product>) => void;
  deleteProduct: (productId: string) => void;
  deleteReview: (productId: string, reviewId: string) => void;
  addAdminReviewReply: (productId: string, reviewId: string, replyText: string) => void;
  createCoupon: (coupon: Omit<Coupon, 'id' | 'claimed'>) => void;
  deleteCoupon: (couponId: string) => void;
  updateOrderStatus: (orderId: string, newStatus: OrderStatus, trackingCode?: string) => void;
  giftCoinsToUser: (amount: number) => void;
}

const MarketplaceContext = createContext<MarketplaceContextType | undefined>(undefined);

const LEGACY_STORAGE_PREFIX = ['shop', 'ee_'].join('');
const STORAGE_PREFIX = 'bmshop_';

function readStoredValue(suffix: string): string | null {
  const current = localStorage.getItem(`${STORAGE_PREFIX}${suffix}`);
  if (current !== null) return current;
  const legacyKey = `${LEGACY_STORAGE_PREFIX}${suffix}`;
  const legacy = localStorage.getItem(legacyKey);
  if (legacy !== null) {
    localStorage.setItem(`${STORAGE_PREFIX}${suffix}`, legacy);
    localStorage.removeItem(legacyKey);
    return legacy;
  }
  return null;
}

function sanitizeLegacyText(text: string, replacement = 'BM Shop'): string {
  return text.replace(/shopee/gi, replacement);
}

function sanitizeCoupons(list: Coupon[]): Coupon[] {
  return list.map((c) => ({
    ...c,
    code: c.code ? c.code.replace(/shopee/gi, 'BMSHOP') : c.code,
    title: c.title ? sanitizeLegacyText(c.title) : c.title,
    description: c.description ? sanitizeLegacyText(c.description) : c.description,
  }));
}

function sanitizeOrders(list: Order[]): Order[] {
  return list.map((ord) => ({
    ...ord,
    orderNumber: ord.orderNumber ? ord.orderNumber.replace(/^SHP-/i, 'BM-') : ord.orderNumber,
    trackingCode: ord.trackingCode ? ord.trackingCode.replace(/-SHP$/i, '-BMS') : ord.trackingCode,
    paymentMethod:
      (ord.paymentMethod as string) === `${['shop', 'ee'].join('')}pay`
        ? 'bmpay'
        : ord.paymentMethod,
    paymentDetails: ord.paymentDetails
      ? {
          ...ord.paymentDetails,
          pixCode: ord.paymentDetails.pixCode
            ? ord.paymentDetails.pixCode.replace(/shopee/gi, 'bmshop')
            : ord.paymentDetails.pixCode,
          pixQrCodeUrl: ord.paymentDetails.pixQrCodeUrl
            ? ord.paymentDetails.pixQrCodeUrl.replace(/shopee/gi, 'bmshop')
            : ord.paymentDetails.pixQrCodeUrl,
        }
      : ord.paymentDetails,
    timeline: Array.isArray(ord.timeline)
      ? ord.timeline.map((ev) => ({
          ...ev,
          title: ev.title ? sanitizeLegacyText(ev.title) : ev.title,
          description: ev.description ? sanitizeLegacyText(ev.description) : ev.description,
        }))
      : ord.timeline,
  }));
}

export const MarketplaceProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  // Navigation
  const [currentView, setCurrentView] = useState<'marketplace' | 'orders' | 'seller_center' | 'coupons' | 'profile' | 'favorites' | 'addresses' | 'login'>('marketplace');
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);

  // Products
  const [products, setProducts] = useState<Product[]>(() => {
    const saved = readStoredValue('products');
    return saved ? JSON.parse(saved) : mockProducts;
  });
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('Todos');
  const [selectedTag, setSelectedTag] = useState('Todos');
  const [sortBy, setSortBy] = useState<'relevance' | 'sales' | 'price_asc' | 'price_desc' | 'rating'>('relevance');

  // Cart
  const [cart, setCart] = useState<CartItem[]>(() => {
    const saved = readStoredValue('cart');
    return saved ? JSON.parse(saved) : [];
  });
  const [isCartOpen, setIsCartOpen] = useState(false);

  // Coupons & User
  const [coupons, setCoupons] = useState<Coupon[]>(() => {
    const saved = readStoredValue('coupons');
    if (saved) {
      try {
        return sanitizeCoupons(JSON.parse(saved));
      } catch {
        return initialCoupons;
      }
    }
    return initialCoupons;
  });
  const [appliedCoupon, setAppliedCoupon] = useState<Coupon | null>(null);
  const [useCoins, setUseCoins] = useState(false);
  
  // Authentication & Role (default to true so user immediately sees the products vitrine)
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(() => {
    const saved = readStoredValue('auth');
    return saved === null ? true : saved === 'true';
  });

  const [userProfile, setUserProfile] = useState<UserProfile>(() => {
    try {
      const saved = readStoredValue('user');
      if (saved) {
        const parsed = JSON.parse(saved);
        return {
          ...initialUserProfile,
          ...parsed,
          avatar:
            typeof parsed?.avatar === 'string' && parsed.avatar.trim() !== ''
              ? parsed.avatar
              : initialUserProfile.avatar,
          addresses: Array.isArray(parsed?.addresses) && parsed.addresses.length > 0
            ? parsed.addresses
            : initialUserProfile.addresses,
          claimedCoupons: Array.isArray(parsed?.claimedCoupons)
            ? parsed.claimedCoupons
            : initialUserProfile.claimedCoupons,
        };
      }
    } catch {
      // ignore
    }
    return initialUserProfile;
  });

  const [adminViewMode, setAdminViewMode] = useState<'admin_dashboard' | 'client_preview'>('admin_dashboard');
  const [adminActiveTab, setAdminActiveTab] = useState<'overview' | 'products' | 'orders' | 'reviews' | 'coupons' | 'users' | 'support'>('overview');

  // Checkout & Orders
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  const [activeOrderForPayment, setActiveOrderForPayment] = useState<Order | null>(null);
  const [selectedOrderForTracking, setSelectedOrderForTracking] = useState<Order | null>(null);
  const [orders, setOrders] = useState<Order[]>(() => {
    const saved = readStoredValue('orders');
    if (saved) {
      try {
        return sanitizeOrders(JSON.parse(saved));
      } catch {
        return initialOrders;
      }
    }
    return initialOrders;
  });

  // Reviews
  const [reviews, setReviews] = useState<Record<string, Review[]>>(() => {
    const saved = readStoredValue('reviews');
    return saved ? JSON.parse(saved) : mockReviews;
  });
  const [reviewModalOrder, setReviewModalOrder] = useState<{ orderId: string; product: Product; variation?: ProductVariation } | null>(null);

  // Chat
  const [chatThreads, setChatThreads] = useState<ChatThread[]>(() => {
    try {
      const saved = readStoredValue('chats');
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed)) {
          return parsed
            .filter((t: ChatThread) => t && typeof t.sellerId === 'string' && t.sellerId.trim() !== '')
            .map((t: ChatThread) => ({
              ...t,
              sellerAvatar:
                t.sellerId === 'support_bmshop'
                  ? ''
                  : t.sellerAvatar && t.sellerAvatar.trim() !== ''
                  ? t.sellerAvatar
                  : 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=150&auto=format&fit=crop&q=80',
              productImage:
                t.productImage && t.productImage.trim() !== '' ? t.productImage : undefined,
            }));
        }
      }
    } catch {
      // ignore
    }
    return initialChatThreads;
  });
  const [_activeChatThread, setActiveChatThread] = useState<ChatThread | null>(null);
  const activeChatThread = _activeChatThread
    ? chatThreads.find((t) => t.id === _activeChatThread.id) || _activeChatThread
    : null;
  const [isChatOpen, setIsChatOpen] = useState(false);

  // Favorites
  const [favorites, setFavorites] = useState<string[]>(() => {
    const saved = readStoredValue('favorites');
    return saved ? JSON.parse(saved) : ['prod_1'];
  });

  // Price Monitoring
  const [monitoredProductIds, setMonitoredProductIds] = useState<string[]>(() => {
    const saved = localStorage.getItem('bm_monitored_prices');
    return saved ? JSON.parse(saved) : [];
  });

  // Toasts
  const [toasts, setToasts] = useState<Toast[]>([]);
  const [lastAddedCartItem, setLastAddedCartItem] = useState<CartFeedbackEvent | null>(null);

  useEffect(() => {
    if (!lastAddedCartItem) return;
    const timer = setTimeout(() => {
      setLastAddedCartItem(null);
    }, 1800);
    return () => clearTimeout(timer);
  }, [lastAddedCartItem]);

  // Persistence
  useEffect(() => {
    localStorage.setItem('bmshop_products', JSON.stringify(products));
  }, [products]);

  useEffect(() => {
    localStorage.setItem('bmshop_cart', JSON.stringify(cart));
  }, [cart]);

  useEffect(() => {
    localStorage.setItem('bmshop_coupons', JSON.stringify(coupons));
  }, [coupons]);

  useEffect(() => {
    localStorage.setItem('bmshop_user', JSON.stringify(userProfile));
  }, [userProfile]);

  useEffect(() => {
    localStorage.setItem('bmshop_orders', JSON.stringify(orders));
  }, [orders]);

  useEffect(() => {
    localStorage.setItem('bmshop_reviews', JSON.stringify(reviews));
  }, [reviews]);

  useEffect(() => {
    localStorage.setItem('bmshop_chats', JSON.stringify(chatThreads));
  }, [chatThreads]);

  useEffect(() => {
    localStorage.setItem('bmshop_favorites', JSON.stringify(favorites));
  }, [favorites]);

  useEffect(() => {
    localStorage.setItem('bm_monitored_prices', JSON.stringify(monitoredProductIds));
  }, [monitoredProductIds]);

  const showToast = (
    message: string,
    type: 'success' | 'info' | 'warning' | 'error' = 'info',
    title?: string,
    options?: {
      imageUrl?: string;
      badgeText?: string;
      actionLabel?: string;
      onAction?: () => void;
    }
  ) => {
    const id = generateRandomId('toast');
    setToasts((prev) => [...prev, { id, message, type, title, ...options }]);
    setTimeout(() => {
      removeToast(id);
    }, 4000);
  };

  const removeToast = (id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  };

  const toggleFavorite = (productId: string) => {
    setFavorites((prev) => {
      const exists = prev.includes(productId);
      if (exists) {
        showToast('Item removido dos seus Favoritos', 'info');
        return prev.filter((id) => id !== productId);
      } else {
        showToast('Item salvo nos seus Favoritos!', 'success');
        return [...prev, productId];
      }
    });
  };

  const togglePriceMonitoring = (productId: string): boolean => {
    const isMonitored = monitoredProductIds.includes(productId);
    const prod = products.find((p) => p.id === productId);
    const prodTitle = prod ? `"${prod.title.slice(0, 32)}..."` : 'este item';

    if (isMonitored) {
      setMonitoredProductIds((prev) => prev.filter((id) => id !== productId));
      showToast(`Você desativou o monitoramento de preço para ${prodTitle}.`, 'info', 'Monitoramento Cancelado');
      return false;
    } else {
      setMonitoredProductIds((prev) => [...prev, productId]);
      showToast(
        `Alerta ativado! Você receberá uma notificação Toast assim que o preço de ${prodTitle} baixar.`,
        'success',
        '🔔 Monitorando Preço'
      );
      return true;
    }
  };

  const simulatePriceDrop = (productId: string) => {
    const prod = products.find((p) => p.id === productId);
    if (!prod) return;

    // Drop price by ~18%
    const oldPrice = prod.price;
    const discountMultiplier = 0.82;
    const newPrice = Number((oldPrice * discountMultiplier).toFixed(2));
    const newDiscountPct = Math.min(95, Math.round(((prod.originalPrice - newPrice) / prod.originalPrice) * 100));

    // Update product in list
    setProducts((prev) =>
      prev.map((p) => {
        if (p.id === productId) {
          return {
            ...p,
            price: newPrice,
            discountPercentage: newDiscountPct,
          };
        }
        return p;
      })
    );

    // Update selectedProduct if currently open
    setSelectedProduct((prev) => {
      if (prev && prev.id === productId) {
        return {
          ...prev,
          price: newPrice,
          discountPercentage: newDiscountPct,
        };
      }
      return prev;
    });

    // Ensure it is in monitored list
    setMonitoredProductIds((prev) => (prev.includes(productId) ? prev : [...prev, productId]));

    try {
      confetti({ particleCount: 75, spread: 70, origin: { y: 0.6 } });
    } catch {}

    showToast(
      `🔥 OPORTUNIDADE! O preço de "${prod.title.slice(0, 32)}..." acabou de cair de ${formatBRL(oldPrice)} para ${formatBRL(newPrice)}!`,
      'success',
      '📉 Preço Baixou!'
    );
  };

  // Add Product (Seller Center)
  const addProduct = (newProdData: Omit<Product, 'id' | 'rating' | 'reviewCount' | 'salesCount' | 'seller'>) => {
    const newProduct: Product = {
      ...newProdData,
      id: generateRandomId('prod'),
      rating: 5.0,
      reviewCount: 0,
      salesCount: 0,
      seller: {
        id: 'seller_user',
        name: 'Minha Loja BM Shop',
        avatar: userProfile.avatar,
        rating: 5.0,
        reviewCount: 0,
        responseRate: 100,
        responseTime: 'em poucos minutos',
        location: 'São Paulo - SP',
        isOfficial: false,
        isPreferred: true,
        joinedDate: 'Recente',
        productsCount: 1,
        followersCount: 1,
      },
    };
    setProducts((prev) => [newProduct, ...prev]);
    showToast('Produto publicado com sucesso na loja!', 'success', 'Loja Atualizada');
  };

  // Cart operations
  const addToCart = (product: Product, quantity = 1, variation?: ProductVariation) => {
    setCart((prev) => {
      const existingIndex = prev.findIndex(
        (item) => item.productId === product.id && item.selectedVariation?.id === variation?.id
      );

      if (existingIndex > -1) {
        const updated = [...prev];
        updated[existingIndex].quantity += quantity;
        return updated;
      }

      return [
        ...prev,
        {
          id: generateRandomId('cart'),
          productId: product.id,
          product,
          quantity,
          selected: true,
          selectedVariation: variation,
        },
      ];
    });

    setLastAddedCartItem({
      id: generateRandomId('cart_fb'),
      productTitle: product.title,
      quantity,
      timestamp: Date.now(),
    });

    const fallbackImg =
      product.images?.[0] && product.images[0].trim() !== ''
        ? product.images[0]
        : 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=800&auto=format&fit=crop&q=80';

    const variationLabel = variation ? ` • ${variation.name}` : '';
    showToast(
      `${quantity}x ${product.title}${variationLabel}`,
      'success',
      'Adicionado ao Carrinho!',
      {
        imageUrl: fallbackImg,
        badgeText: `+${quantity}`,
        actionLabel: 'Ver Carrinho',
        onAction: () => {
          setSelectedProduct(null);
          setIsCartOpen(true);
        },
      }
    );
  };

  const removeFromCart = (cartItemId: string) => {
    setCart((prev) => prev.filter((item) => item.id !== cartItemId));
    showToast('Item removido do carrinho', 'info');
  };

  const updateCartQuantity = (cartItemId: string, quantity: number) => {
    if (quantity <= 0) {
      removeFromCart(cartItemId);
      return;
    }
    setCart((prev) =>
      prev.map((item) => (item.id === cartItemId ? { ...item, quantity } : item))
    );
  };

  const toggleCartItemSelection = (cartItemId: string) => {
    setCart((prev) =>
      prev.map((item) => (item.id === cartItemId ? { ...item, selected: !item.selected } : item))
    );
  };

  const toggleSelectAllCart = (selected: boolean) => {
    setCart((prev) => prev.map((item) => ({ ...item, selected })));
  };

  const cartSelectedCount = cart.filter((item) => item.selected).reduce((acc, curr) => acc + curr.quantity, 0);

  const rawCartTotal = cart
    .filter((item) => item.selected)
    .reduce((acc, item) => {
      const price = item.selectedVariation?.price ?? item.product.price;
      return acc + price * item.quantity;
    }, 0);

  const cartTotal = rawCartTotal;

  // Claim Coupon
  const claimCoupon = (couponId: string) => {
    setCoupons((prev) =>
      prev.map((c) => (c.id === couponId ? { ...c, claimed: true } : c))
    );
    setUserProfile((prev) => ({
      ...prev,
      claimedCoupons: [...new Set([...prev.claimedCoupons, couponId])],
    }));
    try {
      confetti({ particleCount: 50, spread: 60, origin: { y: 0.8 } });
    } catch {}
    showToast('Cupom resgatado com sucesso! Use no seu carrinho.', 'success');
  };

  // Create Order from Cart
  const createOrderFromCart = (
    paymentMethod: PaymentMethod,
    installments = 1,
    shippingAddress?: ShippingAddress
  ): Order => {
    const selectedItems = cart.filter((item) => item.selected);
    if (selectedItems.length === 0) {
      throw new Error('Nenhum item selecionado');
    }

    const totalProducts = rawCartTotal;
    let discount = 0;
    let shipping = 0;

    // Apply Coupon
    if (appliedCoupon) {
      if (appliedCoupon.type === 'free_shipping') {
        shipping = 0;
      } else if (appliedCoupon.type === 'discount_fixed') {
        discount += appliedCoupon.value;
      } else if (appliedCoupon.type === 'discount_percentage') {
        const pctDesc = (totalProducts * appliedCoupon.value) / 100;
        discount += appliedCoupon.maxDiscount ? Math.min(pctDesc, appliedCoupon.maxDiscount) : pctDesc;
      }
    }

    // Apply Coins (100 coins = R$ 1,00)
    let coinsDesc = 0;
    if (useCoins && userProfile.coins > 0) {
      coinsDesc = userProfile.coins / 100;
      if (coinsDesc > totalProducts * 0.25) {
        coinsDesc = totalProducts * 0.25; // max 25% with coins
      }
    }

    const totalPaid = Math.max(0.1, totalProducts - discount - coinsDesc + shipping);
    const orderId = generateRandomId('ord');
    const orderNum = `BR${Date.now().toString().slice(-8)}`;

    const newOrder: Order = {
      id: orderId,
      orderNumber: orderNum,
      createdAt: new Date().toLocaleDateString('pt-BR', {
        day: '2-digit',
        month: '2-digit',
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
      }),
      items: selectedItems.map((item) => ({
        product: item.product,
        quantity: item.quantity,
        price: item.selectedVariation?.price ?? item.product.price,
        variation: item.selectedVariation,
      })),
      seller: selectedItems[0].product.seller,
      totalProductsAmount: totalProducts,
      shippingFee: shipping,
      couponDiscount: discount,
      coinsDiscount: coinsDesc,
      totalPaid,
      status: paymentMethod === 'pix' || paymentMethod === 'boleto' ? 'awaiting_payment' : 'paid',
      paymentMethod,
      paymentDetails: {
        pixCode: paymentMethod === 'pix' ? generatePixCode(totalPaid, orderNum) : undefined,
        pixQrCodeUrl: paymentMethod === 'pix' ? `https://api.qrserver.com/v1/create-qr-code/?size=240x240&data=${encodeURIComponent(generatePixCode(totalPaid, orderNum))}` : undefined,
        installments: paymentMethod === 'credit_card' ? installments : undefined,
        cardLast4: paymentMethod === 'credit_card' ? '4589' : undefined,
        boletoBarcode: paymentMethod === 'boleto' ? '23793.38128 60000.000003 01000.456789 1 9580000000' + Math.floor(totalPaid * 100).toString().padStart(6, '0') : undefined,
      },
      shippingAddress: shippingAddress || defaultAddress,
      trackingCode: generateTrackingCode(),
      estimatedDelivery: 'Em 3 a 5 dias úteis (Garantia BM Shop)',
      timeline: [
        {
          status: 'awaiting_payment',
          title: 'Pedido Realizado',
          description: 'Aguardando confirmação de pagamento seguro.',
          date: 'Hoje, ' + new Date().toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' }),
          completed: true,
        },
        ...(paymentMethod !== 'pix' && paymentMethod !== 'boleto'
          ? [
              {
                status: 'paid' as OrderStatus,
                title: 'Pagamento Confirmado',
                description: 'Garantia BM Shop ativada. O dinheiro está protegido com a plataforma.',
                date: 'Hoje, ' + new Date().toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' }),
                completed: true,
              },
            ]
          : []),
      ],
    };

    // Deduct coins if used
    if (coinsDesc > 0) {
      setUserProfile((prev) => ({
        ...prev,
        coins: Math.max(0, prev.coins - Math.round(coinsDesc * 100)),
      }));
    }

    // Remove selected items from cart
    setCart((prev) => prev.filter((item) => !item.selected));
    setAppliedCoupon(null);
    setUseCoins(false);

    setOrders((prev) => [newOrder, ...prev]);

    if (paymentMethod !== 'pix' && paymentMethod !== 'boleto') {
      try {
        confetti({ particleCount: 80, spread: 70, origin: { y: 0.6 } });
      } catch {}
      showToast('Pedido realizado e pagamento aprovado com Garantia BM Shop!', 'success', 'Compra Segura');
    } else {
      showToast('Pedido gerado! Conclua o pagamento para envio.', 'info', 'Aguardando Pagamento');
      setActiveOrderForPayment(newOrder);
    }

    return newOrder;
  };

  // Pay Order (e.g. PIX or Boleto simulation)
  const payOrder = (orderId: string) => {
    setOrders((prev) =>
      prev.map((order) => {
        if (order.id === orderId) {
          const nowStr = 'Hoje, ' + new Date().toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' });
          const updatedTimeline = [
            ...order.timeline,
            {
              status: 'paid' as OrderStatus,
              title: 'Pagamento PIX Confirmado',
              description: 'Garantia BM Shop ativada! Valor retido com segurança até a entrega.',
              date: nowStr,
              completed: true,
            },
          ];
          return {
            ...order,
            status: 'paid',
            timeline: updatedTimeline,
          };
        }
        return order;
      })
    );
    try {
      confetti({ particleCount: 90, spread: 80, origin: { y: 0.5 } });
    } catch {}
    showToast('Pagamento confirmado com sucesso! Vendedor notificado para envio.', 'success', 'Garantia BM Shop Ativa');
    setActiveOrderForPayment(null);
  };

  // Advance Order Stage (Tracking simulator)
  const advanceOrderStage = (orderId: string) => {
    setOrders((prev) =>
      prev.map((order) => {
        if (order.id !== orderId) return order;

        const nextMap: Record<OrderStatus, OrderStatus> = {
          awaiting_payment: 'paid',
          paid: 'preparing',
          preparing: 'shipped',
          shipped: 'delivered',
          delivered: 'completed',
          completed: 'completed',
          cancelled: 'cancelled',
        };

        const nextStatus = nextMap[order.status];
        if (nextStatus === order.status) return order;

        const titles: Record<OrderStatus, { title: string; desc: string }> = {
          awaiting_payment: { title: 'Aguardando', desc: 'Aguardando confirmação' },
          paid: { title: 'Pagamento Aprovado', desc: 'Garantia BM Shop retendo valor com segurança.' },
          preparing: { title: 'Em Separação', desc: 'Vendedor está embalando seus itens com cuidado.' },
          shipped: { title: 'Pedido Enviado', desc: `Coletado por BM Log Express (${order.trackingCode}). Em trânsito para o destino.` },
          delivered: { title: 'Pedido Entregue', desc: 'Entregue no endereço cadastrado. Por favor, verifique seus itens.' },
          completed: { title: 'Pedido Concluído', desc: 'Recebimento confirmado pelo comprador. Liberação de fundos autorizada.' },
          cancelled: { title: 'Cancelado', desc: 'Pedido cancelado e estorno efetuado.' },
        };

        const nowStr = 'Hoje, ' + new Date().toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' });
        const newTimeline = [
          ...order.timeline,
          {
            status: nextStatus,
            title: titles[nextStatus].title,
            description: titles[nextStatus].desc,
            date: nowStr,
            completed: true,
          },
        ];

        showToast(`Status atualizado: ${titles[nextStatus].title}`, 'info');

        return {
          ...order,
          status: nextStatus,
          timeline: newTimeline,
        };
      })
    );
  };

  // Confirm receipt
  const confirmOrderReceipt = (orderId: string) => {
    setOrders((prev) =>
      prev.map((order) => {
        if (order.id === orderId) {
          const nowStr = 'Hoje, ' + new Date().toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' });
          return {
            ...order,
            status: 'completed',
            timeline: [
              ...order.timeline,
              {
                status: 'completed',
                title: 'Recebimento Confirmado',
                description: 'Você confirmou que recebeu todos os produtos em perfeito estado. Saldo liberado ao vendedor.',
                date: nowStr,
                completed: true,
              },
            ],
          };
        }
        return order;
      })
    );
    showToast('Recebimento confirmado! Agora você pode avaliar o vendedor e ganhar Moedas BM Shop.', 'success');
  };

  // Add Review
  const addReview = (
    productId: string,
    rating: number,
    comment: string,
    aspects: { quality: number; shippingSpeed: number; packaging: number; sellerService: number },
    images: string[] = [],
    variationBought?: string
  ) => {
    const newReview: Review = {
      id: generateRandomId('rev'),
      productId,
      userId: userProfile.id,
      userName: userProfile.name,
      userAvatar: userProfile.avatar,
      rating,
      date: 'Hoje',
      comment,
      variationBought,
      helpfulCount: 0,
      userLiked: false,
      images,
      verifiedPurchase: true,
      aspectRatings: aspects,
    };

    setReviews((prev) => ({
      ...prev,
      [productId]: [newReview, ...(prev[productId] || [])],
    }));

    // Update product rating and review count
    setProducts((prev) =>
      prev.map((p) => {
        if (p.id === productId) {
          const currentReviews = reviews[productId] || [];
          const allRatings = [rating, ...currentReviews.map((r) => r.rating)];
          const newAvg = Number((allRatings.reduce((a, b) => a + b, 0) / allRatings.length).toFixed(1));
          return {
            ...p,
            rating: newAvg,
            reviewCount: p.reviewCount + 1,
          };
        }
        return p;
      })
    );

    // Reward user with 10 BM Shop coins
    setUserProfile((prev) => ({
      ...prev,
      coins: prev.coins + 10,
    }));

    try {
      confetti({ particleCount: 70, spread: 60, origin: { y: 0.6 } });
    } catch {}

    showToast('Avaliação enviada com sucesso! Você ganhou +10 Moedas BM Shop 🪙', 'success', 'Obrigado pelo Feedback!');
  };

  const toggleHelpfulReview = (productId: string, reviewId: string) => {
    setReviews((prev) => {
      const prodReviews = prev[productId] || [];
      const updated = prodReviews.map((rev) => {
        if (rev.id === reviewId) {
          const isLiked = rev.userLiked;
          return {
            ...rev,
            userLiked: !isLiked,
            helpfulCount: isLiked ? rev.helpfulCount - 1 : rev.helpfulCount + 1,
          };
        }
        return rev;
      });
      return { ...prev, [productId]: updated };
    });
  };

  // Open Chat with Seller
  const openChatWithSeller = (
    sellerId: string,
    sellerName: string,
    sellerAvatar: string,
    productContext?: Product
  ) => {
    if (!sellerId || !sellerId.trim()) {
      setActiveChatThread(null);
      return;
    }

    const safeAvatar =
      sellerAvatar && sellerAvatar.trim() !== ''
        ? sellerAvatar
        : 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=150&auto=format&fit=crop&q=80';

    let thread = chatThreads.find((t) => t.sellerId === sellerId);

    if (!thread) {
      thread = {
        id: `thread_${sellerId}`,
        sellerId,
        sellerName: sellerName && sellerName.trim() !== '' ? sellerName : 'Vendedor BM Shop',
        sellerAvatar: safeAvatar,
        lastMessage: 'Conversa iniciada',
        lastMessageTime: 'Agora',
        unreadCount: 0,
        productId: productContext?.id,
        productTitle: productContext?.title,
        productPrice: productContext?.price,
        productImage: productContext?.images?.[0] || undefined,
        messages: [
          {
            id: generateRandomId('msg'),
            threadId: `thread_${sellerId}`,
            senderId: 'system',
            senderName: 'Garantia BM Shop',
            text: '🔒 Para sua segurança e proteção contra golpes, nunca realize transferências fora da plataforma BM Shop. Suas compras contam com a Garantia de Reembolso.',
            timestamp: 'Agora',
            isRead: true,
          },
        ],
      };
      setChatThreads((prev) => [thread!, ...prev]);
    } else if (productContext) {
      // Update thread with current product context if opened from a product
      thread = {
        ...thread,
        unreadCount: 0,
        productId: productContext.id,
        productTitle: productContext.title,
        productPrice: productContext.price,
        productImage: productContext.images?.[0] || thread.productImage || undefined,
      };
      setChatThreads((prev) => prev.map((t) => (t.id === thread!.id ? thread! : t)));
    } else if (thread.unreadCount > 0) {
      thread = { ...thread, unreadCount: 0 };
      setChatThreads((prev) => prev.map((t) => (t.id === thread!.id ? thread! : t)));
    }

    setActiveChatThread(thread);
    setIsChatOpen(true);
  };

  // Open Support Chat (Customer Help)
  const openSupportChat = () => {
    const supportSellerId = 'support_bmshop';
    const supportThreadId = 'thread_support_bmshop';
    let thread = chatThreads.find((t) => t.sellerId === supportSellerId);

    if (!thread) {
      thread = {
        id: supportThreadId,
        sellerId: supportSellerId,
        sellerName: 'Suporte',
        sellerAvatar: '',
        isOfficial: true,
        lastMessage: 'Canal de ajuda e atendimento ao cliente',
        lastMessageTime: 'Agora',
        unreadCount: 0,
        messages: [
          {
            id: generateRandomId('msg'),
            threadId: supportThreadId,
            senderId: 'system',
            senderName: 'Suporte BM Shop',
            text: 'Olá! Precisa de ajuda? Envie suas dúvidas sobre pedidos, entregas, pagamentos ou sua conta aqui no Suporte.',
            timestamp: 'Agora',
            isRead: true,
          },
        ],
      };
      setChatThreads((prev) => [thread!, ...prev]);
    } else if (thread.unreadCount > 0) {
      thread = { ...thread, unreadCount: 0 };
      setChatThreads((prev) => prev.map((t) => (t.id === thread!.id ? thread! : t)));
    }

    setActiveChatThread(thread);
    setIsChatOpen(true);
  };

  // Admin reply inside Support thread
  const sendSupportReply = (text: string) => {
    const clean = text.trim();
    if (!clean) return;
    const supportSellerId = 'support_bmshop';
    const supportThreadId = 'thread_support_bmshop';
    const nowTime = new Date().toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' });

    const replyMsg: ChatMessage = {
      id: generateRandomId('msg'),
      threadId: supportThreadId,
      senderId: 'seller',
      senderName: 'Suporte',
      text: clean,
      timestamp: nowTime,
      isRead: false,
    };

    setChatThreads((prev) => {
      const exists = prev.some((t) => t.sellerId === supportSellerId);
      if (!exists) {
        const newThread: ChatThread = {
          id: supportThreadId,
          sellerId: supportSellerId,
          sellerName: 'Suporte',
          sellerAvatar: '',
          isOfficial: true,
          lastMessage: clean,
          lastMessageTime: nowTime,
          unreadCount: 1,
          messages: [
            {
              id: generateRandomId('msg'),
              threadId: supportThreadId,
              senderId: 'system',
              senderName: 'Suporte BM Shop',
              text: 'Olá! Precisa de ajuda? Envie suas dúvidas sobre pedidos, entregas, pagamentos ou sua conta aqui no Suporte.',
              timestamp: 'Agora',
              isRead: true,
            },
            replyMsg,
          ],
        };
        return [newThread, ...prev];
      }
      return prev.map((t) =>
        t.sellerId === supportSellerId
          ? {
              ...t,
              lastMessage: clean,
              lastMessageTime: nowTime,
              unreadCount: (t.unreadCount || 0) + 1,
              messages: [...t.messages, replyMsg],
            }
          : t
      );
    });

    showToast('Resposta enviada para o cliente no Suporte!', 'success');
  };

  // Send Chat Message with automated Smart Seller AI Reply simulation
  const sendChatMessage = (
    threadId: string,
    text: string,
    offerPrice?: number,
    imageAttachment?: string
  ) => {
    const userMsgId = generateRandomId('msg');
    const nowTime = new Date().toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' });

    const thread = chatThreads.find((t) => t.id === threadId);
    const activeProduct = thread?.productId ? products.find((p) => p.id === thread.productId) : null;

    const userMessage: ChatMessage = {
      id: userMsgId,
      threadId,
      senderId: 'user',
      senderName: userProfile.name,
      text,
      timestamp: nowTime,
      isOffer: !!offerPrice,
      offerPrice,
      offerStatus: offerPrice ? 'pending' : undefined,
      productId: thread?.productId,
      productSnippet: activeProduct
        ? {
            title: activeProduct.title,
            price: activeProduct.price,
            imageUrl: activeProduct.images[0],
          }
        : undefined,
      imageAttachment,
      isRead: true,
    };

    setChatThreads((prev) =>
      prev.map((t) => {
        if (t.id === threadId) {
          return {
            ...t,
            lastMessage: offerPrice ? `Proposta de oferta: R$ ${offerPrice.toFixed(2)}` : text,
            lastMessageTime: nowTime,
            messages: [...t.messages, userMessage],
          };
        }
        return t;
      })
    );

    // Simulated Smart Seller / Support auto-reply
    setTimeout(() => {
      const isSupportThread = thread?.sellerId === 'support_bmshop';
      let sellerReplyText = isSupportThread
        ? 'Recebemos sua dúvida no Suporte! Nossa equipe já está analisando sua solicitação e responderá por aqui em instantes. 😊'
        : 'Olá! Obrigado pelo contato. Como podemos te ajudar mais com este produto?';
      const lower = text.toLowerCase();

      if (isSupportThread) {
        if (lower.includes('pedido') || lower.includes('rastre')) {
          sellerReplyText = 'Recebemos sua solicitação sobre o pedido! Você pode acompanhar cada etapa em "Meus Pedidos" e nossa equipe de Suporte também já está verificando por aqui. 📦';
        } else if (lower.includes('pagamento') || lower.includes('reembolso') || lower.includes('pix')) {
          sellerReplyText = 'Sua dúvida sobre pagamento/reembolso foi registrada no Suporte! Lembrando que suas compras contam com a Garantia BM Shop até a entrega confirmada. 🛡️';
        } else if (lower.includes('cupom') || lower.includes('conta') || lower.includes('endereço')) {
          sellerReplyText = 'Recebemos sua dúvida! Você pode conferir seus cupons na aba "Ofertas" e atualizar seu endereço em "Conta". Caso precise de algo específico, nossa equipe responde em breve.';
        }
      } else if (offerPrice) {
        sellerReplyText = `Recebemos sua proposta de oferta de R$ ${offerPrice.toFixed(2)}! Analisamos aqui e aceitamos para fechar agora. Pode prosseguir com o pedido no carrinho! 😊`;
      } else if (lower.includes('disponível') || lower.includes('estoque') || lower.includes('tem')) {
        sellerReplyText = 'Sim, temos estoque à pronta entrega! Fazendo o pedido agora, enviamos no próximo dia útil com código de rastreamento. 🚀';
      } else if (lower.includes('desconto') || lower.includes('cupom') || lower.includes('menor preço')) {
        sellerReplyText = 'Você pode aplicar os cupons de frete grátis e moedas da BM Shop no checkout! Temos também cupons ativos na página inicial da loja. 🏷️';
      } else if (lower.includes('original') || lower.includes('garantia') || lower.includes('nota')) {
        sellerReplyText = 'Todos os nossos produtos são 100% originais com nota fiscal e garantia com cobertura da Garantia BM Shop! 🛡️';
      } else if (lower.includes('envio') || lower.includes('prazo') || lower.includes('frete')) {
        sellerReplyText = 'O envio é realizado pela transportadora oficial BM Log, com entrega rápida e rastreio passo a passo atualizado no seu app! 📦';
      } else if (imageAttachment) {
        sellerReplyText = 'Obrigado por enviar a foto! Analisamos a imagem e o produto é exatamente correspondente ao modelo que temos em estoque.';
      }

      const sellerMsgId = generateRandomId('msg');
      const sellerTime = new Date().toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' });

      const sellerReply: ChatMessage = {
        id: sellerMsgId,
        threadId,
        senderId: 'seller',
        senderName: thread?.sellerName || 'Vendedor',
        text: sellerReplyText,
        timestamp: sellerTime,
        isRead: true,
      };

      setChatThreads((prev) =>
        prev.map((t) => {
          if (t.id === threadId) {
            return {
              ...t,
              lastMessage: sellerReplyText,
              lastMessageTime: sellerTime,
              messages: [
                ...t.messages.map((m) =>
                  m.id === userMsgId && m.isOffer ? { ...m, offerStatus: 'accepted' as const } : m
                ),
                sellerReply,
              ],
            };
          }
          return t;
        })
      );
    }, 1200);
  };

  const respondToOffer = (threadId: string, messageId: string, accept: boolean) => {
    setChatThreads((prev) =>
      prev.map((t) => {
        if (t.id === threadId) {
          return {
            ...t,
            messages: t.messages.map((m) =>
              m.id === messageId ? { ...m, offerStatus: accept ? ('accepted' as const) : ('declined' as const) } : m
            ),
          };
        }
        return t;
      })
    );
    showToast(accept ? 'Oferta aceita pelo vendedor!' : 'Oferta recusada', accept ? 'success' : 'info');
  };

  const totalUnreadChatCount = chatThreads.reduce((acc, t) => acc + (t.unreadCount || 0), 0);

  // Role detection
  const isAdmin =
    isAuthenticated &&
    (userProfile.email.toLowerCase() === ADMIN_EMAIL.toLowerCase() || userProfile.role === 'admin');

  // Authentication methods
  const login = (email: string, password?: string, name?: string, requestedRole?: 'admin' | 'customer') => {
    const cleanEmail = email.trim().toLowerCase();

    // Check if logging in as Master Admin
    if (cleanEmail === ADMIN_EMAIL.toLowerCase()) {
      const adminUser: UserProfile = {
        ...adminUserProfile,
        email: ADMIN_EMAIL,
        role: 'admin',
      };
      setUserProfile(adminUser);
      setIsAuthenticated(true);
      setAdminViewMode('admin_dashboard');
      setAdminActiveTab('overview');
      localStorage.setItem('bmshop_auth', 'true');
      localStorage.setItem('bmshop_user', JSON.stringify(adminUser));
      showToast(`Bem-vinda, Carmen Helena! Acesso master concedido ao Painel Administrativo.`, 'success', 'Login de Administrador');
      confetti({ particleCount: 50, spread: 70, origin: { y: 0.6 } });
      return { success: true };
    }

    // If requestedRole was explicitly 'admin' but email doesn't match
    if (requestedRole === 'admin') {
      showToast(`Acesso negado! O e-mail informado não possui privilégios de Administrador. O admin exclusivo é: ${ADMIN_EMAIL}`, 'error', 'Acesso Restrito');
      return {
        success: false,
        error: `Apenas o e-mail oficial ${ADMIN_EMAIL} possui permissão para acessar a área administrativa.`,
      };
    }

    // Customer Login
    const customerUser: UserProfile = {
      id: userProfile.id || generateRandomId('user_'),
      name: name || (cleanEmail === 'lucas.silva@email.com' ? 'Lucas Silva' : cleanEmail.split('@')[0]),
      email: cleanEmail,
      avatar: cleanEmail === 'lucas.silva@email.com'
        ? initialUserProfile.avatar
        : 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=150&auto=format&fit=crop&q=80',
      role: 'customer',
      coins: userProfile.email === cleanEmail ? userProfile.coins : 250,
      walletBalance: userProfile.email === cleanEmail ? userProfile.walletBalance : 120.0,
      addresses: userProfile.addresses.length > 0 ? userProfile.addresses : initialUserProfile.addresses,
      claimedCoupons: userProfile.claimedCoupons.length > 0 ? userProfile.claimedCoupons : ['COUPON_FRETE_01', 'COUPON_DESC_20'],
    };

    setUserProfile(customerUser);
    setIsAuthenticated(true);
    setCurrentView('marketplace');
    localStorage.setItem('bmshop_auth', 'true');
    localStorage.setItem('bmshop_user', JSON.stringify(customerUser));
    showToast(`Bem-vindo(a), ${customerUser.name}! Aproveite o frete grátis e promoções BM Shop Brumadinho.`, 'success', 'Login Concluído');
    return { success: true };
  };

  const logout = () => {
    setIsAuthenticated(false);
    setUserProfile(initialUserProfile);
    setAdminViewMode('client_preview');
    setSelectedProduct(null);
    setIsCartOpen(false);
    setIsChatOpen(false);
    setIsCheckoutOpen(false);
    setCurrentView('login');
    localStorage.setItem('bmshop_auth', 'false');
    localStorage.setItem('bmshop_user', JSON.stringify(initialUserProfile));
    showToast('Você saiu com segurança da sua conta.', 'info', 'Desconectado');
  };

  // Admin Catalog Management
  const updateProduct = (productId: string, updates: Partial<Product>) => {
    setProducts((prev) => {
      const current = prev.find((p) => p.id === productId);
      if (
        current &&
        updates.price !== undefined &&
        updates.price < current.price &&
        monitoredProductIds.includes(productId)
      ) {
        showToast(
          `🔥 OPORTUNIDADE! O preço de "${current.title.slice(0, 32)}..." baixou de ${formatBRL(current.price)} para ${formatBRL(updates.price)}!`,
          'success',
          '📉 Preço Baixou!'
        );
      }
      const updated = prev.map((p) => (p.id === productId ? { ...p, ...updates } : p));
      localStorage.setItem('bmshop_products', JSON.stringify(updated));
      return updated;
    });
    showToast('Produto atualizado com sucesso no catálogo!', 'success');
  };

  const deleteProduct = (productId: string) => {
    setProducts((prev) => {
      const updated = prev.filter((p) => p.id !== productId);
      localStorage.setItem('bmshop_products', JSON.stringify(updated));
      return updated;
    });
    showToast('Produto excluído com sucesso do marketplace!', 'info');
  };

  // Admin Review Moderation
  const deleteReview = (productId: string, reviewId: string) => {
    setReviews((prev) => {
      const prodReviews = prev[productId] || [];
      const updatedList = prodReviews.filter((r) => r.id !== reviewId);
      const updated = { ...prev, [productId]: updatedList };
      localStorage.setItem('bmshop_reviews', JSON.stringify(updated));
      return updated;
    });
    showToast('Avaliação removida pela moderação!', 'info');
  };

  const addAdminReviewReply = (productId: string, reviewId: string, replyText: string) => {
    setReviews((prev) => {
      const prodReviews = prev[productId] || [];
      const updatedList = prodReviews.map((r) => {
        if (r.id === reviewId) {
          return {
            ...r,
            sellerReply: {
              date: 'Hoje',
              comment: `[Moderação BM Shop]: ${replyText}`,
            },
          };
        }
        return r;
      });
      const updated = { ...prev, [productId]: updatedList };
      localStorage.setItem('bmshop_reviews', JSON.stringify(updated));
      return updated;
    });
    showToast('Resposta oficial da moderação publicada!', 'success');
  };

  // Admin Coupons Management
  const createCoupon = (couponData: Omit<Coupon, 'id' | 'claimed'>) => {
    const newCoupon: Coupon = {
      ...couponData,
      id: generateRandomId('COUPON_'),
      claimed: false,
    };
    setCoupons((prev) => {
      const updated = [newCoupon, ...prev];
      localStorage.setItem('bmshop_coupons', JSON.stringify(updated));
      return updated;
    });
    showToast(`Cupom "${newCoupon.code}" criado e disponível para todos os compradores!`, 'success');
  };

  const deleteCoupon = (couponId: string) => {
    setCoupons((prev) => {
      const updated = prev.filter((c) => c.id !== couponId);
      localStorage.setItem('bmshop_coupons', JSON.stringify(updated));
      return updated;
    });
    showToast('Cupom desativado com sucesso.', 'info');
  };

  // Admin Global Orders Control
  const updateOrderStatus = (orderId: string, newStatus: OrderStatus, trackingCode?: string) => {
    const flowOrder: OrderStatus[] = [
      'awaiting_payment',
      'paid',
      'preparing',
      'shipped',
      'delivered',
      'completed',
    ];
    const statusLabels: Record<OrderStatus, string> = {
      awaiting_payment: 'Aguardando Pagamento',
      paid: 'Pagamento Confirmado',
      preparing: 'Embalagem Pronta',
      shipped: 'Em Trânsito',
      delivered: 'Entregue',
      completed: 'Concluído & Custódia Liberada',
      cancelled: 'Cancelado',
    };

    const targetOrder = orders.find((o) => o.id === orderId);
    if (targetOrder && newStatus !== 'cancelled') {
      const currentIdx = flowOrder.indexOf(targetOrder.status);
      const newIdx = flowOrder.indexOf(newStatus);
      if (currentIdx >= newIdx) {
        showToast(
          `A etapa "${statusLabels[newStatus]}" já foi executada neste pedido.`,
          'info',
          'Etapa já concluída'
        );
        return;
      }
    }

    setOrders((prev) => {
      const updated = prev.map((ord) => {
        if (ord.id === orderId) {
          const updatedTimeline = [...ord.timeline];
          const statusMap: Record<OrderStatus, { title: string; desc: string }> = {
            awaiting_payment: { title: 'Aguardando Pagamento', desc: 'Aguardando confirmação do pagamento' },
            paid: { title: 'Pagamento Confirmado', desc: 'Garantia BM Shop ativada (Escrow retido)' },
            preparing: { title: 'Em Separação', desc: 'Embalagem e nota fiscal emitidas' },
            shipped: { title: 'Objeto Postado / Em Trânsito', desc: 'Carga em rota pela transportadora parceira' },
            delivered: { title: 'Objeto Entregue', desc: 'Confirmado no endereço de entrega' },
            completed: { title: 'Pedido Concluído', desc: 'Pagamento liberado para a conta do vendedor' },
            cancelled: { title: 'Pedido Cancelado', desc: 'Cancelado com reembolso estornado' },
          };
          const info = statusMap[newStatus];
          if (!updatedTimeline.some((ev) => ev.status === newStatus && ev.completed)) {
            updatedTimeline.push({
              status: newStatus,
              title: info.title,
              description: info.desc,
              date: 'Agora',
              completed: true,
            });
          }
          return {
            ...ord,
            status: newStatus,
            trackingCode: trackingCode || ord.trackingCode || (newStatus === 'shipped' ? generateTrackingCode() : undefined),
            timeline: updatedTimeline,
          };
        }
        return ord;
      });
      localStorage.setItem('bmshop_orders', JSON.stringify(updated));
      return updated;
    });
    showToast(
      `Etapa avançada para: ${statusLabels[newStatus]}`,
      'success',
      'Fluxo do Pedido Atualizado'
    );
  };

  const giftCoinsToUser = (amount: number) => {
    setUserProfile((prev) => {
      const updated = {
        ...prev,
        coins: prev.coins + amount,
      };
      localStorage.setItem('bmshop_user', JSON.stringify(updated));
      return updated;
    });
    showToast(`🎁 Bônus de ${amount} Moedas BM Shop creditado com sucesso!`, 'success', 'Bônus Creditado');
    confetti({ particleCount: 50, spread: 60, origin: { y: 0.6 } });
  };

  // Shipping Address Management
  const defaultAddress: ShippingAddress =
    (userProfile?.addresses &&
      (userProfile.addresses.find((a) => a.isDefault) || userProfile.addresses[0])) ||
    initialUserProfile.addresses[0];

  const addAddress = (address: Omit<ShippingAddress, 'id'>): ShippingAddress => {
    const newAddr: ShippingAddress = {
      ...address,
      id: generateRandomId('addr'),
      isDefault: address.isDefault || (userProfile.addresses?.length ?? 0) === 0,
    };

    setUserProfile((prev) => {
      const existing = prev.addresses || [];
      const normalized = newAddr.isDefault
        ? existing.map((a) => ({ ...a, isDefault: false }))
        : existing;
      const updated = {
        ...prev,
        addresses: newAddr.isDefault ? [newAddr, ...normalized] : [...normalized, newAddr],
      };
      localStorage.setItem('bmshop_user', JSON.stringify(updated));
      return updated;
    });

    showToast('Novo endereço de entrega salvo com sucesso!', 'success', 'Endereço Salvo');
    return newAddr;
  };

  const updateAddress = (addressId: string, updates: Omit<ShippingAddress, 'id'>) => {
    setUserProfile((prev) => {
      const existing = prev.addresses || [];
      let updatedAddresses = existing.map((addr) => {
        if (addr.id === addressId) {
          return { ...updates, id: addressId };
        }
        return updates.isDefault ? { ...addr, isDefault: false } : addr;
      });

      if (updatedAddresses.length > 0 && !updatedAddresses.some((a) => a.isDefault)) {
        updatedAddresses[0] = { ...updatedAddresses[0], isDefault: true };
      }

      const updated = {
        ...prev,
        addresses: updatedAddresses,
      };
      localStorage.setItem('bmshop_user', JSON.stringify(updated));
      return updated;
    });

    showToast('Alterações do endereço salvas com sucesso!', 'success', 'Endereço Atualizado');
  };

  const deleteAddress = (addressId: string) => {
    const currentAddresses = userProfile.addresses || [];
    if (currentAddresses.length <= 1) {
      showToast('Mantenha pelo menos um endereço de entrega cadastrado.', 'warning', 'Ação não permitida');
      return;
    }

    setUserProfile((prev) => {
      let remaining = (prev.addresses || []).filter((a) => a.id !== addressId);
      if (remaining.length > 0 && !remaining.some((a) => a.isDefault)) {
        remaining[0] = { ...remaining[0], isDefault: true };
      }
      const updated = {
        ...prev,
        addresses: remaining,
      };
      localStorage.setItem('bmshop_user', JSON.stringify(updated));
      return updated;
    });

    showToast('Endereço removido da sua conta.', 'info', 'Endereço Excluído');
  };

  const setDefaultAddress = (addressId: string) => {
    setUserProfile((prev) => {
      const updatedAddresses = (prev.addresses || []).map((a) => ({
        ...a,
        isDefault: a.id === addressId,
      }));
      const updated = {
        ...prev,
        addresses: updatedAddresses,
      };
      localStorage.setItem('bmshop_user', JSON.stringify(updated));
      return updated;
    });

    showToast('Endereço de entrega principal atualizado!', 'success');
  };

  // Filtered and sorted products
  const filteredProducts = products.filter((p) => {
    const matchesSearch =
      searchQuery.trim() === '' ||
      p.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.category.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.seller.name.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesCategory = selectedCategory === 'Todos' || p.category === selectedCategory;

    const matchesTag =
      selectedTag === 'Todos' ||
      (selectedTag === 'Frete Grátis' && p.freeShipping) ||
      (selectedTag === 'Ofertas Relâmpago' && p.isFlashDeal) ||
      (selectedTag === 'BM Mall' && p.seller.isOfficial) ||
      (selectedTag === 'Vendedor Indicado' && p.seller.isPreferred);

    return matchesSearch && matchesCategory && matchesTag;
  }).sort((a, b) => {
    if (sortBy === 'sales') return b.salesCount - a.salesCount;
    if (sortBy === 'price_asc') return a.price - b.price;
    if (sortBy === 'price_desc') return b.price - a.price;
    if (sortBy === 'rating') return b.rating - a.rating;
    return 0; // relevance
  });

  return (
    <MarketplaceContext.Provider
      value={{
        currentView,
        setCurrentView,
        selectedProduct,
        setSelectedProduct,
        products,
        searchQuery,
        setSearchQuery,
        selectedCategory,
        setSelectedCategory,
        selectedTag,
        setSelectedTag,
        sortBy,
        setSortBy,
        filteredProducts,
        addProduct,
        cart,
        addToCart,
        removeFromCart,
        updateCartQuantity,
        toggleCartItemSelection,
        toggleSelectAllCart,
        isCartOpen,
        setIsCartOpen,
        cartTotal,
        cartSelectedCount,
        lastAddedCartItem,
        coupons,
        appliedCoupon,
        setAppliedCoupon,
        claimCoupon,
        useCoins,
        setUseCoins,
        userProfile,
        defaultAddress,
        addAddress,
        updateAddress,
        deleteAddress,
        setDefaultAddress,
        isCheckoutOpen,
        setIsCheckoutOpen,
        activeOrderForPayment,
        setActiveOrderForPayment,
        orders,
        createOrderFromCart,
        payOrder,
        advanceOrderStage,
        confirmOrderReceipt,
        selectedOrderForTracking,
        setSelectedOrderForTracking,
        reviews,
        addReview,
        toggleHelpfulReview,
        reviewModalOrder,
        setReviewModalOrder,
        chatThreads,
        activeChatThread,
        setActiveChatThread,
        isChatOpen,
        setIsChatOpen,
        openChatWithSeller,
        openSupportChat,
        sendSupportReply,
        sendChatMessage,
        respondToOffer,
        totalUnreadChatCount,
        toasts,
        showToast,
        removeToast,
        favorites,
        toggleFavorite,
        // Price Monitoring
        monitoredProductIds,
        togglePriceMonitoring,
        simulatePriceDrop,
        // Authentication & Role
        isAuthenticated,
        isAdmin,
        login,
        logout,
        adminViewMode,
        setAdminViewMode,
        adminActiveTab,
        setAdminActiveTab,
        // Admin operations
        updateProduct,
        deleteProduct,
        deleteReview,
        addAdminReviewReply,
        createCoupon,
        deleteCoupon,
        updateOrderStatus,
        giftCoinsToUser,
      }}
    >
      {children}
    </MarketplaceContext.Provider>
  );
};

export const useMarketplace = () => {
  const context = useContext(MarketplaceContext);
  if (!context) {
    throw new Error('useMarketplace must be used within a MarketplaceProvider');
  }
  return context;
};
