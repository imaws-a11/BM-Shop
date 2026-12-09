import React from 'react';
import { useMarketplace } from '../context/MarketplaceContext';
import { CheckCircle2, AlertCircle, Info, X, AlertTriangle, ShoppingCart, ArrowRight } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export const ToastContainer: React.FC = () => {
  const { toasts, removeToast } = useMarketplace();

  return (
    <div
      id="toast-container"
      className="fixed top-4 left-3 right-3 sm:left-auto sm:right-5 sm:top-5 z-[60] flex flex-col gap-2 sm:max-w-sm sm:w-full pointer-events-none"
    >
      <AnimatePresence>
        {toasts.map((toast) => (
          <motion.div
            key={toast.id}
            layout
            initial={{ opacity: 0, y: -20, scale: 0.94 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -16, scale: 0.94 }}
            transition={{ type: 'spring', stiffness: 420, damping: 28 }}
            className={`pointer-events-auto relative overflow-hidden flex items-start gap-3 p-3.5 rounded-2xl shadow-2xl border backdrop-blur-md text-sm ${
              toast.type === 'success'
                ? 'bg-white/95 border-emerald-300 text-emerald-950'
                : toast.type === 'error'
                ? 'bg-white/95 border-rose-300 text-rose-950'
                : toast.type === 'warning'
                ? 'bg-white/95 border-amber-300 text-amber-950'
                : 'bg-white/95 border-blue-300 text-blue-950'
            }`}
          >
            {toast.imageUrl ? (
              <div className="relative shrink-0">
                <img
                  src={toast.imageUrl}
                  alt={toast.title || 'Produto'}
                  className="w-12 h-12 rounded-xl object-cover border border-emerald-200 shadow-xs"
                />
                {toast.badgeText && (
                  <span className="absolute -top-1.5 -right-1.5 bg-emerald-600 text-white text-[10px] font-black px-1.5 py-0.5 rounded-full shadow border border-white">
                    {toast.badgeText}
                  </span>
                )}
              </div>
            ) : (
              <div className="shrink-0 mt-0.5">
                {toast.type === 'success' && <CheckCircle2 className="w-5 h-5 text-emerald-600" />}
                {toast.type === 'error' && <AlertCircle className="w-5 h-5 text-rose-600" />}
                {toast.type === 'warning' && <AlertTriangle className="w-5 h-5 text-amber-600" />}
                {toast.type === 'info' && <Info className="w-5 h-5 text-blue-600" />}
              </div>
            )}

            <div className="flex-1 min-w-0">
              {toast.title && (
                <div className="font-extrabold text-gray-900 mb-0.5 flex items-center gap-1.5 text-xs sm:text-sm">
                  {toast.imageUrl && <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />}
                  <span className="truncate">{toast.title}</span>
                </div>
              )}
              <div className="text-xs text-gray-600 leading-snug line-clamp-2">{toast.message}</div>
              {toast.actionLabel && toast.onAction && (
                <button
                  onClick={() => {
                    toast.onAction?.();
                    removeToast(toast.id);
                  }}
                  className="mt-2 inline-flex items-center gap-1.5 text-xs font-extrabold text-emerald-700 hover:text-emerald-800 bg-emerald-50 hover:bg-emerald-100 border border-emerald-200 px-2.5 py-1 rounded-lg transition-colors cursor-pointer"
                >
                  <ShoppingCart className="w-3.5 h-3.5" />
                  <span>{toast.actionLabel}</span>
                  <ArrowRight className="w-3 h-3" />
                </button>
              )}
            </div>

            <button
              onClick={() => removeToast(toast.id)}
              className="shrink-0 text-gray-400 hover:text-gray-600 transition-colors p-0.5 cursor-pointer"
              aria-label="Fechar notificação"
            >
              <X className="w-4 h-4" />
            </button>

            {/* Auto-dismiss progress bar */}
            <motion.div
              initial={{ scaleX: 1 }}
              animate={{ scaleX: 0 }}
              transition={{ duration: 4, ease: 'linear' }}
              style={{ transformOrigin: 'left' }}
              className={`absolute bottom-0 left-0 right-0 h-0.5 ${
                toast.type === 'success'
                  ? 'bg-emerald-500'
                  : toast.type === 'error'
                  ? 'bg-rose-500'
                  : toast.type === 'warning'
                  ? 'bg-amber-500'
                  : 'bg-blue-500'
              }`}
            />
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
};
