import React, { useState } from 'react';
import { useMarketplace } from '../context/MarketplaceContext';
import {
  Search,
  ShoppingCart,
  MessageCircle,
  ShoppingBag,
  Coins,
  Store,
  Package,
  Ticket,
  Sparkles,
  ChevronDown,
  User,
  ShieldCheck,
  LogOut,
  ArrowLeft,
  X,
  Heart,
  MapPin,
  Home,
  Zap,
  BellRing,
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { formatBRL } from '../utils/formatters';

export const Navbar: React.FC = () => {
  const {
    currentView,
    setCurrentView,
    searchQuery,
    setSearchQuery,
    cartSelectedCount,
    setIsCartOpen,
    setIsChatOpen,
    totalUnreadChatCount,
    userProfile,
    setSelectedProduct,
    setSelectedCategory,
    isAdmin,
    adminViewMode,
    setAdminViewMode,
    logout,
    favorites,
    monitoredProductIds,
    orders,
    lastAddedCartItem,
  } = useMarketplace();

  const [localSearch, setLocalSearch] = useState(searchQuery);
  const [showProfileMenu, setShowProfileMenu] = useState(false);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSearchQuery(localSearch);
    setCurrentView('marketplace');
    setSelectedProduct(null);
  };

  const handleClearSearch = () => {
    setLocalSearch('');
    setSearchQuery('');
    setCurrentView('marketplace');
    setSelectedProduct(null);
  };

  const trendingTags = [
    'Fone Bluetooth',
    'Smartwatch',
    'Artesanato Brumadinho',
    'Moda & Vestuário',
    'Mochilas',
    'Frete Grátis',
  ];

  const safeAvatar =
    userProfile?.avatar && userProfile.avatar.trim() !== ''
      ? userProfile.avatar
      : 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=150&auto=format&fit=crop&q=80';

  const activeOrdersCount = orders.filter(
    (o) => o.status !== 'completed' && o.status !== 'cancelled'
  ).length;

  const monitoredOrFavCount = favorites.length + monitoredProductIds.length;

  const handleDesktopNav = (
    view: 'marketplace' | 'coupons' | 'favorites' | 'orders' | 'addresses' | 'profile' | 'seller_center'
  ) => {
    setSelectedProduct(null);
    setCurrentView(view);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const desktopNavItems = [
    {
      id: 'marketplace' as const,
      label: 'Início',
      icon: Home,
      isActive: currentView === 'marketplace',
      badge: 0,
      badgeColor: 'bg-emerald-600',
    },
    {
      id: 'coupons' as const,
      label: 'Ofertas',
      icon: Zap,
      isActive: currentView === 'coupons',
      badge: 0,
      badgeColor: 'bg-blue-600',
    },
    {
      id: 'favorites' as const,
      label: 'Favoritos',
      icon: monitoredProductIds.length > 0 ? BellRing : Heart,
      isActive: currentView === 'favorites',
      badge: monitoredOrFavCount,
      badgeColor: 'bg-blue-600',
    },
    {
      id: 'orders' as const,
      label: 'Pedidos',
      icon: Package,
      isActive: currentView === 'orders',
      badge: activeOrdersCount,
      badgeColor: 'bg-emerald-600',
    },
    {
      id: 'addresses' as const,
      label: 'Endereços',
      icon: MapPin,
      isActive: currentView === 'addresses',
      badge: userProfile?.addresses?.length ?? 0,
      badgeColor: 'bg-slate-600',
    },
    {
      id: 'profile' as const,
      label: 'Conta',
      icon: User,
      isActive: currentView === 'profile',
      badge: 0,
      badgeColor: 'bg-emerald-600',
    },
  ];

  return (
    <header
      id="main-header"
      className="sticky top-0 z-40 bg-gradient-to-r from-emerald-800 via-emerald-700 to-teal-800 text-white shadow-md"
    >
      {/* Admin Preview Persistent Banner (If Admin is currently inspecting marketplace as client) */}
      {isAdmin && adminViewMode === 'client_preview' && (
        <div className="bg-slate-950 text-emerald-300 px-3 sm:px-4 py-2 text-xs font-bold border-b border-emerald-500/30 flex flex-wrap items-center justify-between gap-2 shadow-md">
          <div className="flex items-center gap-2">
            <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0" />
            <span className="truncate">
              Modo Inspeção • Super Admin: <strong>carmenhelena293@gmail.com</strong>
            </span>
          </div>
          <button
            onClick={() => setAdminViewMode('admin_dashboard')}
            className="px-2.5 py-1 bg-blue-600 hover:bg-blue-500 text-white font-black rounded-lg text-[11px] sm:text-xs flex items-center gap-1.5 transition-all cursor-pointer shadow-sm shrink-0"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Voltar ao Painel Admin</span>
          </button>
        </div>
      )}

      {/* Top Utility Bar (Desktop only) */}
      <div className="hidden md:block border-b border-white/15 text-xs text-white/90">
        <div className="max-w-7xl mx-auto px-4 py-1.5 flex items-center justify-between gap-4">
          {/* Left Links */}
          <div className="flex items-center gap-3">
            {isAdmin && (
              <button
                onClick={() => setAdminViewMode('admin_dashboard')}
                className="flex items-center gap-1.5 bg-slate-900/90 text-emerald-300 hover:text-white px-2.5 py-0.5 rounded-full font-bold transition-all shadow-xs cursor-pointer border border-emerald-400/30"
              >
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
                <span>Painel Admin Master</span>
              </button>
            )}

            <div className="flex items-center gap-1.5 text-white/85">
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-300" />
              <span>Garantia BM Shop: Pagamento 100% Protegido em Brumadinho</span>
            </div>
          </div>

          {/* Right Links */}
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-1 bg-white/20 px-2.5 py-0.5 rounded-full font-medium text-emerald-200">
              <Coins className="w-3.5 h-3.5" />
              <span>{userProfile.coins} Moedas BM</span>
            </div>

            {/* Profile Dropdown */}
            <div className="relative">
              <button
                onClick={() => setShowProfileMenu(!showProfileMenu)}
                className="flex items-center gap-1.5 hover:text-white transition-colors cursor-pointer"
              >
                <img
                  src={safeAvatar}
                  alt={userProfile.name}
                  className="w-5 h-5 rounded-full border border-white/40 object-cover"
                />
                <span className="font-semibold">{userProfile.name.split(' ')[0]}</span>
                {isAdmin && (
                  <span className="text-[9px] bg-slate-900 text-emerald-300 px-1 rounded font-black">
                    ADMIN
                  </span>
                )}
                <ChevronDown className="w-3 h-3" />
              </button>

              {showProfileMenu && (
                <div
                  onMouseLeave={() => setShowProfileMenu(false)}
                  className="absolute right-0 mt-2 w-64 bg-white rounded-xl shadow-2xl py-2 text-gray-800 text-sm border border-gray-100 z-50 animate-in fade-in slide-in-from-top-2 duration-150"
                >
                  <div className="px-4 py-2 border-b border-gray-100 flex items-center gap-3">
                    <img
                      src={safeAvatar}
                      alt={userProfile.name}
                      className="w-10 h-10 rounded-full border object-cover"
                    />
                    <div>
                      <div className="font-bold text-gray-900 leading-tight flex items-center gap-1">
                        <span>{userProfile.name}</span>
                        {isAdmin && (
                          <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
                        )}
                      </div>
                      <div className="text-xs text-gray-500 truncate max-w-[150px]">
                        {userProfile.email}
                      </div>
                    </div>
                  </div>

                  <div className="p-2 space-y-1">
                    <button
                      onClick={() => {
                        setCurrentView('profile');
                        setSelectedProduct(null);
                        setShowProfileMenu(false);
                      }}
                      className="w-full text-left px-3 py-2 rounded-lg hover:bg-emerald-50 text-gray-700 hover:text-emerald-700 flex items-center gap-2 cursor-pointer font-medium"
                    >
                      <User className="w-4 h-4 text-emerald-600" />
                      Minha Conta & Perfil
                    </button>

                    <button
                      onClick={() => {
                        setCurrentView('addresses');
                        setSelectedProduct(null);
                        setShowProfileMenu(false);
                      }}
                      className="w-full text-left px-3 py-2 rounded-lg hover:bg-emerald-50 text-gray-700 hover:text-emerald-700 flex items-center gap-2 cursor-pointer font-medium"
                    >
                      <MapPin className="w-4 h-4 text-emerald-600" />
                      Meus Endereços ({userProfile?.addresses?.length ?? 1})
                    </button>

                    {isAdmin && (
                      <button
                        onClick={() => {
                          setAdminViewMode('admin_dashboard');
                          setShowProfileMenu(false);
                        }}
                        className="w-full text-left px-3 py-2 rounded-lg bg-slate-900 text-emerald-300 hover:bg-slate-800 flex items-center gap-2 font-bold cursor-pointer"
                      >
                        <ShieldCheck className="w-4 h-4 text-emerald-400" />
                        Painel Master Admin
                      </button>
                    )}

                    <button
                      onClick={() => {
                        setCurrentView('orders');
                        setSelectedProduct(null);
                        setShowProfileMenu(false);
                      }}
                      className="w-full text-left px-3 py-2 rounded-lg hover:bg-emerald-50 text-gray-700 hover:text-emerald-700 flex items-center gap-2 cursor-pointer"
                    >
                      <Package className="w-4 h-4 text-emerald-600" />
                      Meus Pedidos & Rastreio
                    </button>

                    <button
                      onClick={() => {
                        setCurrentView('favorites');
                        setSelectedProduct(null);
                        setShowProfileMenu(false);
                      }}
                      className="w-full text-left px-3 py-2 rounded-lg hover:bg-blue-50 text-gray-700 hover:text-blue-700 flex items-center gap-2 cursor-pointer"
                    >
                      <Heart className="w-4 h-4 text-blue-600" />
                      Favoritos & Alertas de Preço
                    </button>

                    <button
                      onClick={() => {
                        setCurrentView('coupons');
                        setSelectedProduct(null);
                        setShowProfileMenu(false);
                      }}
                      className="w-full text-left px-3 py-2 rounded-lg hover:bg-emerald-50 text-gray-700 hover:text-emerald-700 flex items-center gap-2 cursor-pointer"
                    >
                      <Ticket className="w-4 h-4 text-emerald-600" />
                      Meus Cupons ({userProfile?.claimedCoupons?.length ?? 0})
                    </button>

                    <button
                      onClick={() => {
                        setCurrentView('seller_center');
                        setSelectedProduct(null);
                        setShowProfileMenu(false);
                      }}
                      className="w-full text-left px-3 py-2 rounded-lg hover:bg-blue-50 text-gray-700 hover:text-blue-700 flex items-center gap-2 cursor-pointer"
                    >
                      <Store className="w-4 h-4 text-blue-600" />
                      Minha Loja / Lojista
                    </button>

                    <div className="border-t border-gray-100 my-1"></div>

                    <button
                      onClick={() => {
                        setShowProfileMenu(false);
                        logout();
                        setCurrentView('login');
                      }}
                      className="w-full text-left px-3 py-2 rounded-lg hover:bg-red-50 text-red-600 flex items-center gap-2 cursor-pointer font-medium"
                    >
                      <LogOut className="w-4 h-4 text-red-500" />
                      Sair / Trocar de Conta
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Main Header Container */}
      <div className="max-w-7xl mx-auto px-3 sm:px-4 py-2 sm:py-3 space-y-2 sm:space-y-0">
        {/* Row 1: Brand Logo + Mobile Actions */}
        <div className="flex items-center justify-between gap-3">
          {/* Logo & City Tag */}
          <button
            onClick={() => {
              setCurrentView('marketplace');
              setSelectedProduct(null);
              setSearchQuery('');
              setLocalSearch('');
              setSelectedCategory('Todos');
            }}
            className="flex items-center gap-2 text-left cursor-pointer group shrink-0"
          >
            <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-white text-emerald-700 flex items-center justify-center shadow-md group-hover:scale-105 transition-transform">
              <ShoppingBag className="w-5 h-5 sm:w-6 sm:h-6 fill-current" />
            </div>
            <div>
              <div className="font-black text-xl sm:text-2xl tracking-tight leading-none text-white flex items-center gap-1.5">
                BM Shop
                <span className="text-[9px] sm:text-[10px] uppercase font-black tracking-wider bg-blue-600 text-white px-1.5 py-0.5 rounded shadow-2xs">
                  Brumadinho
                </span>
              </div>
              <div className="text-[10px] sm:text-[11px] text-emerald-100 font-medium tracking-wide flex items-center gap-1">
                <MapPin className="w-2.5 h-2.5 text-emerald-300 hidden sm:inline" />
                <span>MarketPlace de Brumadinho e Região</span>
              </div>
            </div>
          </button>

          {/* Desktop Search Bar (shown on md: and above in the middle) */}
          <div className="hidden md:flex flex-1 max-w-xl mx-4">
            <form onSubmit={handleSearchSubmit} className="relative flex items-center w-full">
              <input
                type="text"
                placeholder="Buscar produtos em Brumadinho, eletrônicos, moda..."
                value={localSearch}
                onChange={(e) => setLocalSearch(e.target.value)}
                className="w-full bg-white text-gray-900 placeholder:text-gray-400 pl-4 pr-24 py-2 rounded-xl text-sm shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-400"
              />
              {localSearch && (
                <button
                  type="button"
                  onClick={handleClearSearch}
                  className="absolute right-14 text-gray-400 hover:text-gray-600 p-1 cursor-pointer"
                  title="Limpar pesquisa"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
              <button
                type="submit"
                className="absolute right-1 px-4 py-1.5 bg-emerald-600 hover:bg-emerald-700 text-white rounded-lg transition-colors flex items-center justify-center shadow cursor-pointer font-bold text-xs"
              >
                <Search className="w-4 h-4" />
              </button>
            </form>
          </div>

          {/* Action Buttons: Chat & Cart */}
          <div className="flex items-center gap-2 sm:gap-3 shrink-0">
            {/* Quick Chat Button (Organized touch target, never cut off!) */}
            <button
              onClick={() => setIsChatOpen(true)}
              className="relative p-2 sm:p-2.5 rounded-xl bg-white/15 hover:bg-white/25 active:scale-95 transition-all text-white flex items-center gap-1.5 cursor-pointer shadow-sm"
              title="Abrir Chat com Lojistas"
              aria-label="Abrir Chat com Lojistas"
            >
              <MessageCircle className="w-5 h-5 sm:w-5 sm:h-5" />
              <span className="hidden lg:inline font-semibold text-xs">Chat</span>
              {totalUnreadChatCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-blue-500 text-white text-[10px] font-black w-4.5 h-4.5 rounded-full flex items-center justify-center border-2 border-emerald-800 animate-pulse">
                  {totalUnreadChatCount}
                </span>
              )}
            </button>

            {/* Cart Button */}
            <motion.button
              onClick={() => setIsCartOpen(true)}
              animate={lastAddedCartItem ? { scale: [1, 1.12, 0.96, 1] } : { scale: 1 }}
              transition={{ duration: 0.45 }}
              className={`relative p-2 sm:p-2.5 rounded-xl bg-white text-emerald-800 hover:bg-emerald-50 active:scale-95 transition-all flex items-center gap-1.5 cursor-pointer shadow-md font-bold text-xs group ${
                lastAddedCartItem ? 'ring-4 ring-emerald-300/80 bg-emerald-50' : ''
              }`}
              title="Abrir Carrinho de Compras"
              aria-label="Abrir Carrinho de Compras"
            >
              <AnimatePresence>
                {lastAddedCartItem && (
                  <motion.span
                    key={lastAddedCartItem.id}
                    initial={{ opacity: 0, y: 6, scale: 0.6 }}
                    animate={{ opacity: 1, y: -22, scale: 1 }}
                    exit={{ opacity: 0, y: -32, scale: 0.8 }}
                    transition={{ duration: 0.55, ease: 'easeOut' }}
                    className="pointer-events-none absolute -top-1 left-1/2 -translate-x-1/2 bg-emerald-600 text-white text-[10px] font-black px-2 py-0.5 rounded-full shadow-lg border border-white whitespace-nowrap z-50"
                  >
                    +{lastAddedCartItem.quantity}
                  </motion.span>
                )}
              </AnimatePresence>
              <ShoppingCart
                className={`w-5 h-5 sm:w-5 sm:h-5 group-hover:scale-105 transition-transform ${
                  lastAddedCartItem ? 'text-emerald-600' : 'text-emerald-700'
                }`}
              />
              <span className="hidden sm:inline">Carrinho</span>
              {cartSelectedCount > 0 && (
                <motion.span
                  key={cartSelectedCount}
                  initial={{ scale: 0.7 }}
                  animate={{ scale: 1 }}
                  transition={{ type: 'spring', stiffness: 500, damping: 20 }}
                  className="bg-blue-600 text-white text-[10px] font-black px-1.5 py-0.2 rounded-full min-w-[18px] text-center border-2 border-white"
                >
                  {cartSelectedCount}
                </motion.span>
              )}
            </motion.button>
          </div>
        </div>

        {/* Row 2 on Mobile: Dedicated Full-Width Perfectly Sized Search Bar */}
        <div className="block md:hidden w-full pt-1 pb-1">
          <form onSubmit={handleSearchSubmit} className="relative flex items-center w-full">
            <input
              type="text"
              placeholder="Buscar produtos, artesanato, eletrônicos..."
              value={localSearch}
              onChange={(e) => setLocalSearch(e.target.value)}
              className="w-full bg-white text-gray-900 placeholder:text-gray-400 pl-3.5 pr-20 py-2 rounded-xl text-xs sm:text-sm shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-400"
            />
            {localSearch && (
              <button
                type="button"
                onClick={handleClearSearch}
                className="absolute right-12 text-gray-400 hover:text-gray-600 p-1 cursor-pointer"
                title="Limpar pesquisa"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
            <button
              type="submit"
              className="absolute right-1 px-3 py-1.5 bg-emerald-600 hover:bg-emerald-700 text-white rounded-lg transition-colors flex items-center justify-center shadow cursor-pointer font-bold text-xs"
            >
              <Search className="w-3.5 h-3.5" />
            </button>
          </form>
        </div>

        {/* Row 3: Trending tags horizontal scroll on all screens */}
        <div className="flex items-center gap-2 overflow-x-auto scrollbar-none py-0.5 text-[11px] text-emerald-100 whitespace-nowrap">
          <span className="text-emerald-200 font-bold flex items-center gap-1 shrink-0 text-[10px] sm:text-[11px]">
            <Sparkles className="w-3 h-3 text-blue-300" /> Em alta:
          </span>
          {trendingTags.map((tag) => (
            <button
              key={tag}
              onClick={() => {
                setLocalSearch(tag);
                setSearchQuery(tag);
                setCurrentView('marketplace');
                setSelectedProduct(null);
              }}
              className="px-2 py-0.5 rounded-full bg-white/10 hover:bg-white/20 hover:text-white transition-all cursor-pointer shrink-0 text-[10px] sm:text-[11px]"
            >
              {tag}
            </button>
          ))}
        </div>
      </div>

      {/* Desktop Navigation Bar (mirrors mobile bottom navigation on screens >= md) */}
      <nav
        id="desktop-navigation"
        aria-label="Navegação principal desktop"
        className="hidden md:block bg-white text-gray-600 border-t border-emerald-900/10 border-b border-gray-200/80"
      >
        <div className="max-w-7xl mx-auto px-4 flex items-center justify-between gap-2 overflow-x-auto scrollbar-none">
          <div className="flex items-center gap-1 py-1.5">
            {desktopNavItems.map((item) => {
              const Icon = item.icon;
              return (
                <button
                  key={item.id}
                  onClick={() => handleDesktopNav(item.id)}
                  className={`relative flex items-center gap-2 px-3 py-2 rounded-xl text-xs transition-all cursor-pointer whitespace-nowrap ${
                    item.isActive
                      ? 'bg-emerald-50 text-emerald-700 font-extrabold shadow-2xs ring-1 ring-emerald-200'
                      : 'text-gray-600 hover:text-emerald-700 hover:bg-gray-50 font-semibold'
                  }`}
                >
                  <Icon
                    className={`w-4 h-4 ${
                      item.isActive ? 'text-emerald-600 stroke-[2.4]' : 'stroke-[1.9]'
                    }`}
                  />
                  <span>{item.label}</span>
                  {item.badge > 0 && (
                    <span
                      className={`${item.badgeColor} text-white text-[10px] font-black min-w-[18px] h-4.5 px-1.5 rounded-full flex items-center justify-center leading-none`}
                    >
                      {item.badge > 99 ? '99+' : item.badge}
                    </span>
                  )}
                </button>
              );
            })}
          </div>

          <button
            onClick={() => handleDesktopNav('seller_center')}
            className={`flex items-center gap-2 px-3 py-2 my-1.5 rounded-xl text-xs transition-all cursor-pointer whitespace-nowrap shrink-0 ${
              currentView === 'seller_center'
                ? 'bg-blue-50 text-blue-700 font-extrabold ring-1 ring-blue-200'
                : 'text-gray-600 hover:text-blue-700 hover:bg-blue-50/70 font-semibold'
            }`}
          >
            <Store
              className={`w-4 h-4 ${
                currentView === 'seller_center' ? 'text-blue-600 stroke-[2.4]' : 'stroke-[1.9]'
              }`}
            />
            <span>Central do Lojista</span>
          </button>
        </div>
      </nav>
    </header>
  );
};
