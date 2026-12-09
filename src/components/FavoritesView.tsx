import React, { useState } from 'react';
import { useMarketplace } from '../context/MarketplaceContext';
import {
  Heart,
  Bell,
  BellRing,
  TrendingDown,
  ShoppingCart,
  MessageCircle,
  Sparkles,
  ArrowRight,
  ShieldCheck,
  Package,
  Check,
} from 'lucide-react';
import { ProductCard } from './ProductCard';
import { formatBRL } from '../utils/formatters';

export const FavoritesView: React.FC = () => {
  const {
    favorites,
    monitoredProductIds,
    products,
    togglePriceMonitoring,
    simulatePriceDrop,
    setSelectedProduct,
    setCurrentView,
    addToCart,
    openChatWithSeller,
  } = useMarketplace();

  const [activeTab, setActiveTab] = useState<'monitored' | 'all'>('monitored');
  const [recentlyAddedId, setRecentlyAddedId] = useState<string | null>(null);

  const handleQuickAdd = (prod: typeof products[number]) => {
    addToCart(prod, 1);
    setRecentlyAddedId(prod.id);
    setTimeout(() => {
      setRecentlyAddedId((prev) => (prev === prod.id ? null : prev));
    }, 1500);
  };

  const monitoredProducts = products.filter((p) => monitoredProductIds.includes(p.id));
  const favoriteProducts = products.filter((p) => favorites.includes(p.id));

  return (
    <div className="max-w-5xl mx-auto space-y-6">
      {/* Header Banner */}
      <div className="bg-gradient-to-r from-emerald-800 via-teal-800 to-blue-800 text-white rounded-3xl p-5 sm:p-7 shadow-xl relative overflow-hidden">
        <div className="max-w-xl space-y-2 relative z-10">
          <div className="inline-flex items-center gap-1.5 bg-white/20 backdrop-blur-md px-3 py-1 rounded-full text-xs font-black uppercase text-emerald-200">
            <BellRing className="w-3.5 h-3.5 text-amber-300" />
            Radar de Preços & Favoritos BM Shop
          </div>
          <h1 className="text-2xl sm:text-3xl font-black tracking-tight leading-tight">
            Seus Produtos Salvos & Alertas de Baixa de Preço
          </h1>
          <p className="text-xs sm:text-sm text-white/90 leading-relaxed">
            Acompanhe a variação de preço dos seus itens favoritos em tempo real e receba notificações
            visuais via Toast assim que um vendedor reduzir o valor!
          </p>
        </div>

        <div className="hidden sm:block absolute right-8 -bottom-8 opacity-20">
          <Heart className="w-56 h-56 text-white" />
        </div>
      </div>

      {/* Tabs */}
      <div className="bg-white rounded-2xl p-2 shadow-sm border border-gray-100 flex gap-2 overflow-x-auto">
        <button
          onClick={() => setActiveTab('monitored')}
          className={`flex-1 min-w-[160px] py-2.5 px-4 rounded-xl text-xs font-bold transition-all flex items-center justify-center gap-2 cursor-pointer ${
            activeTab === 'monitored'
              ? 'bg-blue-600 text-white shadow-sm'
              : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
          }`}
        >
          <BellRing className="w-4 h-4" />
          <span>Preços Monitorados ({monitoredProducts.length})</span>
        </button>

        <button
          onClick={() => setActiveTab('all')}
          className={`flex-1 min-w-[160px] py-2.5 px-4 rounded-xl text-xs font-bold transition-all flex items-center justify-center gap-2 cursor-pointer ${
            activeTab === 'all'
              ? 'bg-emerald-600 text-white shadow-sm'
              : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
          }`}
        >
          <Heart className="w-4 h-4" />
          <span>Todos os Favoritos ({favoriteProducts.length})</span>
        </button>
      </div>

      {/* Monitored Products Tab */}
      {activeTab === 'monitored' && (
        <div className="space-y-4">
          <div className="bg-blue-50/80 border border-blue-200 rounded-2xl p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-blue-600 text-white flex items-center justify-center shrink-0 shadow-sm">
                <Bell className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-bold text-xs text-blue-950">
                  Como funciona o Monitor de Preço BM Shop?
                </h3>
                <p className="text-[11px] text-blue-800">
                  Ao ativar o alerta em qualquer produto, nosso sistema acompanha o preço do vendedor.
                  Quando houver redução, um Toast visual comemora e alerta você imediatamente!
                </p>
              </div>
            </div>
            {monitoredProducts.length > 0 && (
              <span className="text-xs font-bold text-blue-700 bg-white px-3 py-1.5 rounded-xl border border-blue-200 shrink-0 self-start sm:self-auto">
                {monitoredProducts.length} produto(s) ativo(s)
              </span>
            )}
          </div>

          {monitoredProducts.length === 0 ? (
            <div className="bg-white rounded-2xl p-12 text-center border border-gray-100 shadow-sm space-y-4">
              <div className="w-16 h-16 bg-blue-50 text-blue-500 rounded-full flex items-center justify-center mx-auto">
                <BellRing className="w-8 h-8" />
              </div>
              <div className="space-y-1">
                <h3 className="font-bold text-gray-900 text-sm">Nenhum produto monitorado no momento</h3>
                <p className="text-xs text-gray-500 max-w-sm mx-auto">
                  Abra qualquer produto da loja e clique no botão <strong>"Monitorar Preço"</strong> para receber avisos quando o preço cair.
                </p>
              </div>
              <button
                onClick={() => setCurrentView('marketplace')}
                className="bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold px-5 py-2.5 rounded-xl shadow transition-colors cursor-pointer inline-flex items-center gap-2"
              >
                <span>Explorar Produtos na Loja</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {monitoredProducts.map((prod) => (
                <div
                  key={prod.id}
                  className="bg-white rounded-2xl p-4 border border-blue-200/80 shadow-sm hover:shadow-md transition-all flex flex-col justify-between gap-4"
                >
                  <div className="flex gap-3">
                    <img
                      src={
                        prod.images?.[0] && prod.images[0].trim() !== ''
                          ? prod.images[0]
                          : 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=800&auto=format&fit=crop&q=80'
                      }
                      alt={prod.title}
                      onClick={() => setSelectedProduct(prod)}
                      className="w-24 h-24 rounded-xl object-cover border border-gray-100 cursor-pointer shrink-0 hover:scale-105 transition-transform"
                    />
                    <div className="space-y-1 flex-1 min-w-0">
                      <div className="flex items-center gap-1.5">
                        <span className="text-[10px] font-bold bg-blue-100 text-blue-700 px-2 py-0.5 rounded">
                          Alerta Ativo
                        </span>
                        {prod.seller.isOfficial && (
                          <span className="text-[10px] font-bold bg-emerald-100 text-emerald-800 px-1.5 py-0.5 rounded flex items-center gap-1">
                            <ShieldCheck className="w-3 h-3" /> BM Mall
                          </span>
                        )}
                      </div>
                      <h4
                        onClick={() => setSelectedProduct(prod)}
                        className="font-bold text-xs text-gray-900 line-clamp-2 cursor-pointer hover:text-emerald-700 transition-colors"
                      >
                        {prod.title}
                      </h4>
                      <div className="flex items-baseline gap-2 pt-1">
                        <span className="text-base font-black text-emerald-800">
                          {formatBRL(prod.price)}
                        </span>
                        {prod.originalPrice > prod.price && (
                          <span className="text-xs text-gray-400 line-through">
                            {formatBRL(prod.originalPrice)}
                          </span>
                        )}
                      </div>
                    </div>
                  </div>

                  {/* Action row with simulate price drop */}
                  <div className="pt-3 border-t border-gray-100 flex flex-wrap items-center justify-between gap-2">
                    <button
                      onClick={() => simulatePriceDrop(prod.id)}
                      className="bg-emerald-50 hover:bg-emerald-100 text-emerald-800 border border-emerald-300 font-bold text-xs px-3 py-1.5 rounded-xl flex items-center gap-1.5 transition-colors cursor-pointer"
                      title="Simula uma queda de preço real do produto para disparar a notificação visual Toast"
                    >
                      <TrendingDown className="w-4 h-4 text-emerald-600" />
                      <span>Simular Queda de Preço</span>
                    </button>

                    <div className="flex items-center gap-1.5">
                      <button
                        onClick={() => handleQuickAdd(prod)}
                        className={`p-2 text-white rounded-xl shadow-xs transition-all cursor-pointer active:scale-90 ${
                          recentlyAddedId === prod.id
                            ? 'bg-emerald-700 ring-2 ring-emerald-300 scale-105'
                            : 'bg-emerald-600 hover:bg-emerald-700'
                        }`}
                        title="Adicionar ao Carrinho"
                      >
                        {recentlyAddedId === prod.id ? (
                          <Check className="w-4 h-4 stroke-[3]" />
                        ) : (
                          <ShoppingCart className="w-4 h-4" />
                        )}
                      </button>
                      <button
                        onClick={() => togglePriceMonitoring(prod.id)}
                        className="px-2.5 py-1.5 text-xs text-red-600 hover:bg-red-50 rounded-xl transition-colors font-medium cursor-pointer"
                      >
                        Desativar
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* All Favorites Tab */}
      {activeTab === 'all' && (
        <div>
          {favoriteProducts.length === 0 ? (
            <div className="bg-white rounded-2xl p-12 text-center border border-gray-100 shadow-sm space-y-4">
              <div className="w-16 h-16 bg-red-50 text-red-400 rounded-full flex items-center justify-center mx-auto">
                <Heart className="w-8 h-8" />
              </div>
              <div className="space-y-1">
                <h3 className="font-bold text-gray-900 text-sm">Sua lista de favoritos está vazia</h3>
                <p className="text-xs text-gray-500 max-w-sm mx-auto">
                  Toque no ícone de coração nos produtos da vitrine para salvá-los aqui para comprar mais tarde.
                </p>
              </div>
              <button
                onClick={() => setCurrentView('marketplace')}
                className="bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold px-5 py-2.5 rounded-xl shadow transition-colors cursor-pointer inline-flex items-center gap-2"
              >
                <span>Ir para a Loja</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3 sm:gap-4">
              {favoriteProducts.map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
};
