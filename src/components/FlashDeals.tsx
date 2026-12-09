import React, { useState, useEffect } from 'react';
import { useMarketplace } from '../context/MarketplaceContext';
import { Flame, Clock, ChevronRight, ShoppingCart } from 'lucide-react';
import { formatBRL } from '../utils/formatters';

export const FlashDeals: React.FC = () => {
  const { products, setSelectedProduct, addToCart } = useMarketplace();
  const [timeLeft, setTimeLeft] = useState({ hours: 3, minutes: 42, seconds: 19 });

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev.seconds > 0) {
          return { ...prev, seconds: prev.seconds - 1 };
        } else if (prev.minutes > 0) {
          return { ...prev, minutes: prev.minutes - 1, seconds: 59 };
        } else if (prev.hours > 0) {
          return { ...prev, hours: prev.hours - 1, minutes: 59, seconds: 59 };
        }
        return { hours: 4, minutes: 0, seconds: 0 };
      });
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const flashProducts = products.filter((p) => p.isFlashDeal);

  if (flashProducts.length === 0) return null;

  return (
    <div className="bg-white rounded-2xl p-4 sm:p-5 shadow-sm border border-emerald-100 overflow-hidden">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-3 mb-4 pb-3 border-b border-gray-100">
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-1.5 text-emerald-700">
            <Flame className="w-6 h-6 fill-current animate-bounce text-emerald-600" />
            <h2 className="font-extrabold text-lg sm:text-xl uppercase tracking-tight text-emerald-800">
              Ofertas Relâmpago em Brumadinho
            </h2>
          </div>

          {/* Countdown Clock */}
          <div className="flex items-center gap-1 text-xs font-bold text-white">
            <span className="bg-slate-900 px-2 py-1 rounded">
              {timeLeft.hours.toString().padStart(2, '0')}
            </span>
            <span className="text-slate-900">:</span>
            <span className="bg-slate-900 px-2 py-1 rounded">
              {timeLeft.minutes.toString().padStart(2, '0')}
            </span>
            <span className="text-slate-900">:</span>
            <span className="bg-slate-900 px-2 py-1 rounded">
              {timeLeft.seconds.toString().padStart(2, '0')}
            </span>
          </div>
        </div>

        <div className="text-xs font-bold text-blue-600 hover:text-blue-700 flex items-center gap-0.5 cursor-pointer">
          Ver todas as ofertas
          <ChevronRight className="w-4 h-4" />
        </div>
      </div>

      {/* Products Row */}
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3 sm:gap-4">
        {flashProducts.map((product) => {
          const soldPct = product.flashDealSoldPercentage || 65;

          return (
            <div
              key={product.id}
              onClick={() => setSelectedProduct(product)}
              className="group cursor-pointer rounded-xl border border-gray-100 p-2.5 hover:shadow-lg hover:border-emerald-300 transition-all flex flex-col justify-between bg-white relative"
            >
              {/* Discount Tag */}
              <div className="absolute top-2 right-2 z-10 bg-blue-600 text-white font-extrabold text-[11px] px-1.5 py-0.5 rounded shadow-sm">
                -{product.discountPercentage}%
              </div>

              {/* Image */}
              <div className="aspect-square rounded-lg overflow-hidden bg-gray-50 mb-2 relative">
                <img
                  src={product.images?.[0] || 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=800&auto=format&fit=crop&q=80'}
                  alt={product.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
              </div>

              {/* Product Info */}
              <div className="space-y-1.5">
                <h4 className="text-xs font-semibold text-gray-800 line-clamp-2 leading-snug group-hover:text-emerald-700 transition-colors">
                  {product.title}
                </h4>

                <div className="flex items-baseline gap-1.5">
                  <span className="text-sm sm:text-base font-extrabold text-emerald-700">
                    {formatBRL(product.price)}
                  </span>
                  <span className="text-[11px] text-gray-400 line-through">
                    {formatBRL(product.originalPrice)}
                  </span>
                </div>

                {/* Progress bar sold */}
                <div className="relative w-full bg-emerald-100/70 rounded-full h-4 overflow-hidden flex items-center justify-center">
                  <div
                    className="absolute left-0 top-0 bottom-0 bg-gradient-to-r from-emerald-500 to-teal-600 rounded-full"
                    style={{ width: `${soldPct}%` }}
                  />
                  <span className="relative text-[9px] font-extrabold text-white uppercase tracking-wider drop-shadow-sm">
                    {soldPct >= 90 ? 'Quase Esgotado' : `${soldPct}% Vendido`}
                  </span>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
