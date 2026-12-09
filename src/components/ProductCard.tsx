import React, { useState, useRef, useEffect } from 'react';
import { Product } from '../types';
import { useMarketplace } from '../context/MarketplaceContext';
import { Star, Truck, Heart, MessageCircle, ShoppingCart, ShieldCheck, Check } from 'lucide-react';
import { formatBRL, formatCompactNumber } from '../utils/formatters';

interface ProductCardProps {
  product: Product;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const { setSelectedProduct, addToCart, openChatWithSeller, favorites, toggleFavorite } = useMarketplace();
  const [justAdded, setJustAdded] = useState(false);
  const addedTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (addedTimerRef.current) clearTimeout(addedTimerRef.current);
    };
  }, []);

  const isFavorited = favorites.includes(product.id);

  const handleCardClick = () => {
    setSelectedProduct(product);
  };

  const handleAddToCart = (e: React.MouseEvent) => {
    e.stopPropagation();
    const defaultVariation = product.variations ? product.variations.options[0] : undefined;
    addToCart(product, 1, defaultVariation);
    setJustAdded(true);
    if (addedTimerRef.current) clearTimeout(addedTimerRef.current);
    addedTimerRef.current = setTimeout(() => {
      setJustAdded(false);
    }, 1500);
  };

  const handleOpenChat = (e: React.MouseEvent) => {
    e.stopPropagation();
    openChatWithSeller(product.seller.id, product.seller.name, product.seller.avatar, product);
  };

  const handleFavoriteClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    toggleFavorite(product.id);
  };

  return (
    <div
      onClick={handleCardClick}
      className={`group cursor-pointer rounded-2xl bg-white border transition-all duration-300 flex flex-col justify-between overflow-hidden relative ${
        justAdded
          ? 'border-emerald-500 ring-2 ring-emerald-400/60 shadow-lg shadow-emerald-600/10'
          : 'border-gray-100 hover:border-emerald-300 hover:shadow-xl'
      }`}
    >
      {/* Top badges & Favorite */}
      <div className="relative aspect-square overflow-hidden bg-gray-50">
        {/* Discount Badge */}
        {product.discountPercentage > 0 && (
          <div className="absolute top-2 right-2 z-10 bg-blue-600 text-white font-extrabold text-[11px] px-2 py-0.5 rounded shadow-md">
            -{product.discountPercentage}%
          </div>
        )}

        {/* Added to Cart Floating Feedback Overlay */}
        {justAdded && (
          <div className="absolute inset-x-0 top-1/2 -translate-y-1/2 z-20 flex justify-center pointer-events-none animate-in fade-in zoom-in-95 duration-200">
            <div className="bg-emerald-700/95 text-white text-[11px] font-extrabold px-3 py-1.5 rounded-full shadow-lg flex items-center gap-1.5 backdrop-blur-sm border border-emerald-400/50">
              <Check className="w-3.5 h-3.5 stroke-[3]" />
              <span>No Carrinho!</span>
            </div>
          </div>
        )}

        {/* Mall / Indicado Badge */}
        <div className="absolute top-2 left-2 z-10 flex flex-col gap-1">
          {product.seller.isOfficial && (
            <span className="bg-emerald-700 text-white text-[10px] font-extrabold px-1.5 py-0.5 rounded shadow-sm flex items-center gap-1 uppercase tracking-wider">
              <ShieldCheck className="w-3 h-3" /> BM Mall
            </span>
          )}
          {product.seller.isPreferred && (
            <span className="bg-blue-600 text-white text-[10px] font-bold px-1.5 py-0.5 rounded shadow-sm uppercase tracking-wider">
              Indicado
            </span>
          )}
        </div>

        {/* Product Image */}
        <img
          src={product.images?.[0] || 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=800&auto=format&fit=crop&q=80'}
          alt={product.title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
          loading="lazy"
        />

        {/* Mobile Quick Add Cart Button */}
        <button
          onClick={handleAddToCart}
          className={`sm:hidden absolute bottom-2 left-2 z-10 w-8 h-8 rounded-full shadow flex items-center justify-center backdrop-blur-sm transition-all active:scale-90 ${
            justAdded
              ? 'bg-emerald-600 text-white scale-110 ring-2 ring-white'
              : 'bg-white/90 hover:bg-emerald-600 text-emerald-700 hover:text-white'
          }`}
          title="Adicionar ao Carrinho"
          aria-label="Adicionar ao Carrinho"
        >
          {justAdded ? <Check className="w-4 h-4 stroke-[3]" /> : <ShoppingCart className="w-4 h-4" />}
        </button>

        {/* Favorite Heart Button */}
        <button
          onClick={handleFavoriteClick}
          className="absolute bottom-2 right-2 z-10 w-8 h-8 rounded-full bg-white/80 hover:bg-white text-gray-700 hover:text-red-500 shadow flex items-center justify-center backdrop-blur-sm transition-all"
          title="Salvar nos Favoritos"
        >
          <Heart className={`w-4 h-4 ${isFavorited ? 'fill-red-500 text-red-500' : ''}`} />
        </button>

        {/* Hover Quick Actions Bar */}
        <div
          className={`absolute inset-x-2 bottom-2 z-10 transition-opacity hidden sm:flex items-center gap-1.5 ${
            justAdded ? 'opacity-100' : 'opacity-0 group-hover:opacity-100'
          }`}
        >
          <button
            onClick={handleOpenChat}
            className="flex-1 bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold py-1.5 px-2 rounded-lg backdrop-blur-sm shadow flex items-center justify-center gap-1 transition-colors cursor-pointer"
            title="Chat com Vendedor"
          >
            <MessageCircle className="w-3.5 h-3.5" />
            <span>Chat</span>
          </button>
          <button
            onClick={handleAddToCart}
            className={`flex-1 text-white text-xs font-semibold py-1.5 px-2 rounded-lg shadow flex items-center justify-center gap-1 transition-all cursor-pointer ${
              justAdded
                ? 'bg-emerald-700 ring-2 ring-white scale-[1.03]'
                : 'bg-emerald-600 hover:bg-emerald-700'
            }`}
            title="Adicionar ao Carrinho"
          >
            {justAdded ? (
              <>
                <Check className="w-3.5 h-3.5 stroke-[3]" />
                <span>Adicionado!</span>
              </>
            ) : (
              <>
                <ShoppingCart className="w-3.5 h-3.5" />
                <span>Adicionar</span>
              </>
            )}
          </button>
        </div>
      </div>

      {/* Details Box */}
      <div className="p-3 sm:p-3.5 flex flex-col flex-1 justify-between gap-2">
        <div className="space-y-1">
          {/* Title */}
          <h3 className="text-xs sm:text-sm font-semibold text-gray-800 line-clamp-2 leading-snug group-hover:text-emerald-700 transition-colors">
            {product.title}
          </h3>

          {/* Tags */}
          <div className="flex flex-wrap items-center gap-1 pt-0.5">
            {product.freeShipping && (
              <span className="inline-flex items-center gap-0.5 bg-emerald-50 text-emerald-700 text-[10px] font-bold px-1.5 py-0.2 rounded border border-emerald-200">
                <Truck className="w-2.5 h-2.5" /> Frete Grátis
              </span>
            )}
            {product.tags.slice(0, 1).map((tag) => (
              <span
                key={tag}
                className="bg-blue-50 text-blue-700 text-[10px] font-semibold px-1.5 py-0.2 rounded border border-blue-100"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>

        <div className="space-y-1 pt-1 border-t border-gray-50">
          {/* Price */}
          <div className="flex items-baseline gap-1.5">
            <span className="text-base sm:text-lg font-extrabold text-emerald-700">
              {formatBRL(product.price)}
            </span>
            {product.originalPrice > product.price && (
              <span className="text-[11px] text-gray-400 line-through">
                {formatBRL(product.originalPrice)}
              </span>
            )}
          </div>

          {/* Installment info */}
          {product.installments && (
            <div className="text-[10px] text-gray-500 font-medium">
              em até {product.installments.count}x de {formatBRL(product.installments.value)}{' '}
              {product.installments.interestFree && 'sem juros'}
            </div>
          )}

          {/* Rating & Sales & Location */}
          <div className="flex items-center justify-between text-[11px] text-gray-500 pt-1">
            <div className="flex items-center gap-1">
              <div className="flex items-center text-amber-500 font-bold">
                <Star className="w-3 h-3 fill-current" />
                <span className="ml-0.5 text-gray-700">{product.rating}</span>
              </div>
              <span>•</span>
              <span>{formatCompactNumber(product.salesCount)} vend.</span>
            </div>

            <span className="text-[10px] text-gray-400 truncate max-w-[80px]">
              {product.seller.location.split('-')[0]}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};
