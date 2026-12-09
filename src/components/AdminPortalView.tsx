import React, { useState, useRef, useEffect } from 'react';
import { useMarketplace } from '../context/MarketplaceContext';
import { ADMIN_EMAIL } from '../data/mockData';
import { formatBRL } from '../utils/formatters';
import {
  LayoutDashboard,
  Package,
  ShoppingCart,
  Star,
  Ticket,
  Users,
  ShieldCheck,
  TrendingUp,
  DollarSign,
  Plus,
  Trash2,
  Edit,
  Eye,
  CheckCircle2,
  Clock,
  Truck,
  AlertCircle,
  Sparkles,
  LogOut,
  Search,
  ExternalLink,
  MessageSquare,
  Gift,
  Coins,
  Store,
  ChevronRight,
  Filter,
  Headphones,
  Send,
} from 'lucide-react';
import { Product, Coupon, OrderStatus } from '../types';

export const AdminPortalView: React.FC = () => {
  const {
    userProfile,
    logout,
    adminActiveTab,
    setAdminActiveTab,
    setAdminViewMode,
    products,
    updateProduct,
    deleteProduct,
    addProduct,
    orders,
    updateOrderStatus,
    reviews,
    deleteReview,
    addAdminReviewReply,
    coupons,
    createCoupon,
    deleteCoupon,
    giftCoinsToUser,
    chatThreads,
    sendSupportReply,
    showToast,
  } = useMarketplace();

  // Search & Filters inside tabs
  const [productSearch, setProductSearch] = useState('');
  const [orderStatusFilter, setOrderStatusFilter] = useState<string>('all');
  const [reviewRatingFilter, setReviewRatingFilter] = useState<string>('all');

  // Modals & form states
  const [showAddProductModal, setShowAddProductModal] = useState(false);
  const [showAddCouponModal, setShowAddCouponModal] = useState(false);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);
  const [replyingReview, setReplyingReview] = useState<{ productId: string; reviewId: string } | null>(null);
  const [replyText, setReplyText] = useState('');
  const [supportReplyText, setSupportReplyText] = useState('');
  const [justExecutedStep, setJustExecutedStep] = useState<string | null>(null);
  const stepTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (stepTimerRef.current) clearTimeout(stepTimerRef.current);
    };
  }, []);

  const ORDER_FLOW_STAGES: OrderStatus[] = [
    'awaiting_payment',
    'paid',
    'preparing',
    'shipped',
    'delivered',
    'completed',
  ];

  const ADMIN_WORKFLOW_STEPS: {
    status: OrderStatus;
    actionLabel: string;
    doneLabel: string;
    emoji: string;
    pendingClass: string;
  }[] = [
    {
      status: 'paid',
      actionLabel: 'Confirmar Pagamento',
      doneLabel: 'Pagamento Confirmado',
      emoji: '✓',
      pendingClass: 'bg-slate-700 hover:bg-slate-600 text-slate-100 border border-slate-600',
    },
    {
      status: 'preparing',
      actionLabel: 'Embalagem Pronta',
      doneLabel: 'Embalagem Pronta',
      emoji: '📦',
      pendingClass: 'bg-slate-700 hover:bg-slate-600 text-slate-100 border border-slate-600',
    },
    {
      status: 'shipped',
      actionLabel: 'Despachar & Gerar Rastreio',
      doneLabel: 'Despachado',
      emoji: '🚚',
      pendingClass: 'bg-blue-600/90 hover:bg-blue-500 text-white border border-blue-500/60',
    },
    {
      status: 'delivered',
      actionLabel: 'Confirmar Entrega',
      doneLabel: 'Entrega Confirmada',
      emoji: '🏠',
      pendingClass: 'bg-emerald-600/90 hover:bg-emerald-500 text-white border border-emerald-500/60',
    },
    {
      status: 'completed',
      actionLabel: 'Concluir & Liberar Custódia',
      doneLabel: 'Custódia Liberada',
      emoji: '💰',
      pendingClass: 'bg-amber-500 hover:bg-amber-400 text-slate-950 border border-amber-400',
    },
  ];

  const handleAdvanceOrderStep = (orderId: string, status: OrderStatus) => {
    updateOrderStatus(orderId, status);
    const key = `${orderId}:${status}`;
    setJustExecutedStep(key);
    if (stepTimerRef.current) clearTimeout(stepTimerRef.current);
    stepTimerRef.current = setTimeout(() => {
      setJustExecutedStep((prev) => (prev === key ? null : prev));
    }, 1800);
  };

  // New product form
  const [newTitle, setNewTitle] = useState('');
  const [newPrice, setNewPrice] = useState('');
  const [newOriginalPrice, setNewOriginalPrice] = useState('');
  const [newCategory, setNewCategory] = useState('Eletrônicos');
  const [newStock, setNewStock] = useState('100');
  const [newImageUrl, setNewImageUrl] = useState('https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=800&auto=format&fit=crop&q=80');
  const [newDescription, setNewDescription] = useState('');
  const [newFreeShipping, setNewFreeShipping] = useState(true);
  const [newIsFlashDeal, setNewIsFlashDeal] = useState(false);

  // New coupon form
  const [newCouponCode, setNewCouponCode] = useState('');
  const [newCouponTitle, setNewCouponTitle] = useState('');
  const [newCouponDesc, setNewCouponDesc] = useState('');
  const [newCouponType, setNewCouponType] = useState<'discount_fixed' | 'discount_percentage' | 'free_shipping'>('discount_fixed');
  const [newCouponValue, setNewCouponValue] = useState('15');
  const [newCouponMinSpend, setNewCouponMinSpend] = useState('50');

  // Metrics calculations
  const totalRevenue = orders.reduce((acc, o) => acc + o.totalPaid, 0);
  const escrowBalance = orders
    .filter((o) => o.status === 'paid' || o.status === 'preparing' || o.status === 'shipped')
    .reduce((acc, o) => acc + o.totalPaid, 0);
  const totalProductsCount = products.length;
  const totalOrdersCount = orders.length;

  // Flatten all reviews for review moderation tab
  const allReviewsList = Object.entries(reviews).flatMap(([productId, revList]) => {
    const prod = products.find((p) => p.id === productId);
    const list = Array.isArray(revList) ? (revList as any[]) : [];
    return list.map((r) => ({
      ...r,
      productTitle: prod ? prod.title : 'Produto Removido',
      productImage: prod && prod.images[0] ? prod.images[0] : '',
    }));
  });

  const averageRating =
    allReviewsList.length > 0
      ? (allReviewsList.reduce((acc, r) => acc + r.rating, 0) / allReviewsList.length).toFixed(1)
      : '5.0';

  // Handlers
  const resetProductForm = () => {
    setEditingProduct(null);
    setNewTitle('');
    setNewPrice('');
    setNewOriginalPrice('');
    setNewCategory('Eletrônicos');
    setNewStock('100');
    setNewImageUrl('https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=800&auto=format&fit=crop&q=80');
    setNewDescription('');
    setNewFreeShipping(true);
    setNewIsFlashDeal(false);
  };

  const handleOpenAddProduct = () => {
    resetProductForm();
    setShowAddProductModal(true);
  };

  const handleOpenEditProduct = (product: Product) => {
    setEditingProduct(product);
    setNewTitle(product.title);
    setNewPrice(product.price.toFixed(2).replace('.', ','));
    setNewOriginalPrice(product.originalPrice ? product.originalPrice.toFixed(2).replace('.', ',') : '');
    setNewCategory(product.category || 'Eletrônicos');
    setNewStock(String(product.stock ?? 0));
    setNewImageUrl(
      product.images?.[0] && product.images[0].trim() !== ''
        ? product.images[0]
        : 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=800&auto=format&fit=crop&q=80'
    );
    setNewDescription(product.description || '');
    setNewFreeShipping(Boolean(product.freeShipping));
    setNewIsFlashDeal(Boolean(product.isFlashDeal));
    setShowAddProductModal(true);
  };

  const handleSaveNewProduct = (e: React.FormEvent) => {
    e.preventDefault();
    const priceNum = parseFloat(newPrice.replace(',', '.'));
    const origPriceNum = newOriginalPrice ? parseFloat(newOriginalPrice.replace(',', '.')) : priceNum * 1.35;
    const stockNum = Math.max(0, parseInt(newStock, 10) || 0);

    if (!newTitle.trim()) {
      showToast('Digite o título do produto.', 'warning');
      return;
    }

    if (isNaN(priceNum) || priceNum <= 0) {
      showToast('Digite um valor de preço válido.', 'warning');
      return;
    }

    const discountPct = origPriceNum > priceNum ? Math.round(((origPriceNum - priceNum) / origPriceNum) * 100) : 0;
    const primaryImg =
      newImageUrl && newImageUrl.trim() !== ''
        ? newImageUrl.trim()
        : 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=800&auto=format&fit=crop&q=80';

    if (editingProduct) {
      const installmentCount = editingProduct.installments?.count || 6;
      updateProduct(editingProduct.id, {
        title: newTitle.trim(),
        price: priceNum,
        originalPrice: origPriceNum,
        discountPercentage: discountPct,
        stock: stockNum,
        category: newCategory,
        images: [primaryImg, ...(editingProduct.images?.slice(1) || [])],
        description: newDescription.trim() || editingProduct.description,
        freeShipping: newFreeShipping,
        isFlashDeal: newIsFlashDeal,
        flashDealSoldPercentage: newIsFlashDeal
          ? editingProduct.flashDealSoldPercentage || 35
          : undefined,
        installments: {
          count: installmentCount,
          value: Number((priceNum / installmentCount).toFixed(2)),
          interestFree: editingProduct.installments?.interestFree ?? true,
        },
      });
    } else {
      addProduct({
        title: newTitle.trim(),
        price: priceNum,
        originalPrice: origPriceNum,
        discountPercentage: discountPct,
        stock: stockNum,
        category: newCategory,
        images: [primaryImg],
        description: newDescription.trim() || 'Produto cadastrado via Painel Master BM Shop.',
        specifications: { 'Origem': 'Nacional / Brumadinho', 'Garantia': '90 dias' },
        tags: [newCategory, newFreeShipping ? 'Frete Grátis' : ''],
        isFlashDeal: newIsFlashDeal,
        flashDealSoldPercentage: newIsFlashDeal ? 35 : undefined,
        freeShipping: newFreeShipping,
        installments: {
          count: 6,
          value: Number((priceNum / 6).toFixed(2)),
          interestFree: true,
        },
      });
    }

    setShowAddProductModal(false);
    resetProductForm();
  };

  const handleSaveCoupon = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newCouponCode.trim() || !newCouponTitle.trim()) {
      showToast('Preencha o código e o título do cupom.', 'warning');
      return;
    }

    createCoupon({
      code: newCouponCode.toUpperCase().trim(),
      title: newCouponTitle.trim(),
      description: newCouponDesc.trim() || 'Cupom exclusivo BM Shop Brumadinho',
      type: newCouponType,
      value: parseFloat(newCouponValue) || 10,
      minSpend: parseFloat(newCouponMinSpend) || 0,
      expiresAt: '2026-12-31',
    });

    setShowAddCouponModal(false);
    setNewCouponCode('');
    setNewCouponTitle('');
    setNewCouponDesc('');
  };

  const handleSendModerationReply = (productId: string, reviewId: string) => {
    if (!replyText.trim()) return;
    addAdminReviewReply(productId, reviewId, replyText);
    setReplyingReview(null);
    setReplyText('');
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#0f172a] text-slate-100 selection:bg-emerald-500 selection:text-white">
      {/* Top Admin Executive Bar */}
      <header className="sticky top-0 z-40 bg-slate-900 border-b border-slate-800 shadow-xl backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-4 py-3 flex flex-wrap items-center justify-between gap-4">
          
          {/* Brand & Admin Identity */}
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-emerald-600 to-teal-500 text-white flex items-center justify-center shadow-lg shadow-emerald-500/20">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="font-extrabold text-lg tracking-tight text-white">BM Shop Gestão Central</span>
                <span className="text-[10px] font-black uppercase tracking-wider bg-emerald-600 text-white px-2 py-0.5 rounded-full shadow-xs">
                  Master Admin
                </span>
              </div>
              <div className="text-xs text-slate-400 flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping"></span>
                <span>Logada como: </span>
                <strong className="text-slate-200">{ADMIN_EMAIL}</strong>
              </div>
            </div>
          </div>

          {/* Top Actions: Client Mode Preview & Logout */}
          <div className="flex items-center gap-3">
            <button
              onClick={() => setAdminViewMode('client_preview')}
              id="btn-preview-marketplace"
              className="flex items-center gap-2 px-3.5 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 hover:text-white text-xs font-bold border border-slate-700 transition-all shadow-sm cursor-pointer"
              title="Acessar o marketplace na perspectiva do cliente comprador"
            >
              <Eye className="w-4 h-4 text-emerald-400" />
              <span>Ver App do Cliente</span>
            </button>

            <button
              onClick={logout}
              id="btn-admin-logout"
              className="flex items-center gap-1.5 px-3 py-2 rounded-xl bg-red-500/10 hover:bg-red-500/20 text-red-400 hover:text-red-300 text-xs font-bold border border-red-500/20 transition-all cursor-pointer"
            >
              <LogOut className="w-4 h-4" />
              <span>Sair</span>
            </button>
          </div>
        </div>

        {/* Navigation Tabs Bar */}
        <div className="max-w-7xl mx-auto px-4 flex items-center gap-2 overflow-x-auto border-t border-slate-800/80 py-2 scrollbar-none">
          <button
            onClick={() => setAdminActiveTab('overview')}
            className={`flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-bold whitespace-nowrap transition-all cursor-pointer ${
              adminActiveTab === 'overview'
                ? 'bg-emerald-600 text-white shadow-md shadow-emerald-600/25'
                : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800'
            }`}
          >
            <LayoutDashboard className="w-4 h-4" />
            <span>Visão Geral & Métricas</span>
          </button>

          <button
            onClick={() => setAdminActiveTab('products')}
            className={`flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-bold whitespace-nowrap transition-all cursor-pointer ${
              adminActiveTab === 'products'
                ? 'bg-emerald-600 text-white shadow-md shadow-emerald-600/25'
                : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800'
            }`}
          >
            <Package className="w-4 h-4" />
            <span>Catálogo de Produtos ({products.length})</span>
          </button>

          <button
            onClick={() => setAdminActiveTab('orders')}
            className={`flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-bold whitespace-nowrap transition-all cursor-pointer ${
              adminActiveTab === 'orders'
                ? 'bg-emerald-600 text-white shadow-md shadow-emerald-600/25'
                : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800'
            }`}
          >
            <ShoppingCart className="w-4 h-4" />
            <span>Gestão de Pedidos & Custódia ({orders.length})</span>
          </button>

          <button
            onClick={() => setAdminActiveTab('reviews')}
            className={`flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-bold whitespace-nowrap transition-all cursor-pointer ${
              adminActiveTab === 'reviews'
                ? 'bg-emerald-600 text-white shadow-md shadow-emerald-600/25'
                : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800'
            }`}
          >
            <Star className="w-4 h-4" />
            <span>Moderação de Avaliações ({allReviewsList.length})</span>
          </button>

          <button
            onClick={() => setAdminActiveTab('coupons')}
            className={`flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-bold whitespace-nowrap transition-all cursor-pointer ${
              adminActiveTab === 'coupons'
                ? 'bg-emerald-600 text-white shadow-md shadow-emerald-600/25'
                : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800'
            }`}
          >
            <Ticket className="w-4 h-4" />
            <span>Cupons de Desconto ({coupons.length})</span>
          </button>

          <button
            onClick={() => setAdminActiveTab('users')}
            className={`flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-bold whitespace-nowrap transition-all cursor-pointer ${
              adminActiveTab === 'users'
                ? 'bg-emerald-600 text-white shadow-md shadow-emerald-600/25'
                : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800'
            }`}
          >
            <Users className="w-4 h-4" />
            <span>Gestão de Usuários</span>
          </button>

          <button
            onClick={() => setAdminActiveTab('support')}
            className={`flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-bold whitespace-nowrap transition-all cursor-pointer ${
              adminActiveTab === 'support'
                ? 'bg-emerald-600 text-white shadow-md shadow-emerald-600/25'
                : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800'
            }`}
          >
            <Headphones className="w-4 h-4" />
            <span>
              Suporte (
              {(
                chatThreads
                  .find((t) => t.sellerId === 'support_bmshop')
                  ?.messages.filter((m) => m.senderId === 'user').length || 0
              )}
              )
            </span>
          </button>
        </div>
      </header>

      {/* Main Admin Content */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 py-6 space-y-6">
        
        {/* TAB 1: VISÃO GERAL & MÉTRICAS */}
        {adminActiveTab === 'overview' && (
          <div className="space-y-6 animate-in fade-in duration-200">
            {/* Top Welcome Banner */}
            <div className="p-6 rounded-2xl bg-gradient-to-r from-slate-800 via-slate-800/90 to-slate-900 border border-slate-700 shadow-md flex flex-wrap items-center justify-between gap-4">
              <div className="space-y-1">
                <div className="flex items-center gap-2 text-xs font-bold text-emerald-400 uppercase tracking-wider">
                  <Sparkles className="w-4 h-4" /> Centro de Controle Operacional
                </div>
                <h2 className="text-2xl font-black text-white">
                  Painel Administrativo BM Shop - Brumadinho
                </h2>
                <p className="text-xs text-slate-400 max-w-xl">
                  Gerencie todo o catálogo local e regional, pedidos com garantia segura em custódia (Garantia BM Shop), cupons de campanha e modere avaliações da plataforma.
                </p>
              </div>

              <div className="flex items-center gap-3">
                <button
                  onClick={() => setShowAddProductModal(true)}
                  className="px-4 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold shadow-lg shadow-emerald-600/20 flex items-center gap-2 transition-all cursor-pointer"
                >
                  <Plus className="w-4 h-4" />
                  <span>Novo Produto</span>
                </button>
                <button
                  onClick={() => setShowAddCouponModal(true)}
                  className="px-4 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold shadow-lg shadow-blue-600/20 flex items-center gap-2 transition-all cursor-pointer"
                >
                  <Ticket className="w-4 h-4" />
                  <span>Criar Cupom</span>
                </button>
              </div>
            </div>

            {/* KPI Cards Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {/* GMV Total */}
              <div className="p-5 rounded-2xl bg-slate-900 border border-slate-800 shadow-sm space-y-2">
                <div className="flex items-center justify-between text-slate-400 text-xs font-bold">
                  <span>Volume Total (GMV)</span>
                  <div className="w-8 h-8 rounded-lg bg-emerald-500/10 text-emerald-400 flex items-center justify-center">
                    <TrendingUp className="w-4 h-4" />
                  </div>
                </div>
                <div className="text-2xl font-black text-white">{formatBRL(totalRevenue + 45200)}</div>
                <div className="text-[11px] text-emerald-400 flex items-center gap-1 font-medium">
                  <span>+18.4% em relação ao mês anterior</span>
                </div>
              </div>

              {/* Saldo em Custódia (Garantia BM Shop) */}
              <div className="p-5 rounded-2xl bg-slate-900 border border-slate-800 shadow-sm space-y-2">
                <div className="flex items-center justify-between text-slate-400 text-xs font-bold">
                  <span>Custódia (Garantia BM Shop)</span>
                  <div className="w-8 h-8 rounded-lg bg-blue-500/10 text-blue-400 flex items-center justify-center">
                    <ShieldCheck className="w-4 h-4" />
                  </div>
                </div>
                <div className="text-2xl font-black text-amber-400">{formatBRL(escrowBalance + 1280)}</div>
                <div className="text-[11px] text-slate-400">
                  Retido em segurança até confirmação do cliente
                </div>
              </div>

              {/* Pedidos Totais */}
              <div className="p-5 rounded-2xl bg-slate-900 border border-slate-800 shadow-sm space-y-2">
                <div className="flex items-center justify-between text-slate-400 text-xs font-bold">
                  <span>Pedidos Registrados</span>
                  <div className="w-8 h-8 rounded-lg bg-blue-500/10 text-blue-400 flex items-center justify-center">
                    <ShoppingCart className="w-4 h-4" />
                  </div>
                </div>
                <div className="text-2xl font-black text-white">{totalOrdersCount + 142} pedidos</div>
                <div className="text-[11px] text-slate-400">
                  {orders.filter((o) => o.status === 'shipped').length} pedidos atualmente em trânsito
                </div>
              </div>

              {/* Satisfação Média */}
              <div className="p-5 rounded-2xl bg-slate-900 border border-slate-800 shadow-sm space-y-2">
                <div className="flex items-center justify-between text-slate-400 text-xs font-bold">
                  <span>Satisfação Geral</span>
                  <div className="w-8 h-8 rounded-lg bg-amber-500/10 text-amber-400 flex items-center justify-center">
                    <Star className="w-4 h-4 fill-amber-400" />
                  </div>
                </div>
                <div className="text-2xl font-black text-white flex items-center gap-1.5">
                  <span>{averageRating}</span>
                  <span className="text-xs text-slate-400">/ 5.0</span>
                </div>
                <div className="text-[11px] text-slate-400">
                  Baseado em {allReviewsList.length} avaliações públicas
                </div>
              </div>
            </div>

            {/* Quick Overview Tables */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              {/* Recent Orders in Admin */}
              <div className="lg:col-span-8 bg-slate-900 border border-slate-800 rounded-2xl p-5 shadow-sm space-y-4">
                <div className="flex items-center justify-between">
                  <h3 className="font-bold text-sm text-white flex items-center gap-2">
                    <ShoppingCart className="w-4 h-4 text-emerald-400" />
                    Últimos Pedidos do Marketplace
                  </h3>
                  <button
                    onClick={() => setAdminActiveTab('orders')}
                    className="text-xs text-emerald-400 hover:text-emerald-300 font-bold flex items-center gap-1 cursor-pointer"
                  >
                    <span>Ver todos</span>
                    <ChevronRight className="w-3.5 h-3.5" />
                  </button>
                </div>

                <div className="divide-y divide-slate-800">
                  {orders.slice(0, 4).map((ord) => (
                    <div key={ord.id} className="py-3 flex flex-wrap items-center justify-between gap-3 text-xs">
                      <div>
                        <div className="font-bold text-white flex items-center gap-2">
                          <span>{ord.orderNumber}</span>
                          <span className="text-[10px] text-slate-400 font-mono">({ord.createdAt})</span>
                        </div>
                        <div className="text-slate-400 text-[11px]">
                          {ord.items[0]?.product.title} {ord.items.length > 1 && `+ ${ord.items.length - 1} item`}
                        </div>
                      </div>

                      <div className="flex items-center gap-3">
                        <span className="font-bold text-white">{formatBRL(ord.totalPaid)}</span>
                        <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                          ord.status === 'delivered' || ord.status === 'completed'
                            ? 'bg-emerald-500/20 text-emerald-300'
                            : ord.status === 'shipped'
                            ? 'bg-blue-500/20 text-blue-300'
                            : 'bg-amber-500/20 text-amber-300'
                        }`}>
                          {ord.status === 'shipped' ? 'Em Trânsito' : ord.status === 'delivered' ? 'Entregue' : ord.status}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Admin Quick Tips & Fast Links */}
              <div className="lg:col-span-4 bg-slate-900 border border-slate-800 rounded-2xl p-5 shadow-sm space-y-4">
                <h3 className="font-bold text-sm text-white flex items-center gap-2">
                  <ShieldCheck className="w-4 h-4 text-emerald-400" />
                  Ações de Moderação Rápida
                </h3>

                <div className="space-y-2.5">
                  <button
                    onClick={() => {
                      giftCoinsToUser(100);
                    }}
                    className="w-full p-3 rounded-xl bg-slate-800 hover:bg-slate-700 text-left transition-all text-xs flex items-center justify-between border border-slate-700 cursor-pointer"
                  >
                    <div className="flex items-center gap-2.5">
                      <Coins className="w-4 h-4 text-amber-400" />
                      <div>
                        <div className="font-bold text-white">Presentear +100 Moedas</div>
                        <div className="text-[11px] text-slate-400">Bonificar compradores ativos</div>
                      </div>
                    </div>
                    <ChevronRight className="w-4 h-4 text-slate-500" />
                  </button>

                  <button
                    onClick={() => setAdminActiveTab('reviews')}
                    className="w-full p-3 rounded-xl bg-slate-800 hover:bg-slate-700 text-left transition-all text-xs flex items-center justify-between border border-slate-700 cursor-pointer"
                  >
                    <div className="flex items-center gap-2.5">
                      <Star className="w-4 h-4 text-amber-400" />
                      <div>
                        <div className="font-bold text-white">Moderar Avaliações</div>
                        <div className="text-[11px] text-slate-400">Responder como Moderação BM Shop</div>
                      </div>
                    </div>
                    <ChevronRight className="w-4 h-4 text-slate-500" />
                  </button>

                  <button
                    onClick={() => setAdminViewMode('client_preview')}
                    className="w-full p-3 rounded-xl bg-slate-800 hover:bg-slate-700 text-left transition-all text-xs flex items-center justify-between border border-slate-700 cursor-pointer"
                  >
                    <div className="flex items-center gap-2.5">
                      <Eye className="w-4 h-4 text-blue-400" />
                      <div>
                        <div className="font-bold text-white">Inspecionar App do Cliente</div>
                        <div className="text-[11px] text-slate-400">Navegar como comprador</div>
                      </div>
                    </div>
                    <ChevronRight className="w-4 h-4 text-slate-500" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* TAB 2: CATÁLOGO DE PRODUTOS */}
        {adminActiveTab === 'products' && (
          <div className="space-y-5 animate-in fade-in duration-200">
            <div className="flex flex-wrap items-center justify-between gap-4 bg-slate-900 p-4 rounded-2xl border border-slate-800">
              <div className="flex items-center gap-3 flex-1 max-w-md">
                <div className="relative w-full">
                  <Search className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
                  <input
                    type="text"
                    placeholder="Filtrar produtos por título ou categoria..."
                    value={productSearch}
                    onChange={(e) => setProductSearch(e.target.value)}
                    className="w-full bg-slate-800 border border-slate-700 text-slate-200 placeholder:text-slate-500 pl-9 pr-4 py-2 rounded-xl text-xs outline-none focus:border-emerald-500"
                  />
                </div>
              </div>

              <button
                onClick={handleOpenAddProduct}
                className="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold shadow-md flex items-center gap-2 transition-all cursor-pointer"
              >
                <Plus className="w-4 h-4" />
                <span>Cadastrar Novo Produto</span>
              </button>
            </div>

            {/* Products Table */}
            <div className="bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden shadow-sm">
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs text-slate-300">
                  <thead className="bg-slate-800/80 text-slate-400 uppercase text-[10px] font-bold border-b border-slate-800">
                    <tr>
                      <th className="py-3.5 px-4">Produto</th>
                      <th className="py-3.5 px-4">Categoria</th>
                      <th className="py-3.5 px-4">Preço (R$)</th>
                      <th className="py-3.5 px-4">Estoque</th>
                      <th className="py-3.5 px-4">Oferta Relâmpago</th>
                      <th className="py-3.5 px-4">Vendas</th>
                      <th className="py-3.5 px-4 text-right">Ações</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-800">
                    {products
                      .filter(
                        (p) =>
                          !productSearch ||
                          p.title.toLowerCase().includes(productSearch.toLowerCase()) ||
                          p.category.toLowerCase().includes(productSearch.toLowerCase())
                      )
                      .map((product) => (
                        <tr key={product.id} className="hover:bg-slate-800/40 transition-colors">
                          <td className="py-3 px-4">
                            <div className="flex items-center gap-3">
                              <img
                                src={
                                  product.images?.[0] && product.images[0].trim() !== ''
                                    ? product.images[0]
                                    : 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=800&auto=format&fit=crop&q=80'
                                }
                                alt={product.title}
                                className="w-10 h-10 rounded-lg object-cover border border-slate-700 shrink-0"
                              />
                              <div className="max-w-xs truncate font-bold text-white">
                                {product.title}
                              </div>
                            </div>
                          </td>
                          <td className="py-3 px-4">
                            <span className="px-2 py-0.5 rounded-full bg-slate-800 text-slate-300 border border-slate-700">
                              {product.category}
                            </span>
                          </td>
                          <td className="py-3 px-4 font-bold text-white">
                            {formatBRL(product.price)}
                          </td>
                          <td className="py-3 px-4">
                            <input
                              type="number"
                              min="0"
                              defaultValue={product.stock}
                              onBlur={(e) => {
                                const val = parseInt(e.target.value, 10);
                                if (!isNaN(val)) updateProduct(product.id, { stock: val });
                              }}
                              className="w-16 bg-slate-800 border border-slate-700 text-white rounded px-2 py-1 text-xs outline-none focus:border-emerald-500"
                            />
                          </td>
                          <td className="py-3 px-4">
                            <button
                              type="button"
                              onClick={() => {
                                updateProduct(product.id, { isFlashDeal: !product.isFlashDeal });
                              }}
                              className={`px-2 py-1 rounded-full text-[10px] font-bold transition-all cursor-pointer ${
                                product.isFlashDeal
                                  ? 'bg-amber-400 text-slate-950'
                                  : 'bg-slate-800 text-slate-500 hover:text-slate-300'
                              }`}
                            >
                              {product.isFlashDeal ? '⚡ Ativa' : 'Desativada'}
                            </button>
                          </td>
                          <td className="py-3 px-4 font-medium text-slate-400">
                            {product.salesCount} vendidos
                          </td>
                          <td className="py-3 px-4 text-right">
                            <div className="inline-flex items-center justify-end gap-1.5">
                              <button
                                type="button"
                                onClick={() => handleOpenEditProduct(product)}
                                className="px-2.5 py-1.5 rounded-lg bg-slate-800 hover:bg-emerald-600 text-emerald-400 hover:text-white border border-slate-700 hover:border-emerald-500 text-[11px] font-bold inline-flex items-center gap-1 transition-all cursor-pointer"
                                title="Editar produto"
                              >
                                <Edit className="w-3.5 h-3.5" />
                                <span>Editar</span>
                              </button>
                              <button
                                type="button"
                                onClick={() => deleteProduct(product.id)}
                                className="p-1.5 rounded-lg text-red-400 hover:bg-red-500/20 transition-all cursor-pointer"
                                title="Remover produto do marketplace"
                              >
                                <Trash2 className="w-4 h-4" />
                              </button>
                            </div>
                          </td>
                        </tr>
                      ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* TAB 3: GESTÃO DE PEDIDOS & CUSTÓDIA */}
        {adminActiveTab === 'orders' && (
          <div className="space-y-5 animate-in fade-in duration-200">
            <div className="flex flex-wrap items-center justify-between gap-4 bg-slate-900 p-4 rounded-2xl border border-slate-800">
              <div className="flex items-center gap-2 text-xs">
                <Filter className="w-4 h-4 text-slate-400" />
                <span className="text-slate-400 font-bold">Filtrar por Status:</span>
                <select
                  value={orderStatusFilter}
                  onChange={(e) => setOrderStatusFilter(e.target.value)}
                  className="bg-slate-800 border border-slate-700 text-slate-200 rounded-lg px-3 py-1.5 outline-none text-xs"
                >
                  <option value="all">Todos os Pedidos ({orders.length})</option>
                  <option value="paid">Pagos (Garantia Ativa)</option>
                  <option value="preparing">Em Separação</option>
                  <option value="shipped">Em Trânsito</option>
                  <option value="delivered">Entregues</option>
                  <option value="completed">Concluídos</option>
                </select>
              </div>

              <div className="text-xs text-slate-400">
                Garantia BM Shop retém os valores em custódia até entrega atestada
              </div>
            </div>

            {/* Orders Cards / Table */}
            <div className="space-y-4">
              {orders
                .filter((o) => orderStatusFilter === 'all' || o.status === orderStatusFilter)
                .map((order) => (
                  <div
                    key={order.id}
                    className="p-5 rounded-2xl bg-slate-900 border border-slate-800 shadow-sm space-y-4"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-800 pb-3 text-xs">
                      <div>
                        <div className="font-extrabold text-white text-sm flex items-center gap-2">
                          <span>Pedido {order.orderNumber}</span>
                          <span className="text-[10px] text-slate-400 font-mono">
                            Criado em: {order.createdAt}
                          </span>
                        </div>
                        <div className="text-slate-400 text-[11px] mt-0.5">
                          Destinatário: <strong>{order.shippingAddress?.name || 'Cliente'}</strong> •{' '}
                          {order.shippingAddress?.city} - {order.shippingAddress?.state}
                        </div>
                      </div>

                      <div className="flex items-center gap-3">
                        <div className="text-right">
                          <div className="text-xs text-slate-400">Valor Total</div>
                          <div className="text-base font-black text-amber-400">
                            {formatBRL(order.totalPaid)}
                          </div>
                        </div>

                        {/* Status badge */}
                        <div className="text-right">
                          <span className={`px-2.5 py-1 rounded-full text-xs font-bold ${
                            order.status === 'delivered' || order.status === 'completed'
                              ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30'
                              : order.status === 'shipped'
                              ? 'bg-blue-500/20 text-blue-300 border border-blue-500/30'
                              : order.status === 'cancelled'
                              ? 'bg-red-500/20 text-red-300 border border-red-500/30'
                              : 'bg-amber-500/20 text-amber-300 border border-amber-500/30'
                          }`}>
                            {order.status === 'awaiting_payment'
                              ? 'Aguardando Pagamento'
                              : order.status === 'paid'
                              ? 'Pago (Em Custódia)'
                              : order.status === 'preparing'
                              ? 'Em Separação'
                              : order.status === 'shipped'
                              ? 'Em Trânsito'
                              : order.status === 'delivered'
                              ? 'Entregue'
                              : order.status === 'completed'
                              ? 'Concluído'
                              : 'Cancelado'}
                          </span>
                        </div>
                      </div>
                    </div>

                    {/* Items row */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
                      <div className="space-y-2">
                        <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">
                          Itens Comprados:
                        </span>
                        {order.items.map((item, idx) => (
                          <div key={idx} className="flex items-center gap-3">
                            <img
                              src={
                                item.product.images?.[0] && item.product.images[0].trim() !== ''
                                  ? item.product.images[0]
                                  : 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=800&auto=format&fit=crop&q=80'
                              }
                              alt={item.product.title}
                              className="w-10 h-10 rounded-lg object-cover border border-slate-800"
                            />
                            <div>
                              <div className="font-bold text-white truncate max-w-xs">{item.product.title}</div>
                              <div className="text-slate-400 text-[11px]">
                                Qtd: {item.quantity} • {formatBRL(item.price)}
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>

                      {/* Admin Workflow controls */}
                      <div className="bg-slate-800/60 p-3.5 rounded-xl border border-slate-700/60 space-y-2.5">
                        <div className="flex flex-wrap items-center justify-between gap-2 text-slate-300 font-bold text-[11px]">
                          <span>Avançar Etapa do Pedido (Ação Administrativa):</span>
                          <div className="flex items-center gap-2">
                            {order.trackingCode && (
                              <span className="font-mono text-emerald-400">Rastreio: {order.trackingCode}</span>
                            )}
                            {order.status !== 'cancelled' && (
                              <span className="text-[10px] font-bold bg-slate-900 text-emerald-300 px-2 py-0.5 rounded border border-slate-700">
                                {Math.max(0, ORDER_FLOW_STAGES.indexOf(order.status))}/5 concluídas
                              </span>
                            )}
                          </div>
                        </div>

                        <div className="flex flex-wrap gap-2">
                          {ADMIN_WORKFLOW_STEPS.map((step) => {
                            const stageIdx = ORDER_FLOW_STAGES.indexOf(step.status);
                            const currentIdx = ORDER_FLOW_STAGES.indexOf(order.status);
                            const isCancelled = order.status === 'cancelled';
                            const isDone = !isCancelled && currentIdx >= stageIdx;
                            const isCurrent = !isCancelled && order.status === step.status;
                            const isNext = !isCancelled && currentIdx + 1 === stageIdx;
                            const isJustExecuted = justExecutedStep === `${order.id}:${step.status}`;

                            return (
                              <button
                                key={step.status}
                                type="button"
                                onClick={() => handleAdvanceOrderStep(order.id, step.status)}
                                disabled={isDone || isCancelled}
                                title={
                                  isDone
                                    ? 'Ação já executada — não pode ser repetida'
                                    : `Avançar pedido para: ${step.actionLabel}`
                                }
                                className={`px-2.5 py-1.5 rounded-lg text-[11px] font-bold transition-all flex items-center gap-1.5 ${
                                  isJustExecuted
                                    ? 'bg-emerald-600 text-white border border-emerald-300 ring-2 ring-emerald-400/80 scale-[1.03] cursor-not-allowed shadow-lg shadow-emerald-600/20'
                                    : isCurrent
                                    ? 'bg-emerald-950/90 text-emerald-200 border border-emerald-500/70 cursor-not-allowed'
                                    : isDone
                                    ? 'bg-emerald-950/40 text-emerald-400/75 border border-emerald-800/50 cursor-not-allowed'
                                    : isCancelled
                                    ? 'bg-slate-800 text-slate-500 border border-slate-700 opacity-50 cursor-not-allowed'
                                    : `${step.pendingClass} cursor-pointer active:scale-95 ${
                                        isNext ? 'ring-2 ring-white/30 shadow-md' : ''
                                      }`
                                }`}
                              >
                                {isDone ? (
                                  <>
                                    <CheckCircle2
                                      className={`w-3.5 h-3.5 shrink-0 ${
                                        isJustExecuted ? 'text-white' : 'text-emerald-400'
                                      }`}
                                    />
                                    <span>{step.doneLabel}</span>
                                    <span
                                      className={`text-[9px] font-black uppercase px-1.5 py-0.2 rounded ${
                                        isJustExecuted
                                          ? 'bg-white/20 text-white'
                                          : isCurrent
                                          ? 'bg-emerald-500/25 text-emerald-300'
                                          : 'bg-emerald-900/60 text-emerald-400/80'
                                      }`}
                                    >
                                      {isJustExecuted ? 'Executado!' : isCurrent ? 'Atual' : 'Feito'}
                                    </span>
                                  </>
                                ) : (
                                  <>
                                    <span>{step.emoji}</span>
                                    <span>{step.actionLabel}</span>
                                  </>
                                )}
                              </button>
                            );
                          })}
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
            </div>
          </div>
        )}

        {/* TAB 4: MODERAÇÃO DE AVALIAÇÕES */}
        {adminActiveTab === 'reviews' && (
          <div className="space-y-5 animate-in fade-in duration-200">
            <div className="p-4 rounded-2xl bg-slate-900 border border-slate-800 flex items-center justify-between text-xs">
              <span className="text-slate-300 font-bold">
                Auditoria de Opiniões dos Compradores (Moderação Ativa)
              </span>
              <span className="text-slate-400">
                {allReviewsList.length} avaliações publicadas no marketplace
              </span>
            </div>

            <div className="space-y-3">
              {allReviewsList.map((review) => (
                <div
                  key={review.id}
                  className="p-4 rounded-2xl bg-slate-900 border border-slate-800 shadow-sm space-y-3 text-xs"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800 pb-2">
                    <div className="flex items-center gap-2.5">
                      {review.userAvatar && review.userAvatar.trim() !== '' ? (
                        <img
                          src={review.userAvatar}
                          alt={review.userName}
                          className="w-8 h-8 rounded-full border border-slate-700 object-cover"
                        />
                      ) : (
                        <div className="w-8 h-8 rounded-full border border-slate-700 bg-slate-800 flex items-center justify-center text-xs font-bold text-slate-300">
                          {review.userName ? review.userName[0] : 'U'}
                        </div>
                      )}
                      <div>
                        <div className="font-bold text-white">{review.userName}</div>
                        <div className="text-[11px] text-slate-400">
                          {review.date} • Produto: <strong>{review.productTitle}</strong>
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center gap-3">
                      <div className="flex items-center text-amber-400">
                        {Array.from({ length: 5 }).map((_, i) => (
                          <Star
                            key={i}
                            className={`w-3.5 h-3.5 ${
                              i < review.rating ? 'fill-amber-400' : 'text-slate-700'
                            }`}
                          />
                        ))}
                      </div>

                      <button
                        onClick={() => deleteReview(review.productId, review.id)}
                        className="p-1 rounded text-red-400 hover:bg-red-500/20 cursor-pointer"
                        title="Remover avaliação imprópria"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>

                  <p className="text-slate-200 text-sm leading-relaxed">{review.comment}</p>

                  {/* Review Photos if any */}
                  {review.images && review.images.filter((img) => typeof img === 'string' && img.trim() !== '').length > 0 && (
                    <div className="flex items-center gap-2 pt-1">
                      {review.images
                        .filter((img) => typeof img === 'string' && img.trim() !== '')
                        .map((img, i) => (
                          <img
                            key={i}
                            src={img}
                            alt="Foto da avaliação"
                            className="w-14 h-14 rounded-lg object-cover border border-slate-700"
                          />
                        ))}
                    </div>
                  )}

                  {/* Official Reply Display */}
                  {review.sellerReply ? (
                    <div className="p-3 bg-slate-800/80 rounded-xl border border-slate-700 text-xs space-y-1">
                      <span className="font-bold text-emerald-400 flex items-center gap-1">
                        <ShieldCheck className="w-3.5 h-3.5" /> {review.sellerReply.comment.split(':')[0]}
                      </span>
                      <p className="text-slate-300">{review.sellerReply.comment.split(':')[1] || review.sellerReply.comment}</p>
                    </div>
                  ) : (
                    <div>
                      {replyingReview?.reviewId === review.id ? (
                        <div className="space-y-2 pt-2">
                          <input
                            type="text"
                            placeholder="Digite a resposta oficial da Moderação BM Shop..."
                            value={replyText}
                            onChange={(e) => setReplyText(e.target.value)}
                            className="w-full bg-slate-800 border border-slate-700 rounded-xl px-3 py-2 text-xs text-white outline-none focus:border-emerald-500"
                          />
                          <div className="flex items-center gap-2">
                            <button
                              onClick={() => handleSendModerationReply(review.productId, review.id)}
                              className="px-3 py-1 bg-emerald-600 hover:bg-emerald-700 text-white rounded-lg text-xs font-bold cursor-pointer transition-colors"
                            >
                              Publicar Resposta Oficial
                            </button>
                            <button
                              onClick={() => setReplyingReview(null)}
                              className="px-3 py-1 bg-slate-800 text-slate-400 rounded-lg text-xs cursor-pointer"
                            >
                              Cancelar
                            </button>
                          </div>
                        </div>
                      ) : (
                        <button
                          onClick={() => {
                            setReplyingReview({ productId: review.productId, reviewId: review.id });
                            setReplyText('Agradecemos pelo feedback! A BM Shop preza pela qualidade e transparência.');
                          }}
                          className="text-xs text-emerald-400 hover:underline flex items-center gap-1 cursor-pointer font-bold"
                        >
                          <MessageSquare className="w-3.5 h-3.5" />
                          <span>Responder como Moderação BM Shop</span>
                        </button>
                      )}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 5: CUPONS & CAMPANHAS PROMOCIONAIS */}
        {adminActiveTab === 'coupons' && (
          <div className="space-y-5 animate-in fade-in duration-200">
            <div className="flex flex-wrap items-center justify-between gap-4 bg-slate-900 p-4 rounded-2xl border border-slate-800">
              <div>
                <h3 className="font-bold text-sm text-white">Central de Cupons Promocionais</h3>
                <p className="text-xs text-slate-400">
                  Cupons ativos para todos os clientes aplicarem no carrinho e checkout
                </p>
              </div>

              <button
                onClick={() => setShowAddCouponModal(true)}
                className="px-4 py-2 rounded-xl bg-amber-500 hover:bg-amber-600 text-slate-950 text-xs font-bold shadow-md flex items-center gap-2 transition-all cursor-pointer"
              >
                <Plus className="w-4 h-4" />
                <span>Criar Novo Cupom</span>
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {coupons.map((coupon) => (
                <div
                  key={coupon.id}
                  className="p-5 rounded-2xl bg-slate-900 border border-slate-800 shadow-sm space-y-3 relative overflow-hidden"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-sm font-black text-amber-400 bg-amber-400/10 px-2.5 py-1 rounded-lg border border-amber-400/20">
                      {coupon.code}
                    </span>
                    <button
                      onClick={() => deleteCoupon(coupon.id)}
                      className="text-slate-500 hover:text-red-400 cursor-pointer p-1"
                      title="Desativar cupom"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>

                  <div>
                    <h4 className="font-bold text-white text-sm">{coupon.title}</h4>
                    <p className="text-slate-400 text-xs leading-relaxed mt-1">{coupon.description}</p>
                  </div>

                  <div className="pt-2 border-t border-slate-800 flex items-center justify-between text-xs text-slate-400">
                    <span>Mínimo: {formatBRL(coupon.minSpend)}</span>
                    <span className="text-emerald-400 font-bold">Válido até 31/12/2026</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 6: GESTÃO DE USUÁRIOS & CLIENTES */}
        {adminActiveTab === 'users' && (
          <div className="space-y-5 animate-in fade-in duration-200">
            <div className="p-4 rounded-2xl bg-slate-900 border border-slate-800 flex items-center justify-between text-xs">
              <div>
                <h3 className="font-bold text-sm text-white">Usuários Registrados na Plataforma</h3>
                <p className="text-xs text-slate-400">
                  Diferenciação clara entre Super Administradores e Clientes Compradores
                </p>
              </div>

              <button
                onClick={() => giftCoinsToUser(250)}
                className="px-3.5 py-2 rounded-xl bg-amber-500 hover:bg-amber-600 text-slate-950 font-bold text-xs flex items-center gap-1.5 cursor-pointer shadow-md"
              >
                <Gift className="w-4 h-4" />
                <span>Bonificar Usuários com 250 Moedas</span>
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {/* Card 1: Admin */}
              <div className="p-5 rounded-2xl bg-slate-900 border border-slate-700 shadow-md space-y-4 relative overflow-hidden">
                <div className="absolute top-0 right-0 bg-emerald-600 text-white font-black text-[10px] uppercase px-3 py-1 rounded-bl-xl tracking-wider">
                  Super Admin
                </div>

                <div className="flex items-center gap-3">
                  <img
                    src={
                      userProfile?.avatar && userProfile.avatar.trim() !== ''
                        ? userProfile.avatar
                        : 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=150&auto=format&fit=crop&q=80'
                    }
                    alt={userProfile?.name || 'Admin'}
                    className="w-12 h-12 rounded-full border-2 border-emerald-500 object-cover"
                  />
                  <div>
                    <h4 className="font-extrabold text-white text-sm">Carmen Helena</h4>
                    <span className="text-xs text-slate-400 font-mono">{ADMIN_EMAIL}</span>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-2 text-xs bg-slate-800/80 p-3 rounded-xl">
                  <div>
                    <div className="text-slate-400">Nível de Acesso:</div>
                    <div className="font-bold text-emerald-400">Controle Total (Master)</div>
                  </div>
                  <div>
                    <div className="text-slate-400">Saldo Administrativo:</div>
                    <div className="font-bold text-white">{formatBRL(userProfile.walletBalance || 85200)}</div>
                  </div>
                </div>
              </div>

              {/* Card 2: Cliente Lucas Silva */}
              <div className="p-5 rounded-2xl bg-slate-900 border border-slate-800 shadow-sm space-y-4 relative overflow-hidden">
                <div className="absolute top-0 right-0 bg-blue-600 text-white font-black text-[10px] uppercase px-3 py-1 rounded-bl-xl tracking-wider">
                  Cliente Comprador
                </div>

                <div className="flex items-center gap-3">
                  <img
                    src="https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=150&auto=format&fit=crop&q=80"
                    alt="Lucas Silva"
                    className="w-12 h-12 rounded-full border border-slate-700 object-cover"
                  />
                  <div>
                    <h4 className="font-extrabold text-white text-sm">Lucas Silva</h4>
                    <span className="text-xs text-slate-400 font-mono">lucas.silva@email.com</span>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-2 text-xs bg-slate-800/80 p-3 rounded-xl">
                  <div>
                    <div className="text-slate-400">Moedas Acumuladas:</div>
                    <div className="font-bold text-amber-300">{userProfile.coins || 250} Moedas BM Shop</div>
                  </div>
                  <div>
                    <div className="text-slate-400">Histórico de Pedidos:</div>
                    <div className="font-bold text-white">{orders.length} pedidos realizados</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* TAB 7: ATENDIMENTO DE SUPORTE AO CLIENTE */}
        {adminActiveTab === 'support' && (() => {
          const supportThread = chatThreads.find((t) => t.sellerId === 'support_bmshop');
          const supportMessages = supportThread?.messages || [];

          return (
            <div className="space-y-5 animate-in fade-in duration-200">
              <div className="p-4 rounded-2xl bg-slate-900 border border-slate-800 flex flex-wrap items-center justify-between gap-3 text-xs">
                <div>
                  <h3 className="font-bold text-sm text-white flex items-center gap-2">
                    <Headphones className="w-4 h-4 text-emerald-400" />
                    <span>Central de Suporte ao Cliente</span>
                  </h3>
                  <p className="text-xs text-slate-400 mt-0.5">
                    Visualize dúvidas enviadas pelos clientes pelo atalho Suporte no chat e responda diretamente
                  </p>
                </div>
              </div>

              <div className="bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden flex flex-col">
                <div className="p-4 sm:p-5 space-y-3 max-h-[420px] overflow-y-auto">
                  {supportMessages.length === 0 ? (
                    <div className="text-center py-10 text-xs text-slate-400">
                      Nenhuma mensagem de suporte recebida ainda. Quando um cliente enviar uma dúvida pelo botão Suporte no chat, ela aparecerá aqui.
                    </div>
                  ) : (
                    supportMessages.map((msg) => {
                      const isCustomer = msg.senderId === 'user';
                      const isSystem = msg.senderId === 'system';
                      if (isSystem) {
                        return (
                          <div key={msg.id} className="text-center text-[11px] text-slate-400 bg-slate-800/60 border border-slate-800 rounded-xl px-3 py-2">
                            {msg.text}
                          </div>
                        );
                      }
                      return (
                        <div
                          key={msg.id}
                          className={`flex flex-col ${isCustomer ? 'items-start' : 'items-end'}`}
                        >
                          <div
                            className={`max-w-[85%] rounded-2xl p-3 text-xs leading-relaxed ${
                              isCustomer
                                ? 'bg-slate-800 text-slate-100 border border-slate-700'
                                : 'bg-emerald-600 text-white'
                            }`}
                          >
                            <div className="text-[10px] font-bold opacity-75 mb-1">
                              {isCustomer ? `${msg.senderName} (Cliente)` : 'Suporte BM Shop'}
                            </div>
                            <p>{msg.text}</p>
                          </div>
                          <span className="text-[10px] text-slate-500 mt-1 px-1">{msg.timestamp}</span>
                        </div>
                      );
                    })
                  )}
                </div>

                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    if (!supportReplyText.trim()) return;
                    sendSupportReply(supportReplyText);
                    setSupportReplyText('');
                  }}
                  className="p-3 sm:p-4 bg-slate-950/60 border-t border-slate-800 flex items-center gap-2.5"
                >
                  <input
                    type="text"
                    placeholder="Responder dúvida do cliente pelo Suporte..."
                    value={supportReplyText}
                    onChange={(e) => setSupportReplyText(e.target.value)}
                    className="flex-1 bg-slate-800 border border-slate-700 text-white placeholder:text-slate-500 text-xs px-3.5 py-2.5 rounded-xl outline-none focus:border-emerald-500"
                  />
                  <button
                    type="submit"
                    disabled={!supportReplyText.trim()}
                    className="px-4 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 disabled:opacity-40 text-white font-bold text-xs flex items-center gap-1.5 cursor-pointer transition-colors"
                  >
                    <Send className="w-3.5 h-3.5" />
                    <span>Enviar</span>
                  </button>
                </form>
              </div>
            </div>
          );
        })()}
      </main>

      {/* MODAL: NOVO / EDITAR PRODUTO */}
      {showAddProductModal && (
        <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-slate-900 border border-slate-700 rounded-2xl max-w-xl w-full max-h-[90vh] overflow-y-auto p-6 text-xs text-slate-200 space-y-4 shadow-2xl animate-in zoom-in-95 duration-150">
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <h3 className="font-extrabold text-white text-sm flex items-center gap-2">
                {editingProduct ? (
                  <>
                    <Edit className="w-4 h-4 text-emerald-400" />
                    <span>Editar Produto do Catálogo</span>
                  </>
                ) : (
                  <>
                    <Plus className="w-4 h-4 text-emerald-400" />
                    <span>Cadastrar Novo Produto no Marketplace</span>
                  </>
                )}
              </h3>
              <button
                type="button"
                onClick={() => {
                  setShowAddProductModal(false);
                  resetProductForm();
                }}
                className="text-slate-400 hover:text-white cursor-pointer"
              >
                ✕
              </button>
            </div>

            <form onSubmit={handleSaveNewProduct} className="space-y-3.5">
              <div>
                <label className="block text-slate-400 font-bold mb-1">Título do Produto</label>
                <input
                  type="text"
                  required
                  placeholder="Ex: Smartwatch Ultra Resistente à Água"
                  value={newTitle}
                  onChange={(e) => setNewTitle(e.target.value)}
                  className="w-full bg-slate-800 border border-slate-700 rounded-xl px-3 py-2 text-white outline-none focus:border-emerald-500"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-slate-400 font-bold mb-1">Preço com Desconto (R$)</label>
                  <input
                    type="text"
                    required
                    placeholder="Ex: 89,90"
                    value={newPrice}
                    onChange={(e) => setNewPrice(e.target.value)}
                    className="w-full bg-slate-800 border border-slate-700 rounded-xl px-3 py-2 text-white outline-none focus:border-emerald-500"
                  />
                </div>
                <div>
                  <label className="block text-slate-400 font-bold mb-1">Preço Original (Sem Desconto)</label>
                  <input
                    type="text"
                    placeholder="Ex: 149,90"
                    value={newOriginalPrice}
                    onChange={(e) => setNewOriginalPrice(e.target.value)}
                    className="w-full bg-slate-800 border border-slate-700 rounded-xl px-3 py-2 text-white outline-none focus:border-emerald-500"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-slate-400 font-bold mb-1">Categoria</label>
                  <select
                    value={newCategory}
                    onChange={(e) => setNewCategory(e.target.value)}
                    className="w-full bg-slate-800 border border-slate-700 rounded-xl px-3 py-2 text-white outline-none focus:border-emerald-500"
                  >
                    {[
                      'Eletrônicos',
                      'Moda',
                      'Casa & Decoração',
                      'Games',
                      'Beleza & Saúde',
                      'Acessórios',
                      'Roupas',
                      'Casa & Cozinha',
                      'Beleza',
                      'Calçados',
                      ...(newCategory &&
                      ![
                        'Eletrônicos',
                        'Moda',
                        'Casa & Decoração',
                        'Games',
                        'Beleza & Saúde',
                        'Acessórios',
                        'Roupas',
                        'Casa & Cozinha',
                        'Beleza',
                        'Calçados',
                      ].includes(newCategory)
                        ? [newCategory]
                        : []),
                    ].map((cat) => (
                      <option key={cat} value={cat}>
                        {cat}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-slate-400 font-bold mb-1">Estoque</label>
                  <input
                    type="number"
                    min="0"
                    value={newStock}
                    onChange={(e) => setNewStock(e.target.value)}
                    className="w-full bg-slate-800 border border-slate-700 rounded-xl px-3 py-2 text-white outline-none focus:border-emerald-500"
                  />
                </div>
              </div>

              <div>
                <label className="block text-slate-400 font-bold mb-1">URL da Imagem</label>
                <input
                  type="text"
                  required
                  value={newImageUrl}
                  onChange={(e) => setNewImageUrl(e.target.value)}
                  className="w-full bg-slate-800 border border-slate-700 rounded-xl px-3 py-2 text-white outline-none focus:border-emerald-500"
                />
              </div>

              <div>
                <label className="block text-slate-400 font-bold mb-1">Descrição do Produto</label>
                <textarea
                  rows={3}
                  placeholder="Detalhes técnicos, diferenciais e informações do item..."
                  value={newDescription}
                  onChange={(e) => setNewDescription(e.target.value)}
                  className="w-full bg-slate-800 border border-slate-700 rounded-xl px-3 py-2 text-white outline-none focus:border-emerald-500"
                />
              </div>

              <div className="flex flex-wrap items-center gap-4 sm:gap-6 pt-1">
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={newFreeShipping}
                    onChange={(e) => setNewFreeShipping(e.target.checked)}
                    className="rounded text-emerald-600 focus:ring-emerald-500"
                  />
                  <span>Frete Grátis BM Shop</span>
                </label>

                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={newIsFlashDeal}
                    onChange={(e) => setNewIsFlashDeal(e.target.checked)}
                    className="rounded text-amber-500"
                  />
                  <span>Incluir em Oferta Relâmpago ⚡</span>
                </label>
              </div>

              <div className="flex items-center justify-end gap-3 pt-3 border-t border-slate-800">
                <button
                  type="button"
                  onClick={() => {
                    setShowAddProductModal(false);
                    resetProductForm();
                  }}
                  className="px-4 py-2 rounded-xl bg-slate-800 text-slate-400 hover:text-white cursor-pointer"
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold cursor-pointer transition-colors"
                >
                  {editingProduct ? 'Salvar Alterações' : 'Salvar e Publicar'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* MODAL: NOVO CUPOM */}
      {showAddCouponModal && (
        <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-slate-900 border border-slate-700 rounded-2xl max-w-md w-full p-6 text-xs text-slate-200 space-y-4 shadow-2xl animate-in zoom-in-95 duration-150">
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <h3 className="font-extrabold text-white text-sm flex items-center gap-2">
                <Ticket className="w-4 h-4 text-blue-400" />
                Criar Novo Cupom de Desconto
              </h3>
              <button
                onClick={() => setShowAddCouponModal(false)}
                className="text-slate-400 hover:text-white cursor-pointer"
              >
                ✕
              </button>
            </div>

            <form onSubmit={handleSaveCoupon} className="space-y-3.5">
              <div>
                <label className="block text-slate-400 font-bold mb-1">Código do Cupom</label>
                <input
                  type="text"
                  required
                  placeholder="Ex: PROMO30OFF"
                  value={newCouponCode}
                  onChange={(e) => setNewCouponCode(e.target.value.toUpperCase())}
                  className="w-full bg-slate-800 border border-slate-700 rounded-xl px-3 py-2 text-white font-mono uppercase outline-none focus:border-emerald-500"
                />
              </div>

              <div>
                <label className="block text-slate-400 font-bold mb-1">Título Promocional</label>
                <input
                  type="text"
                  required
                  placeholder="Ex: R$ 30 OFF Especial de Quinta"
                  value={newCouponTitle}
                  onChange={(e) => setNewCouponTitle(e.target.value)}
                  className="w-full bg-slate-800 border border-slate-700 rounded-xl px-3 py-2 text-white outline-none focus:border-emerald-500"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-slate-400 font-bold mb-1">Valor do Desconto (R$)</label>
                  <input
                    type="number"
                    required
                    value={newCouponValue}
                    onChange={(e) => setNewCouponValue(e.target.value)}
                    className="w-full bg-slate-800 border border-slate-700 rounded-xl px-3 py-2 text-white outline-none focus:border-emerald-500"
                  />
                </div>
                <div>
                  <label className="block text-slate-400 font-bold mb-1">Gasto Mínimo (R$)</label>
                  <input
                    type="number"
                    value={newCouponMinSpend}
                    onChange={(e) => setNewCouponMinSpend(e.target.value)}
                    className="w-full bg-slate-800 border border-slate-700 rounded-xl px-3 py-2 text-white outline-none focus:border-emerald-500"
                  />
                </div>
              </div>

              <div className="flex items-center justify-end gap-3 pt-3 border-t border-slate-800">
                <button
                  type="button"
                  onClick={() => setShowAddCouponModal(false)}
                  className="px-4 py-2 rounded-xl bg-slate-800 text-slate-400 hover:text-white cursor-pointer"
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 rounded-xl bg-amber-500 hover:bg-amber-600 text-slate-950 font-bold cursor-pointer"
                >
                  Criar Cupom
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
