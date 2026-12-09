import React, { useState, useEffect } from 'react';
import { useMarketplace } from '../context/MarketplaceContext';
import {
  ChevronLeft,
  ChevronRight,
  Truck,
  Coins,
  ShieldCheck,
  Zap,
  Ticket,
  Sparkles,
} from 'lucide-react';

export const PromoBannerCarousel: React.FC = () => {
  const { setCurrentView, setSelectedCategory, claimCoupon } = useMarketplace();
  const [currentSlide, setCurrentSlide] = useState(0);

  const banners = [
    {
      id: 1,
      title: 'SUPER FESTIVAL BM SHOP BRUMADINHO',
      subtitle: 'Comércio Local & Regional: Frete Promocional + Até 60% OFF em Destaques',
      bgGradient: 'from-emerald-700 via-teal-700 to-blue-800',
      badge: 'DESTAQUES DE BRUMADINHO',
      actionText: 'Resgatar Cupons',
      actionView: 'coupons' as const,
      imgUrl: 'https://images.unsplash.com/photo-1607082348824-0a96f2a4b9da?w=600&auto=format&fit=crop&q=80',
    },
    {
      id: 2,
      title: 'BM MALL: LOJAS OFICIAIS & PARCEIROS',
      subtitle: 'Produtos autênticos com Garantia de Compra, Devolução Fácil em 30 dias e Envio Ágil',
      bgGradient: 'from-blue-700 via-indigo-700 to-teal-800',
      badge: 'GARANTIA BM SHOP',
      actionText: 'Ver Eletrônicos & Casa',
      categoryTarget: 'Eletrônicos',
      imgUrl: 'https://images.unsplash.com/photo-1550009158-9ebf69173e03?w=600&auto=format&fit=crop&q=80',
    },
    {
      id: 3,
      title: 'CHAT INTEGRADO COM COMERCIANTES',
      subtitle: 'Negocie valores, tire dúvidas ao vivo com o lojista e compre com segurança total',
      bgGradient: 'from-emerald-800 via-teal-800 to-cyan-800',
      badge: 'CONTATO DIRETO & SEGURO',
      actionText: 'Conhecer Recursos',
      imgUrl: 'https://images.unsplash.com/photo-1577563908411-5077b6dc7624?w=600&auto=format&fit=crop&q=80',
    },
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % banners.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [banners.length]);

  return (
    <div className="space-y-4">
      {/* Main Carousel Banner */}
      <div className="relative overflow-hidden rounded-2xl shadow-xl h-48 sm:h-64 md:h-72">
        {banners.map((banner, index) => (
          <div
            key={banner.id}
            className={`absolute inset-0 transition-opacity duration-700 flex items-center justify-between p-6 sm:p-10 bg-gradient-to-r ${
              banner.bgGradient
            } text-white ${index === currentSlide ? 'opacity-100 z-10' : 'opacity-0 z-0 pointer-events-none'}`}
          >
            <div className="max-w-xl space-y-2 sm:space-y-3 z-10">
              <span className="inline-flex items-center gap-1 bg-white/20 backdrop-blur-md text-amber-200 text-xs font-extrabold px-2.5 py-1 rounded-full uppercase tracking-wider">
                <Sparkles className="w-3.5 h-3.5" />
                {banner.badge}
              </span>
              <h2 className="text-xl sm:text-3xl md:text-4xl font-extrabold tracking-tight leading-tight drop-shadow-sm">
                {banner.title}
              </h2>
              <p className="text-xs sm:text-sm text-white/90 leading-relaxed drop-shadow-sm max-w-md">
                {banner.subtitle}
              </p>
              <div className="pt-2">
                <button
                  onClick={() => {
                    if (banner.actionView) {
                      setCurrentView(banner.actionView);
                    } else if (banner.categoryTarget) {
                      setSelectedCategory(banner.categoryTarget);
                    }
                  }}
                  className="bg-white text-gray-900 hover:bg-amber-100 font-bold text-xs sm:text-sm px-5 py-2.5 rounded-xl shadow-lg transition-all transform hover:-translate-y-0.5 active:translate-y-0 flex items-center gap-2 cursor-pointer"
                >
                  {banner.actionText}
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>

            <div className="hidden sm:block relative w-48 md:w-64 h-full shrink-0">
              <img
                src={banner.imgUrl}
                alt={banner.title}
                className="w-full h-full object-cover rounded-xl shadow-2xl opacity-90 rotate-2 transform hover:rotate-0 transition-transform"
              />
            </div>
          </div>
        ))}

        {/* Carousel Controls */}
        <button
          onClick={() => setCurrentSlide((prev) => (prev - 1 + banners.length) % banners.length)}
          className="absolute left-3 top-1/2 -translate-y-1/2 z-20 w-8 h-8 rounded-full bg-black/30 hover:bg-black/50 text-white flex items-center justify-center backdrop-blur-sm transition-all"
        >
          <ChevronLeft className="w-5 h-5" />
        </button>
        <button
          onClick={() => setCurrentSlide((prev) => (prev + 1) % banners.length)}
          className="absolute right-3 top-1/2 -translate-y-1/2 z-20 w-8 h-8 rounded-full bg-black/30 hover:bg-black/50 text-white flex items-center justify-center backdrop-blur-sm transition-all"
        >
          <ChevronRight className="w-5 h-5" />
        </button>

        {/* Dots */}
        <div className="absolute bottom-3 left-1/2 -translate-x-1/2 z-20 flex gap-2">
          {banners.map((_, i) => (
            <button
              key={i}
              onClick={() => setCurrentSlide(i)}
              className={`h-2 rounded-full transition-all ${
                i === currentSlide ? 'w-6 bg-white' : 'w-2 bg-white/40'
              }`}
            />
          ))}
        </div>
      </div>

      {/* BM Shop Feature Quick Icons Row */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        <div
          onClick={() => setCurrentView('coupons')}
          className="bg-white p-3 rounded-xl border border-gray-100 shadow-sm flex items-center gap-3 hover:shadow-md transition-shadow cursor-pointer group"
        >
          <div className="w-10 h-10 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center group-hover:scale-110 transition-transform">
            <Truck className="w-5 h-5" />
          </div>
          <div>
            <div className="text-xs font-bold text-gray-900">Frete Brumadinho</div>
            <div className="text-[11px] text-gray-500">Cupons e envios locais</div>
          </div>
        </div>

        <div
          onClick={() => setCurrentView('coupons')}
          className="bg-white p-3 rounded-xl border border-gray-100 shadow-sm flex items-center gap-3 hover:shadow-md transition-shadow cursor-pointer group"
        >
          <div className="w-10 h-10 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center group-hover:scale-110 transition-transform">
            <Coins className="w-5 h-5" />
          </div>
          <div>
            <div className="text-xs font-bold text-gray-900">Moedas BM Shop</div>
            <div className="text-[11px] text-gray-500">Cashback em compras</div>
          </div>
        </div>

        <div
          onClick={() => setCurrentView('marketplace')}
          className="bg-white p-3 rounded-xl border border-gray-100 shadow-sm flex items-center gap-3 hover:shadow-md transition-shadow cursor-pointer group"
        >
          <div className="w-10 h-10 rounded-xl bg-teal-50 text-teal-600 flex items-center justify-center group-hover:scale-110 transition-transform">
            <ShieldCheck className="w-5 h-5" />
          </div>
          <div>
            <div className="text-xs font-bold text-gray-900">Garantia BM Shop</div>
            <div className="text-[11px] text-gray-500">Pagamento retido seguro</div>
          </div>
        </div>

        <div
          onClick={() => setCurrentView('coupons')}
          className="bg-white p-3 rounded-xl border border-gray-100 shadow-sm flex items-center gap-3 hover:shadow-md transition-shadow cursor-pointer group"
        >
          <div className="w-10 h-10 rounded-xl bg-indigo-50 text-indigo-600 flex items-center justify-center group-hover:scale-110 transition-transform">
            <Ticket className="w-5 h-5" />
          </div>
          <div>
            <div className="text-xs font-bold text-gray-900">Cupons Diários</div>
            <div className="text-[11px] text-gray-500">Até R$ 50 OFF</div>
          </div>
        </div>
      </div>
    </div>
  );
};
