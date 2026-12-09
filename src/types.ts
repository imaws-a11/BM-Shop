export interface Seller {
  id: string;
  name: string;
  avatar: string;
  rating: number;
  reviewCount: number;
  responseRate: number; // e.g. 98%
  responseTime: string; // e.g. "poucos minutos"
  location: string;
  isOfficial: boolean; // Loja Oficial / BM Mall
  isPreferred: boolean; // Vendedor Indicado
  joinedDate: string;
  productsCount: number;
  followersCount: number;
}

export interface ReviewAspects {
  quality: number;
  shippingSpeed: number;
  packaging: number;
  sellerService: number;
}

export interface Review {
  id: string;
  productId: string;
  userId: string;
  userName: string;
  userAvatar: string;
  rating: number;
  date: string;
  comment: string;
  variationBought?: string;
  helpfulCount: number;
  userLiked?: boolean;
  images?: string[];
  sellerReply?: {
    date: string;
    comment: string;
  };
  verifiedPurchase: boolean;
  aspectRatings?: ReviewAspects;
}

export interface ProductVariation {
  id: string;
  name: string;
  price?: number;
  stock: number;
  imageUrl?: string;
}

export interface Product {
  id: string;
  title: string;
  price: number;
  originalPrice: number;
  discountPercentage: number;
  rating: number;
  reviewCount: number;
  salesCount: number;
  stock: number;
  category: string;
  images: string[];
  description: string;
  specifications: Record<string, string>;
  seller: Seller;
  tags: string[];
  variations?: {
    name: string; // e.g. "Cor" or "Tamanho" or "Capacidade"
    options: ProductVariation[];
  };
  isFlashDeal?: boolean;
  flashDealSoldPercentage?: number;
  freeShipping: boolean;
  installments: {
    count: number;
    value: number;
    interestFree: boolean;
  };
}

export interface CartItem {
  id: string;
  productId: string;
  product: Product;
  quantity: number;
  selected: boolean;
  selectedVariation?: ProductVariation;
}

export interface Coupon {
  id: string;
  code: string;
  title: string;
  description: string;
  type: 'discount_percentage' | 'discount_fixed' | 'free_shipping';
  value: number;
  minSpend: number;
  maxDiscount?: number;
  expiresAt: string;
  claimed: boolean;
}

export interface ChatMessage {
  id: string;
  threadId: string;
  senderId: string; // 'user' | 'seller' | 'system'
  senderName: string;
  text: string;
  timestamp: string;
  isOffer?: boolean;
  offerPrice?: number;
  offerStatus?: 'pending' | 'accepted' | 'declined';
  productId?: string;
  productSnippet?: {
    title: string;
    price: number;
    imageUrl: string;
  };
  imageAttachment?: string;
  isRead: boolean;
}

export interface ChatThread {
  id: string;
  sellerId: string;
  sellerName: string;
  sellerAvatar: string;
  isOfficial?: boolean;
  isPreferred?: boolean;
  lastMessage: string;
  lastMessageTime: string;
  unreadCount: number;
  productId?: string;
  productTitle?: string;
  productPrice?: number;
  productImage?: string;
  messages: ChatMessage[];
}

export type PaymentMethod = 'pix' | 'credit_card' | 'boleto' | 'bmpay';

export type OrderStatus =
  | 'awaiting_payment'
  | 'paid'
  | 'preparing'
  | 'shipped'
  | 'delivered'
  | 'completed'
  | 'cancelled';

export interface OrderTimelineEvent {
  status: OrderStatus;
  title: string;
  description: string;
  date: string;
  completed: boolean;
}

export interface ShippingAddress {
  id: string;
  name: string;
  phone: string;
  street: string;
  number: string;
  complement?: string;
  neighborhood: string;
  city: string;
  state: string;
  zipCode: string;
  isDefault: boolean;
}

export interface Order {
  id: string;
  orderNumber: string;
  createdAt: string;
  items: {
    product: Product;
    quantity: number;
    price: number;
    variation?: ProductVariation;
  }[];
  seller: Seller;
  totalProductsAmount: number;
  shippingFee: number;
  couponDiscount: number;
  coinsDiscount: number;
  totalPaid: number;
  status: OrderStatus;
  paymentMethod: PaymentMethod;
  paymentDetails?: {
    pixCode?: string;
    pixQrCodeUrl?: string;
    cardLast4?: string;
    installments?: number;
    boletoBarcode?: string;
  };
  shippingAddress: ShippingAddress;
  trackingCode?: string;
  estimatedDelivery: string;
  timeline: OrderTimelineEvent[];
  isReviewed?: boolean;
}

export interface UserProfile {
  id: string;
  name: string;
  email: string;
  avatar: string;
  role: 'admin' | 'customer';
  coins: number;
  walletBalance: number;
  addresses: ShippingAddress[];
  claimedCoupons: string[];
}
