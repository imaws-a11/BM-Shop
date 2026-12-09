import React from 'react';
import { useMarketplace } from '../context/MarketplaceContext';
import {
  Home,
  Zap,
  Heart,
  Package,
  ShoppingCart,
  User,
  BellRing,
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export const BottomNav: React.FC = () => {
  const {
    currentView,
    setCurrentView,
    setSelectedProduct,
    cartSelectedCount,
    setIsCartOpen,
    favorites,
    monitoredProductIds,
    orders,
    lastAddedCartItem,
  } = useMarketplace();

  const activeOrdersCount = orders.filter(
    (o) => o.status !== 'completed' && o.status !== 'cancelled'
  ).length;

  const monitoredOrFavCount = favorites.length + monitoredProductIds.length;

  const handleNav = (view: 'marketplace' | 'orders' | 'coupons' | 'profile' | 'favorites') => {
    setSelectedProduct(null);
    setCurrentView(view);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const navItems = [
    {
      id: 'marketplace',
      label: 'Início',
      icon: Home,
      isActive: currentView === 'marketplace',
      onClick: () => handleNav('marketplace'),
      badge: 0,
    },
    {
      id: 'coupons',
      label: 'Ofertas',
      icon: Zap,
      isActive: currentView === 'coupons',
      onClick: () => handleNav('coupons'),
      badge: 0,
    },
    {
      id: 'favorites',
      label: 'Favoritos',
      icon: monitoredProductIds.length > 0 ? BellRing : Heart,
      isActive: currentView === 'favorites',
      onClick: () => handleNav('favorites'),
      badge: monitoredOrFavCount,
      badgeColor: 'bg-blue-600',
    },
    {
      id: 'orders',
      label: 'Pedidos',
      icon: Package,
      isActive: currentView === 'orders',
      onClick: () => handleNav('orders'),
      badge: activeOrdersCount,
      badgeColor: 'bg-emerald-600',
    },
    {
      id: 'cart',
      label: 'Carrinho',
      icon: ShoppingCart,
      isActive: false,
      onClick: () => setIsCartOpen(true),
      badge: cartSelectedCount,
      badgeColor: 'bg-blue-600',
    },
    {
      id: 'profile',
      label: 'Conta',
      icon: User,
      isActive: currentView === 'profile' || currentView === 'addresses',
      onClick: () => handleNav('profile'),
      badge: 0,
    },
  ];

  return (
    <nav
      id="mobile-bottom-navigation"
      aria-label="Navegação inferior mobile"
      className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-white/95 backdrop-blur-md border-t border-gray-200 shadow-[0_-4px_25px_rgba(0,0,0,0.08)]"
      style={{ paddingBottom: 'max(env(safe-area-inset-bottom), 6px)' }}
    >
      <div className="grid grid-cols-6 items-center px-1 pt-1.5 pb-1">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isCartHighlight = item.id === 'cart' && Boolean(lastAddedCartItem);
          return (
            <button
              key={item.id}
              onClick={item.onClick}
              className={`relative flex flex-col items-center justify-center py-1 px-0.5 rounded-xl transition-all cursor-pointer select-none ${
                isCartHighlight
                  ? 'text-emerald-700 font-extrabold bg-emerald-50'
                  : item.isActive
                  ? 'text-emerald-700 font-extrabold'
                  : 'text-gray-500 hover:text-gray-800 font-medium'
              }`}
            >
              <AnimatePresence>
                {isCartHighlight && lastAddedCartItem && (
                  <motion.span
                    key={lastAddedCartItem.id}
                    initial={{ opacity: 0, y: 4, scale: 0.6 }}
                    animate={{ opacity: 1, y: -16, scale: 1 }}
                    exit={{ opacity: 0, y: -24, scale: 0.8 }}
                    transition={{ duration: 0.5, ease: 'easeOut' }}
                    className="pointer-events-none absolute -top-2 left-1/2 -translate-x-1/2 bg-emerald-600 text-white text-[9px] font-black px-1.5 py-0.5 rounded-full shadow-md border border-white whitespace-nowrap"
                  >
                    +{lastAddedCartItem.quantity}
                  </motion.span>
                )}
              </AnimatePresence>
              <motion.div
                animate={isCartHighlight ? { scale: [1, 1.25, 0.95, 1] } : { scale: 1 }}
                transition={{ duration: 0.45 }}
                className="relative flex items-center justify-center"
              >
                <Icon
                  className={`w-5 h-5 transition-transform duration-200 ${
                    isCartHighlight
                      ? 'text-emerald-600 stroke-[2.5]'
                      : item.isActive
                      ? 'scale-110 text-emerald-700 stroke-[2.5]'
                      : 'stroke-[1.8]'
                  }`}
                />
                {item.badge > 0 && (
                  <motion.span
                    key={`${item.id}-${item.badge}`}
                    initial={item.id === 'cart' ? { scale: 0.7 } : false}
                    animate={{ scale: 1 }}
                    transition={{ type: 'spring', stiffness: 500, damping: 20 }}
                    className={`absolute -top-1.5 -right-2 ${
                      item.badgeColor || 'bg-blue-600'
                    } text-white text-[9px] font-black min-w-[16px] h-4 px-1 rounded-full flex items-center justify-center shadow-xs border border-white`}
                  >
                    {item.badge > 99 ? '99+' : item.badge}
                  </motion.span>
                )}
              </motion.div>
              <span className="text-[10px] mt-1 tracking-tight leading-none truncate max-w-full">
                {item.label}
              </span>
              {item.isActive && (
                <span className="w-1.5 h-1.5 bg-emerald-600 rounded-full mt-0.5"></span>
              )}
            </button>
          );
        })}
      </div>
    </nav>
  );
};
