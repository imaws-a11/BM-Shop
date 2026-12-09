import React, { useState, useEffect } from 'react';
import { useMarketplace } from '../context/MarketplaceContext';
import {
  Star,
  Truck,
  ShieldCheck,
  Heart,
  MessageCircle,
  ShoppingCart,
  Zap,
  Check,
  ChevronRight,
  Store,
  Clock,
  ThumbsUp,
  Image as ImageIcon,
  HelpCircle,
  X,
  Share2,
  Bell,
  BellRing,
  TrendingDown,
  CheckCircle2,
  ArrowRight,
} from 'lucide-react';
import { formatBRL, formatCompactNumber, calculateShippingEstimate } from '../utils/formatters';
import { ProductVariation } from '../types';

export const ProductDetailModal: React.FC = () => {
  const {
    selectedProduct,
    setSelectedProduct,
    addToCart,
    openChatWithSeller,
    reviews,
    toggleHelpfulReview,
    setIsCheckoutOpen,
    favorites,
    toggleFavorite,
    setReviewModalOrder,
    showToast,
    monitoredProductIds,
    togglePriceMonitoring,
    simulatePriceDrop,
    setIsCartOpen,
  } = useMarketplace();

  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const [selectedVariation, setSelectedVariation] = useState<ProductVariation | undefined>(
    selectedProduct?.variations ? selectedProduct.variations.options[0] : undefined
  );
  const [quantity, setQuantity] = useState(1);
  const [cepInput, setCepInput] = useState('01310-100');
  const [shippingResult, setShippingResult] = useState<{ price: number; days: number; carrier: string } | null>(
    calculateShippingEstimate('01310-100')
  );
  const [selectedReviewFilter, setSelectedReviewFilter] = useState<'all' | '5' | '4' | 'photos'>('all');
  const [justAdded, setJustAdded] = useState(false);

  useEffect(() => {
    setActiveImageIndex(0);
    setSelectedVariation(selectedProduct?.variations ? selectedProduct.variations.options[0] : undefined);
    setQuantity(1);
    setSelectedReviewFilter('all');
    setJustAdded(false);
  }, [selectedProduct?.id]);

  useEffect(() => {
    if (!justAdded) return;
    const timer = setTimeout(() => setJustAdded(false), 2000);
    return () => clearTimeout(timer);
  }, [justAdded]);

  if (!selectedProduct) return null;

  const isFavorited = favorites.includes(selectedProduct.id);
  const isMonitored = monitoredProductIds.includes(selectedProduct.id);
  const productReviews = reviews[selectedProduct.id] || [];

  const handleCalculateShipping = (e: React.FormEvent) => {
    e.preventDefault();
    if (!cepInput || cepInput.length < 8) {
      showToast('Por favor, digite um CEP válido com 8 dígitos', 'warning');
      return;
    }
    const res = calculateShippingEstimate(cepInput);
    setShippingResult(res);
    showToast(`Frete calculado: ${formatBRL(res.price)} (${res.carrier})`, 'info');
  };

  const handleAddToCart = () => {
    addToCart(selectedProduct, quantity, selectedVariation);
    setJustAdded(true);
  };

  const handleBuyNow = () => {
    addToCart(selectedProduct, quantity, selectedVariation);
    setIsCheckoutOpen(true);
  };

  const handleOpenChat = () => {
    openChatWithSeller(
      selectedProduct.seller.id,
      selectedProduct.seller.name,
      selectedProduct.seller.avatar,
      selectedProduct
    );
  };

  // Filter reviews
  const filteredReviews = productReviews.filter((rev) => {
    if (selectedReviewFilter === '5') return rev.rating === 5;
    if (selectedReviewFilter === '4') return rev.rating === 4;
    if (selectedReviewFilter === 'photos') return rev.images && rev.images.length > 0;
    return true;
  });

  const currentPrice = selectedVariation?.price ?? selectedProduct.price;

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black/60 backdrop-blur-sm flex items-center justify-center p-2 sm:p-4 animate-in fade-in duration-200">
      <div className="bg-white rounded-2xl max-w-5xl w-full max-h-[92vh] overflow-y-auto shadow-2xl relative border border-gray-100">
        {/* Sticky Close Button */}
        <button
          onClick={() => setSelectedProduct(null)}
          className="absolute top-4 right-4 z-30 w-9 h-9 rounded-full bg-gray-100 hover:bg-gray-200 text-gray-700 flex items-center justify-center transition-colors shadow-sm"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Product Main Container */}
        <div className="p-4 sm:p-6 space-y-6">
          {/* Breadcrumb */}
          <div className="flex items-center gap-1.5 text-xs text-gray-500 truncate">
            <span className="hover:text-emerald-700 cursor-pointer" onClick={() => setSelectedProduct(null)}>
              Início
            </span>
            <ChevronRight className="w-3.5 h-3.5" />
            <span className="hover:text-emerald-700 cursor-pointer">{selectedProduct.category}</span>
            <ChevronRight className="w-3.5 h-3.5" />
            <span className="text-gray-800 font-medium truncate max-w-xs">{selectedProduct.title}</span>
          </div>

          {/* Top Section: Photos + Purchase Card */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
            {/* Gallery Column (5 cols) */}
            <div className="md:col-span-5 space-y-3">
              {/* Main Photo */}
              <div className="aspect-square rounded-2xl overflow-hidden bg-gray-50 border border-gray-100 relative group">
                <img
                  src={
                    (selectedProduct.images && selectedProduct.images[activeImageIndex]) ||
                    (selectedProduct.images && selectedProduct.images[0]) ||
                    'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=800&auto=format&fit=crop&q=80'
                  }
                  alt={selectedProduct.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
                {selectedProduct.discountPercentage > 0 && (
                  <div className="absolute top-3 right-3 bg-blue-600 text-white font-black text-xs px-2.5 py-1 rounded-lg shadow-md">
                    -{selectedProduct.discountPercentage}%
                  </div>
                )}
              </div>

              {/* Thumbnails */}
              <div className="flex items-center gap-2 overflow-x-auto pb-1">
                {selectedProduct.images
                  ?.filter((img) => typeof img === 'string' && img.trim() !== '')
                  .map((img, idx) => (
                    <button
                      key={idx}
                      onClick={() => setActiveImageIndex(idx)}
                      className={`w-16 h-16 rounded-xl overflow-hidden border-2 transition-all shrink-0 ${
                        activeImageIndex === idx ? 'border-emerald-600 ring-2 ring-emerald-200' : 'border-transparent opacity-70 hover:opacity-100'
                      }`}
                    >
                      <img src={img} alt="Miniatura" className="w-full h-full object-cover" />
                    </button>
                  ))}
              </div>

              {/* Share, Price Alert & Wishlist buttons */}
              <div className="flex items-center justify-between pt-2 border-t border-gray-100 text-xs text-gray-600">
                <button
                  onClick={() => toggleFavorite(selectedProduct.id)}
                  className="flex items-center gap-1.5 hover:text-red-500 transition-colors cursor-pointer"
                >
                  <Heart className={`w-4 h-4 ${isFavorited ? 'fill-red-500 text-red-500' : ''}`} />
                  <span>{isFavorited ? 'Salvo' : 'Favoritar'}</span>
                </button>

                <button
                  onClick={() => togglePriceMonitoring(selectedProduct.id)}
                  className={`flex items-center gap-1.5 transition-colors cursor-pointer font-medium ${
                    isMonitored ? 'text-blue-600 font-bold' : 'hover:text-blue-600'
                  }`}
                  title={isMonitored ? 'Monitoramento de preço ativado (clique para remover)' : 'Clique para monitorar este preço e receber avisos'}
                >
                  {isMonitored ? <BellRing className="w-4 h-4 text-blue-600 animate-pulse" /> : <Bell className="w-4 h-4" />}
                  <span>{isMonitored ? 'Monitorando' : 'Monitorar Preço'}</span>
                </button>

                <button
                  onClick={() => {
                    navigator.clipboard.writeText(window.location.href);
                    showToast('Link do produto copiado com sucesso!', 'success');
                  }}
                  className="flex items-center gap-1.5 hover:text-emerald-700 transition-colors cursor-pointer"
                >
                  <Share2 className="w-4 h-4" />
                  <span>Compartilhar</span>
                </button>
              </div>
            </div>

            {/* Product Details Column (7 cols) */}
            <div className="md:col-span-7 space-y-4">
              {/* Badges & Title */}
              <div>
                <div className="flex flex-wrap items-center gap-2 mb-1.5">
                  {selectedProduct.seller.isOfficial && (
                    <span className="bg-emerald-700 text-white text-[10px] font-extrabold px-2 py-0.5 rounded shadow-sm uppercase tracking-wider flex items-center gap-1">
                      <ShieldCheck className="w-3.5 h-3.5" /> BM Mall
                    </span>
                  )}
                  {selectedProduct.seller.isPreferred && (
                    <span className="bg-blue-600 text-white text-[10px] font-bold px-2 py-0.5 rounded uppercase tracking-wider">
                      Vendedor Indicado
                    </span>
                  )}
                  <span className="bg-emerald-50 text-emerald-800 text-[10px] font-semibold px-2 py-0.5 rounded border border-emerald-100">
                    {selectedProduct.category}
                  </span>
                </div>
                <h1 className="text-lg sm:text-xl font-bold text-gray-900 leading-snug">
                  {selectedProduct.title}
                </h1>
              </div>

              {/* Ratings and Stats */}
              <div className="flex flex-wrap items-center gap-4 text-xs text-gray-600 pb-3 border-b border-gray-100">
                <div className="flex items-center gap-1 text-emerald-700 font-bold">
                  <span className="underline">{selectedProduct.rating}</span>
                  <div className="flex text-amber-400">
                    {[1, 2, 3, 4, 5].map((s) => (
                      <Star
                        key={s}
                        className={`w-3.5 h-3.5 ${
                          s <= Math.round(selectedProduct.rating) ? 'fill-amber-400' : 'text-gray-300'
                        }`}
                      />
                    ))}
                  </div>
                </div>
                <span className="text-gray-300">|</span>
                <span className="text-gray-800 font-semibold">{formatCompactNumber(selectedProduct.reviewCount)} Avaliações</span>
                <span className="text-gray-300">|</span>
                <span className="text-gray-800 font-semibold">{formatCompactNumber(selectedProduct.salesCount)} Vendidos</span>
              </div>

              {/* Price Banner */}
              <div className="bg-gradient-to-r from-emerald-50/90 to-blue-50/90 p-4 rounded-2xl border border-emerald-100 space-y-3 shadow-xs">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div className="space-y-1">
                    <div className="flex items-baseline gap-3">
                      <span className="text-2xl sm:text-3xl font-black text-emerald-800">
                        {formatBRL(currentPrice)}
                      </span>
                      {selectedProduct.originalPrice > currentPrice && (
                        <span className="text-sm text-gray-400 line-through">
                          {formatBRL(selectedProduct.originalPrice)}
                        </span>
                      )}
                      <span className="bg-emerald-700 text-white text-xs font-black px-2 py-0.5 rounded uppercase">
                        Economize {formatBRL(selectedProduct.originalPrice - currentPrice)}
                      </span>
                    </div>
                    <div className="text-xs text-gray-600 flex items-center gap-2">
                      <span className="font-semibold text-gray-800">
                        {selectedProduct.installments.count}x de {formatBRL(selectedProduct.installments.value)}{' '}
                        {selectedProduct.installments.interestFree && 'sem juros'}
                      </span>
                    </div>
                  </div>

                  {/* Monitor Price Button & Drop Simulation */}
                  <div className="flex flex-col sm:items-end gap-1.5">
                    <button
                      onClick={() => togglePriceMonitoring(selectedProduct.id)}
                      id="btn-monitor-price"
                      className={`px-3.5 py-2 rounded-xl text-xs font-bold flex items-center gap-2 transition-all cursor-pointer shadow-xs ${
                        isMonitored
                          ? 'bg-blue-600 text-white hover:bg-blue-700 ring-2 ring-blue-300 shadow-blue-500/20'
                          : 'bg-white hover:bg-blue-50 text-blue-700 border border-blue-200 hover:border-blue-300'
                      }`}
                      title={isMonitored ? 'Monitoramento ativo! Clique para desativar.' : 'Receba um Toast quando o preço cair'}
                    >
                      {isMonitored ? (
                        <>
                          <BellRing className="w-4 h-4 text-amber-300 animate-bounce" />
                          <span>Monitorando Preço</span>
                        </>
                      ) : (
                        <>
                          <Bell className="w-4 h-4 text-blue-600" />
                          <span>Monitorar Preço</span>
                        </>
                      )}
                    </button>

                    {isMonitored && (
                      <button
                        onClick={() => simulatePriceDrop(selectedProduct.id)}
                        id="btn-simulate-price-drop"
                        className="text-[11px] font-bold text-emerald-800 hover:text-emerald-950 bg-emerald-100 hover:bg-emerald-200 border border-emerald-300/80 px-2.5 py-1 rounded-lg flex items-center gap-1 transition-all cursor-pointer"
                        title="Simular queda de preço do vendedor para testar a notificação Toast"
                      >
                        <TrendingDown className="w-3.5 h-3.5 text-emerald-700" />
                        <span>Simular Queda de Preço</span>
                      </button>
                    )}
                  </div>
                </div>

                {/* Status indicator when active */}
                {isMonitored && (
                  <div className="pt-2 border-t border-emerald-200/60 flex items-center justify-between text-[11px] text-blue-900 bg-blue-50/70 px-3 py-1.5 rounded-xl">
                    <div className="flex items-center gap-2 font-medium">
                      <span className="w-2 h-2 rounded-full bg-blue-600 animate-pulse"></span>
                      <span>Alerta ativado: você receberá uma notificação via <strong>Toast</strong> assim que o preço deste produto baixar.</span>
                    </div>
                  </div>
                )}
              </div>

              {/* Variations Selector */}
              {selectedProduct.variations && (
                <div className="space-y-2">
                  <label className="text-xs font-bold text-gray-700 uppercase tracking-wider block">
                    {selectedProduct.variations.name}:{' '}
                    <span className="text-emerald-700 font-semibold">{selectedVariation?.name}</span>
                  </label>
                  <div className="flex flex-wrap gap-2">
                    {selectedProduct.variations.options.map((opt) => {
                      const isSelected = selectedVariation?.id === opt.id;
                      return (
                        <button
                          key={opt.id}
                          onClick={() => setSelectedVariation(opt)}
                          className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold border transition-all cursor-pointer flex items-center gap-1.5 ${
                            isSelected
                              ? 'border-emerald-600 bg-emerald-50 text-emerald-800 ring-1 ring-emerald-600'
                              : 'border-gray-200 bg-white text-gray-700 hover:border-gray-300'
                          }`}
                        >
                          {isSelected && <Check className="w-3.5 h-3.5 text-emerald-700" />}
                          <span>{opt.name}</span>
                          <span className="text-[10px] text-gray-400">({opt.stock} un.)</span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* Shipping Simulator */}
              <div className="p-3 bg-gray-50 rounded-xl border border-gray-100 space-y-2 text-xs">
                <div className="flex items-center justify-between">
                  <span className="font-bold text-gray-800 flex items-center gap-1.5">
                    <Truck className="w-4 h-4 text-blue-600" />
                    Frete & Previsão de Entrega
                  </span>
                  {selectedProduct.freeShipping && (
                    <span className="bg-emerald-100 text-emerald-800 font-bold px-2 py-0.5 rounded text-[10px]">
                      Frete Grátis Disponível
                    </span>
                  )}
                </div>

                <form onSubmit={handleCalculateShipping} className="flex gap-2">
                  <input
                    type="text"
                    placeholder="Digite seu CEP (ex: 35460-000)"
                    value={cepInput}
                    onChange={(e) => setCepInput(e.target.value)}
                    className="flex-1 bg-white border border-gray-200 rounded-lg px-3 py-1.5 text-xs text-gray-800 focus:outline-none focus:ring-1 focus:ring-emerald-500"
                  />
                  <button
                    type="submit"
                    className="bg-gray-800 hover:bg-gray-900 text-white font-semibold px-3 py-1.5 rounded-lg text-xs transition-colors"
                  >
                    Calcular
                  </button>
                </form>

                {shippingResult && (
                  <div className="text-[11px] text-gray-600 flex items-center justify-between pt-1">
                    <span>
                      Envio via <strong className="text-gray-900">{shippingResult.carrier}</strong>: Chega em{' '}
                      <strong className="text-gray-900">{shippingResult.days} dias úteis</strong>
                    </span>
                    <span className="font-bold text-emerald-600">
                      {selectedProduct.freeShipping ? 'Grátis' : formatBRL(shippingResult.price)}
                    </span>
                  </div>
                )}
              </div>

              {/* Quantity Stepper & Stock */}
              <div className="flex items-center gap-4 pt-1">
                <span className="text-xs font-bold text-gray-700">Quantidade:</span>
                <div className="flex items-center border border-gray-200 rounded-lg overflow-hidden bg-white">
                  <button
                    onClick={() => setQuantity((prev) => Math.max(1, prev - 1))}
                    className="px-3 py-1 text-gray-600 hover:bg-gray-100 font-bold transition-colors"
                  >
                    -
                  </button>
                  <span className="px-4 py-1 text-xs font-bold text-gray-900 border-x border-gray-200">
                    {quantity}
                  </span>
                  <button
                    onClick={() => setQuantity((prev) => Math.min(selectedProduct.stock, prev + 1))}
                    className="px-3 py-1 text-gray-600 hover:bg-gray-100 font-bold transition-colors"
                  >
                    +
                  </button>
                </div>
                <span className="text-xs text-gray-400">{selectedProduct.stock} peças disponíveis</span>
              </div>

              {/* Primary Action Buttons */}
              <div className="flex flex-wrap items-center gap-2.5 pt-3">
                <button
                  onClick={handleOpenChat}
                  className="px-4 py-3 bg-blue-50 hover:bg-blue-100 text-blue-700 border border-blue-200 font-bold text-xs rounded-xl flex items-center gap-1.5 transition-colors cursor-pointer"
                  title="Abrir Chat com o Vendedor"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>Chat Vendedor</span>
                </button>

                <button
                  onClick={handleAddToCart}
                  className={`flex-1 min-w-[140px] py-3 font-bold text-xs rounded-xl flex items-center justify-center gap-1.5 transition-all cursor-pointer shadow-sm active:scale-95 ${
                    justAdded
                      ? 'bg-emerald-700 text-white border border-emerald-700 ring-4 ring-emerald-200'
                      : 'bg-emerald-50 hover:bg-emerald-100 text-emerald-800 border border-emerald-300'
                  }`}
                >
                  {justAdded ? (
                    <>
                      <CheckCircle2 className="w-4 h-4" />
                      <span>Adicionado!</span>
                    </>
                  ) : (
                    <>
                      <ShoppingCart className="w-4 h-4" />
                      <span>Adicionar ao Carrinho</span>
                    </>
                  )}
                </button>

                <button
                  onClick={handleBuyNow}
                  className="flex-1 min-w-[140px] py-3 bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold text-xs rounded-xl flex items-center justify-center gap-1.5 transition-all shadow-lg shadow-emerald-600/25 cursor-pointer transform hover:-translate-y-0.5 active:translate-y-0"
                >
                  <Zap className="w-4 h-4 fill-current" />
                  <span>Comprar Agora</span>
                </button>
              </div>

              {justAdded && (
                <div className="bg-emerald-50 border border-emerald-200 rounded-xl px-3.5 py-2.5 flex items-center justify-between gap-2 text-xs animate-in fade-in slide-in-from-top-1 duration-200">
                  <div className="flex items-center gap-2 text-emerald-900 font-semibold">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                    <span>{quantity}x item adicionado ao seu carrinho!</span>
                  </div>
                  <button
                    onClick={() => {
                      setSelectedProduct(null);
                      setIsCartOpen(true);
                    }}
                    className="text-emerald-700 hover:text-emerald-900 font-extrabold flex items-center gap-1 shrink-0 cursor-pointer underline-offset-2 hover:underline"
                  >
                    <span>Ver Carrinho</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              )}

              {/* BM Shop Guarantee Escrow Banner */}
              <div className="flex items-center gap-3 p-3 bg-emerald-50/80 rounded-xl border border-emerald-200/80 text-xs">
                <ShieldCheck className="w-5 h-5 text-emerald-600 shrink-0" />
                <div>
                  <span className="font-bold text-emerald-950 block">Garantia BM Shop</span>
                  <span className="text-[11px] text-emerald-800 leading-tight">
                    Receba o produto que pediu ou receba seu dinheiro de volta 100% protegido em Brumadinho.
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Seller Profile Card */}
          <div className="bg-gray-50 rounded-2xl p-4 sm:p-5 border border-gray-100 flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-3.5">
              {selectedProduct.seller.avatar && selectedProduct.seller.avatar.trim() !== '' ? (
                <img
                  src={selectedProduct.seller.avatar}
                  alt={selectedProduct.seller.name}
                  className="w-14 h-14 rounded-2xl border-2 border-white shadow object-cover"
                />
              ) : (
                <div className="w-14 h-14 rounded-2xl border-2 border-white shadow bg-emerald-100 flex items-center justify-center text-emerald-700 font-bold">
                  <Store className="w-6 h-6" />
                </div>
              )}
              <div>
                <div className="flex items-center gap-1.5">
                  <h4 className="font-bold text-gray-900 text-sm">{selectedProduct.seller.name}</h4>
                  {selectedProduct.seller.isOfficial && (
                    <span className="bg-emerald-700 text-white text-[9px] font-black px-1.5 py-0.2 rounded uppercase">
                      Oficial
                    </span>
                  )}
                </div>
                <div className="text-xs text-gray-500 flex items-center gap-2 mt-0.5">
                  <span>{selectedProduct.seller.location}</span>
                  <span>•</span>
                  <span>{selectedProduct.seller.joinedDate}</span>
                </div>
              </div>
            </div>

            {/* Seller stats & buttons */}
            <div className="flex flex-wrap items-center gap-4 text-xs">
              <div>
                <div className="text-gray-400 text-[10px]">Avaliações</div>
                <div className="font-bold text-emerald-700">{selectedProduct.seller.rating}★ ({formatCompactNumber(selectedProduct.seller.reviewCount)})</div>
              </div>
              <div>
                <div className="text-gray-400 text-[10px]">Taxa de Resposta</div>
                <div className="font-bold text-gray-900">{selectedProduct.seller.responseRate}%</div>
              </div>
              <div>
                <div className="text-gray-400 text-[10px]">Tempo de Resposta</div>
                <div className="font-bold text-gray-900">{selectedProduct.seller.responseTime}</div>
              </div>

              <button
                onClick={handleOpenChat}
                className="bg-white border border-blue-600 text-blue-600 hover:bg-blue-50 font-bold px-3.5 py-2 rounded-xl flex items-center gap-1.5 transition-colors cursor-pointer"
              >
                <MessageCircle className="w-3.5 h-3.5" />
                Conversar Agora
              </button>
            </div>
          </div>

          {/* Description & Specifications */}
          <div className="space-y-4 pt-2">
            <h3 className="font-bold text-gray-900 text-base uppercase tracking-wider pb-2 border-b border-gray-100">
              Descrição do Produto
            </h3>

            {/* Specifications Table */}
            <div className="bg-gray-50 rounded-xl p-4 border border-gray-100 space-y-2">
              <h4 className="text-xs font-bold text-gray-700 uppercase tracking-wider">Especificações</h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
                {Object.entries(selectedProduct.specifications).map(([key, val]) => (
                  <div key={key} className="flex gap-2">
                    <span className="text-gray-400 min-w-[120px]">{key}:</span>
                    <span className="font-semibold text-gray-800">{val}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Text description */}
            <div className="text-xs sm:text-sm text-gray-700 whitespace-pre-line leading-relaxed">
              {selectedProduct.description}
            </div>
          </div>

          {/* REVIEWS SECTION (SISTEMA DE AVALIAÇÕES) */}
          <div className="space-y-6 pt-4 border-t border-gray-200">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <h3 className="font-bold text-gray-900 text-base uppercase tracking-wider">
                Avaliações do Produto ({productReviews.length})
              </h3>

              <button
                onClick={() =>
                  setReviewModalOrder({
                    orderId: 'sample_order',
                    product: selectedProduct,
                    variation: selectedVariation,
                  })
                }
                className="bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold px-3.5 py-2 rounded-xl shadow-md flex items-center gap-1.5 cursor-pointer transition-all"
              >
                <Star className="w-3.5 h-3.5 fill-current" />
                + Escrever Avaliação (+10 Moedas)
              </button>
            </div>

            {/* Reviews Summary Dashboard */}
            <div className="bg-emerald-50/70 p-5 rounded-2xl border border-emerald-100 flex flex-wrap items-center gap-6">
              {/* Big Star Score */}
              <div className="text-center sm:text-left">
                <div className="text-3xl sm:text-4xl font-black text-emerald-800">
                  {selectedProduct.rating}{' '}
                  <span className="text-sm font-semibold text-gray-600">de 5</span>
                </div>
                <div className="flex text-amber-400 mt-1">
                  {[1, 2, 3, 4, 5].map((s) => (
                    <Star
                      key={s}
                      className={`w-4 h-4 ${
                        s <= Math.round(selectedProduct.rating) ? 'fill-amber-400' : 'text-gray-300'
                      }`}
                    />
                  ))}
                </div>
              </div>

              {/* Review Filters Tabs */}
              <div className="flex flex-wrap gap-2 flex-1">
                <button
                  onClick={() => setSelectedReviewFilter('all')}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold border transition-all cursor-pointer ${
                    selectedReviewFilter === 'all'
                      ? 'bg-emerald-600 text-white border-emerald-600 shadow-sm'
                      : 'bg-white text-gray-700 border-gray-200 hover:bg-gray-50'
                  }`}
                >
                  Todas ({productReviews.length})
                </button>
                <button
                  onClick={() => setSelectedReviewFilter('5')}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold border transition-all cursor-pointer ${
                    selectedReviewFilter === '5'
                      ? 'bg-emerald-600 text-white border-emerald-600 shadow-sm'
                      : 'bg-white text-gray-700 border-gray-200 hover:bg-gray-50'
                  }`}
                >
                  5 Estrelas ({productReviews.filter((r) => r.rating === 5).length})
                </button>
                <button
                  onClick={() => setSelectedReviewFilter('4')}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold border transition-all cursor-pointer ${
                    selectedReviewFilter === '4'
                      ? 'bg-emerald-600 text-white border-emerald-600 shadow-sm'
                      : 'bg-white text-gray-700 border-gray-200 hover:bg-gray-50'
                  }`}
                >
                  4 Estrelas ({productReviews.filter((r) => r.rating === 4).length})
                </button>
                <button
                  onClick={() => setSelectedReviewFilter('photos')}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold border transition-all cursor-pointer flex items-center gap-1 ${
                    selectedReviewFilter === 'photos'
                      ? 'bg-emerald-600 text-white border-emerald-600 shadow-sm'
                      : 'bg-white text-gray-700 border-gray-200 hover:bg-gray-50'
                  }`}
                >
                  <ImageIcon className="w-3 h-3" />
                  Com Fotos ({productReviews.filter((r) => r.images && r.images.length > 0).length})
                </button>
              </div>
            </div>

            {/* Reviews List */}
            <div className="space-y-4">
              {filteredReviews.length === 0 ? (
                <div className="text-center py-8 text-gray-500 text-xs">
                  Nenhuma avaliação encontrada com os filtros selecionados.
                </div>
              ) : (
                filteredReviews.map((rev) => (
                  <div
                    key={rev.id}
                    className="p-4 rounded-xl bg-white border border-gray-100 shadow-sm space-y-3"
                  >
                    {/* User Header */}
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        {rev.userAvatar && rev.userAvatar.trim() !== '' ? (
                          <img
                            src={rev.userAvatar}
                            alt={rev.userName}
                            className="w-9 h-9 rounded-full object-cover border"
                          />
                        ) : (
                          <div className="w-9 h-9 rounded-full bg-emerald-100 flex items-center justify-center text-xs font-bold text-emerald-800 border">
                            {rev.userName ? rev.userName[0] : 'U'}
                          </div>
                        )}
                        <div>
                          <div className="text-xs font-bold text-gray-900 flex items-center gap-1.5">
                            <span>{rev.userName}</span>
                            {rev.verifiedPurchase && (
                              <span className="text-[10px] text-emerald-600 bg-emerald-50 px-1.5 py-0.2 rounded font-semibold">
                                Compra Verificada
                              </span>
                            )}
                          </div>
                          <div className="flex items-center gap-2 text-[11px] text-gray-400">
                            <div className="flex text-amber-400">
                              {[1, 2, 3, 4, 5].map((s) => (
                                <Star
                                  key={s}
                                  className={`w-3 h-3 ${s <= rev.rating ? 'fill-amber-400' : 'text-gray-200'}`}
                                />
                              ))}
                            </div>
                            <span>•</span>
                            <span>{rev.date}</span>
                            {rev.variationBought && (
                              <>
                                <span>•</span>
                                <span className="text-gray-500">Variação: {rev.variationBought}</span>
                              </>
                            )}
                          </div>
                        </div>
                      </div>

                      {/* Helpful Button */}
                      <button
                        onClick={() => toggleHelpfulReview(selectedProduct.id, rev.id)}
                        className={`flex items-center gap-1 text-xs px-2.5 py-1 rounded-lg border transition-colors cursor-pointer ${
                          rev.userLiked
                            ? 'border-emerald-300 bg-emerald-50 text-emerald-700 font-bold'
                            : 'border-gray-200 text-gray-600 hover:bg-gray-50'
                        }`}
                      >
                        <ThumbsUp className="w-3.5 h-3.5" />
                        <span>Útil ({rev.helpfulCount})</span>
                      </button>
                    </div>

                    {/* Aspect Ratings breakdown if present */}
                    {rev.aspectRatings && (
                      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-[11px] bg-gray-50 p-2 rounded-lg border border-gray-100">
                        <div>
                          <span className="text-gray-500">Qualidade: </span>
                          <span className="font-bold text-gray-800">{rev.aspectRatings.quality}★</span>
                        </div>
                        <div>
                          <span className="text-gray-500">Envio: </span>
                          <span className="font-bold text-gray-800">{rev.aspectRatings.shippingSpeed}★</span>
                        </div>
                        <div>
                          <span className="text-gray-500">Embalagem: </span>
                          <span className="font-bold text-gray-800">{rev.aspectRatings.packaging}★</span>
                        </div>
                        <div>
                          <span className="text-gray-500">Atendimento: </span>
                          <span className="font-bold text-gray-800">{rev.aspectRatings.sellerService}★</span>
                        </div>
                      </div>
                    )}

                    {/* Review text */}
                    <p className="text-xs sm:text-sm text-gray-800 leading-relaxed">{rev.comment}</p>

                    {/* Review Images */}
                    {rev.images && rev.images.filter((img) => typeof img === 'string' && img.trim() !== '').length > 0 && (
                      <div className="flex items-center gap-2 overflow-x-auto pt-1">
                        {rev.images
                          .filter((img) => typeof img === 'string' && img.trim() !== '')
                          .map((img, i) => (
                            <img
                              key={i}
                              src={img}
                              alt="Foto do comprador"
                              className="w-16 h-16 rounded-lg object-cover border border-gray-200 cursor-pointer hover:opacity-90"
                            />
                          ))}
                      </div>
                    )}

                    {/* Seller Reply */}
                    {rev.sellerReply && (
                      <div className="bg-emerald-50/80 p-3 rounded-xl border border-emerald-100 text-xs space-y-1 mt-2">
                        <div className="font-bold text-emerald-800 flex items-center gap-1.5">
                          <Store className="w-3.5 h-3.5" />
                          <span>Resposta do Vendedor ({rev.sellerReply.date}):</span>
                        </div>
                        <p className="text-gray-700 leading-relaxed">{rev.sellerReply.comment}</p>
                      </div>
                    )}
                  </div>
                ))
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
