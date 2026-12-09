import React from 'react';
import { useMarketplace } from '../context/MarketplaceContext';
import { Ticket, Truck, Coins, ShieldCheck, Check, Sparkles, Zap } from 'lucide-react';
import { formatBRL } from '../utils/formatters';

export const CouponsView: React.FC = () => {
  const { coupons, claimCoupon, userProfile, setCurrentView, setIsCartOpen } = useMarketplace();

  return (
    <div className="max-w-5xl mx-auto space-y-6">
      {/* Header Banner */}
      <div className="bg-gradient-to-r from-emerald-800 via-teal-700 to-blue-800 text-white rounded-3xl p-6 sm:p-8 shadow-xl relative overflow-hidden">
        <div className="max-w-xl space-y-2 relative z-10">
          <div className="inline-flex items-center gap-1.5 bg-white/20 backdrop-blur-md px-3 py-1 rounded-full text-xs font-black uppercase text-emerald-200">
            <Sparkles className="w-3.5 h-3.5" />
            Central de Vouchers & Descontos BM Shop
          </div>
          <h1 className="text-2xl sm:text-3xl font-black tracking-tight leading-tight">
            Economize em dobro com Cupons Diários e Frete Promocional em Brumadinho!
          </h1>
          <p className="text-xs sm:text-sm text-white/90 leading-relaxed">
            Resgate seus cupons abaixo e aproveite descontos automáticos aplicados diretamente no seu
            carrinho de compras.
          </p>
        </div>

        <div className="hidden sm:block absolute right-6 -bottom-6 opacity-20">
          <Ticket className="w-64 h-64 text-white rotate-12" />
        </div>
      </div>

      {/* Moedas BM Shop Card */}
      <div className="bg-white p-5 rounded-2xl border border-emerald-200 shadow-sm flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-3.5">
          <div className="w-12 h-12 rounded-2xl bg-emerald-50 text-emerald-600 flex items-center justify-center shadow-inner">
            <Coins className="w-6 h-6" />
          </div>
          <div>
            <div className="text-xs text-gray-500 font-semibold">Suas Moedas BM Shop</div>
            <div className="text-lg font-black text-gray-900 flex items-center gap-2">
              <span>{userProfile.coins} Moedas</span>
              <span className="text-xs font-bold text-emerald-700 bg-emerald-100 px-2 py-0.5 rounded-full">
                = {formatBRL(userProfile.coins / 100)} de desconto
              </span>
            </div>
          </div>
        </div>

        <div className="text-xs text-gray-500">
          💡 Ganhe +10 moedas para cada avaliação de produto com foto que fizer!
        </div>
      </div>

      {/* Coupons List */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {coupons.map((coupon) => {
          const isClaimed = coupon.claimed || (userProfile?.claimedCoupons && userProfile.claimedCoupons.includes(coupon.id));

          return (
            <div
              key={coupon.id}
              className={`rounded-2xl border-2 p-4 flex items-center justify-between gap-4 transition-all ${
                isClaimed
                  ? 'bg-emerald-50/50 border-emerald-200 shadow-xs'
                  : 'bg-white border-gray-200 hover:border-emerald-300 shadow-sm'
              }`}
            >
              {/* Left icon & value */}
              <div className="flex items-center gap-3.5 min-w-0">
                <div
                  className={`w-12 h-12 rounded-2xl flex items-center justify-center shrink-0 shadow-inner ${
                    coupon.type === 'free_shipping'
                      ? 'bg-emerald-50 text-emerald-600'
                      : 'bg-blue-50 text-blue-600'
                  }`}
                >
                  {coupon.type === 'free_shipping' ? (
                    <Truck className="w-6 h-6" />
                  ) : (
                    <Ticket className="w-6 h-6" />
                  )}
                </div>

                <div className="space-y-0.5 min-w-0">
                  <span className="text-[10px] font-extrabold uppercase px-1.5 py-0.2 rounded bg-gray-100 text-gray-700">
                    CÓDIGO: {coupon.code}
                  </span>
                  <h3 className="font-extrabold text-sm text-gray-900 truncate">{coupon.title}</h3>
                  <p className="text-[11px] text-gray-500 line-clamp-1">{coupon.description}</p>
                  <div className="text-[10px] font-bold text-emerald-700">
                    Gasto Mínimo: {formatBRL(coupon.minSpend)}
                  </div>
                </div>
              </div>

              {/* Action Button */}
              <div className="shrink-0">
                {isClaimed ? (
                  <button
                    onClick={() => {
                      setCurrentView('marketplace');
                      setIsCartOpen(true);
                    }}
                    className="bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs px-4 py-2 rounded-xl flex items-center gap-1 shadow-sm transition-colors cursor-pointer"
                  >
                    <Check className="w-3.5 h-3.5" />
                    <span>Usar Agora</span>
                  </button>
                ) : (
                  <button
                    onClick={() => claimCoupon(coupon.id)}
                    className="bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold text-xs px-4 py-2 rounded-xl shadow-md transition-all cursor-pointer transform hover:-translate-y-0.5 active:translate-y-0"
                  >
                    Resgatar
                  </button>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
