import React, { useState } from 'react';
import { useMarketplace } from '../context/MarketplaceContext';
import {
  X,
  Trash2,
  Ticket,
  Coins,
  ShieldCheck,
  ShoppingBag,
  ArrowRight,
  Truck,
  CheckSquare,
  Square,
} from 'lucide-react';
import { formatBRL } from '../utils/formatters';
import { CartItem, Seller } from '../types';

export const CartDrawer: React.FC = () => {
  const {
    isCartOpen,
    setIsCartOpen,
    cart,
    removeFromCart,
    updateCartQuantity,
    toggleCartItemSelection,
    toggleSelectAllCart,
    cartTotal,
    cartSelectedCount,
    coupons,
    appliedCoupon,
    setAppliedCoupon,
    useCoins,
    setUseCoins,
    userProfile,
    setIsCheckoutOpen,
    setSelectedProduct,
    showToast,
  } = useMarketplace();

  const [showCouponSelector, setShowCouponSelector] = useState(false);

  if (!isCartOpen) return null;

  const allSelected = cart.length > 0 && cart.every((i) => i.selected);

  // Group cart items by seller
  const itemsBySeller: Record<string, { seller: Seller; items: CartItem[] }> = cart.reduce(
    (acc, item) => {
      const sId = item.product.seller.id;
      if (!acc[sId]) {
        acc[sId] = {
          seller: item.product.seller,
          items: [],
        };
      }
      acc[sId].items.push(item);
      return acc;
    },
    {} as Record<string, { seller: Seller; items: CartItem[] }>
  );

  // Discounts
  let couponDiscountValue = 0;
  if (appliedCoupon) {
    if (appliedCoupon.type === 'discount_fixed') {
      couponDiscountValue = appliedCoupon.value;
    } else if (appliedCoupon.type === 'discount_percentage') {
      const pct = (cartTotal * appliedCoupon.value) / 100;
      couponDiscountValue = appliedCoupon.maxDiscount ? Math.min(pct, appliedCoupon.maxDiscount) : pct;
    }
  }

  const coinsValue = useCoins ? Math.min(userProfile.coins / 100, cartTotal * 0.25) : 0;
  const finalTotal = Math.max(0, cartTotal - couponDiscountValue - coinsValue);

  const handleProceedToCheckout = () => {
    if (cartSelectedCount === 0) {
      showToast('Selecione pelo menos um item para continuar a compra', 'warning');
      return;
    }
    setIsCartOpen(false);
    setIsCheckoutOpen(true);
  };

  return (
    <div className="fixed inset-0 z-50 overflow-hidden bg-black/60 backdrop-blur-xs flex justify-end animate-in fade-in duration-200">
      <div className="bg-white w-full max-w-lg h-full shadow-2xl flex flex-col justify-between overflow-hidden relative">
        {/* Cart Header */}
        <div className="p-4 bg-gradient-to-r from-emerald-800 to-teal-800 text-white flex items-center justify-between shadow-md">
          <div className="flex items-center gap-2">
            <ShoppingBag className="w-6 h-6" />
            <div>
              <h2 className="font-extrabold text-base">Carrinho de Compras</h2>
              <span className="text-xs text-emerald-100">{cart.length} itens salvos</span>
            </div>
          </div>

          <button
            onClick={() => setIsCartOpen(false)}
            className="p-1.5 rounded-full hover:bg-white/20 text-white transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Cart Items List */}
        <div className="flex-1 overflow-y-auto p-4 space-y-4">
          {cart.length === 0 ? (
            <div className="text-center py-16 space-y-3">
              <div className="w-16 h-16 rounded-full bg-emerald-50 text-emerald-600 flex items-center justify-center mx-auto">
                <ShoppingBag className="w-8 h-8" />
              </div>
              <h3 className="font-bold text-gray-800 text-sm">Seu carrinho está vazio</h3>
              <p className="text-xs text-gray-500 max-w-xs mx-auto">
                Explore as melhores ofertas e cupons do BM Shop em Brumadinho e adicione seus itens favoritos!
              </p>
              <button
                onClick={() => setIsCartOpen(false)}
                className="mt-2 bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold px-6 py-2.5 rounded-xl shadow transition-colors cursor-pointer"
              >
                Continuar Comprando
              </button>
            </div>
          ) : (
            <>
              {/* Select All Row */}
              <div className="flex items-center justify-between pb-3 border-b border-gray-100 text-xs">
                <button
                  onClick={() => toggleSelectAllCart(!allSelected)}
                  className="flex items-center gap-2 text-gray-700 font-bold hover:text-emerald-700 cursor-pointer"
                >
                  {allSelected ? (
                    <CheckSquare className="w-4 h-4 text-emerald-600" />
                  ) : (
                    <Square className="w-4 h-4 text-gray-400" />
                  )}
                  <span>Selecionar Tudo ({cart.length})</span>
                </button>

                <span className="text-gray-400 text-[11px]">
                  {cartSelectedCount} item(ns) selecionados
                </span>
              </div>

              {/* Items grouped by seller */}
              {Object.entries(itemsBySeller).map(([sellerId, group]) => (
                <div key={sellerId} className="bg-gray-50 rounded-2xl p-3 border border-gray-200/80 space-y-3">
                  {/* Seller Header */}
                  <div className="flex items-center gap-2 pb-2 border-b border-gray-200 text-xs font-bold text-gray-800">
                    {group.seller.avatar && group.seller.avatar.trim() !== '' ? (
                      <img
                        src={group.seller.avatar}
                        alt=""
                        className="w-5 h-5 rounded-full object-cover border"
                      />
                    ) : null}
                    <span className="truncate">{group.seller.name}</span>
                    {group.seller.isOfficial && (
                      <span className="bg-emerald-700 text-white text-[8px] font-black px-1.5 py-0.2 rounded">
                        BM MALL
                      </span>
                    )}
                  </div>

                  {/* Seller items */}
                  <div className="space-y-3">
                    {group.items.map((item) => {
                      const itemPrice = item.selectedVariation?.price ?? item.product.price;
                      const itemImg = item.product.images?.[0] || 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=800&auto=format&fit=crop&q=80';

                      return (
                        <div
                          key={item.id}
                          className="bg-white p-3 rounded-xl border border-gray-100 flex items-start gap-3 shadow-xs"
                        >
                          {/* Checkbox */}
                          <button
                            onClick={() => toggleCartItemSelection(item.id)}
                            className="mt-2 text-gray-400 hover:text-emerald-700 transition-colors cursor-pointer"
                          >
                            {item.selected ? (
                              <CheckSquare className="w-4 h-4 text-emerald-600" />
                            ) : (
                              <Square className="w-4 h-4 text-gray-300" />
                            )}
                          </button>

                          {/* Product Image */}
                          <img
                            src={itemImg}
                            alt={item.product.title}
                            onClick={() => {
                              setSelectedProduct(item.product);
                              setIsCartOpen(false);
                            }}
                            className="w-16 h-16 rounded-lg object-cover border cursor-pointer hover:opacity-90 shrink-0"
                          />

                          {/* Info */}
                          <div className="flex-1 min-w-0 space-y-1">
                            <h4
                              onClick={() => {
                                setSelectedProduct(item.product);
                                setIsCartOpen(false);
                              }}
                              className="text-xs font-semibold text-gray-900 line-clamp-1 hover:text-emerald-700 cursor-pointer"
                            >
                              {item.product.title}
                            </h4>

                            {item.selectedVariation && (
                              <span className="inline-block text-[10px] bg-gray-100 text-gray-600 px-2 py-0.5 rounded">
                                Variação: {item.selectedVariation.name}
                              </span>
                            )}

                            <div className="flex items-center justify-between pt-1">
                              <span className="font-bold text-emerald-700 text-sm">
                                {formatBRL(itemPrice)}
                              </span>

                              {/* Quantity Stepper */}
                              <div className="flex items-center border border-gray-200 rounded-lg bg-gray-50 overflow-hidden">
                                <button
                                  onClick={() => updateCartQuantity(item.id, item.quantity - 1)}
                                  className="px-2 py-0.5 text-xs font-bold text-gray-600 hover:bg-gray-200 transition-colors"
                                >
                                  -
                                </button>
                                <span className="px-2.5 py-0.5 text-xs font-bold text-gray-900 border-x border-gray-200">
                                  {item.quantity}
                                </span>
                                <button
                                  onClick={() => updateCartQuantity(item.id, item.quantity + 1)}
                                  className="px-2 py-0.5 text-xs font-bold text-gray-600 hover:bg-gray-200 transition-colors"
                                >
                                  +
                                </button>
                              </div>

                              <button
                                onClick={() => removeFromCart(item.id)}
                                className="text-gray-400 hover:text-red-500 p-1 transition-colors"
                                title="Remover item"
                              >
                                <Trash2 className="w-3.5 h-3.5" />
                              </button>
                            </div>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              ))}
            </>
          )}
        </div>

        {/* Cart Bottom Summary & Coupon Engine */}
        {cart.length > 0 && (
          <div className="p-4 bg-gray-50 border-t border-gray-200 space-y-3">
            {/* Voucher Row */}
            <div className="flex items-center justify-between bg-white p-2.5 rounded-xl border border-gray-200 text-xs">
              <div className="flex items-center gap-2 font-bold text-gray-800">
                <Ticket className="w-4 h-4 text-blue-600" />
                <span>Cupom BM Shop</span>
              </div>

              {appliedCoupon ? (
                <div className="flex items-center gap-2">
                  <span className="bg-blue-50 text-blue-700 font-bold px-2 py-0.5 rounded text-[11px] border border-blue-200">
                    {appliedCoupon.title}
                  </span>
                  <button
                    onClick={() => setAppliedCoupon(null)}
                    className="text-gray-400 hover:text-red-500 text-xs"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                </div>
              ) : (
                <button
                  onClick={() => setShowCouponSelector(true)}
                  className="text-blue-600 font-bold hover:underline text-xs cursor-pointer"
                >
                  Selecionar ou Inserir Código &gt;
                </button>
              )}
            </div>

            {/* BM Coins Toggle */}
            <div className="flex items-center justify-between bg-white p-2.5 rounded-xl border border-gray-200 text-xs">
              <div className="flex items-center gap-2 font-bold text-gray-800">
                <Coins className="w-4 h-4 text-emerald-600" />
                <span>Moedas BM Shop</span>
                <span className="text-[11px] text-gray-400">
                  (Saldo: {userProfile.coins} = {formatBRL(userProfile.coins / 100)})
                </span>
              </div>

              <label className="relative inline-flex items-center cursor-pointer">
                <input
                  type="checkbox"
                  checked={useCoins}
                  onChange={(e) => setUseCoins(e.target.checked)}
                  disabled={userProfile.coins === 0}
                  className="sr-only peer"
                />
                <div className="w-9 h-5 bg-gray-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-emerald-600"></div>
              </label>
            </div>

            {/* Subtotal Calculation */}
            <div className="space-y-1 text-xs pt-1">
              <div className="flex justify-between text-gray-600">
                <span>Subtotal dos produtos:</span>
                <span>{formatBRL(cartTotal)}</span>
              </div>
              {couponDiscountValue > 0 && (
                <div className="flex justify-between text-blue-600 font-medium">
                  <span>Desconto de cupom:</span>
                  <span>-{formatBRL(couponDiscountValue)}</span>
                </div>
              )}
              {coinsValue > 0 && (
                <div className="flex justify-between text-emerald-600 font-medium">
                  <span>Moedas BM utilizadas:</span>
                  <span>-{formatBRL(coinsValue)}</span>
                </div>
              )}
              <div className="flex justify-between text-gray-900 font-bold text-base pt-2 border-t border-gray-200">
                <span>Total:</span>
                <span className="text-emerald-700 text-lg font-black">{formatBRL(finalTotal)}</span>
              </div>
            </div>

            {/* Checkout Action Button */}
            <button
              onClick={handleProceedToCheckout}
              disabled={cartSelectedCount === 0}
              className="w-full bg-emerald-600 hover:bg-emerald-700 disabled:opacity-50 text-white font-extrabold text-sm py-3.5 rounded-xl shadow-lg shadow-emerald-600/25 flex items-center justify-center gap-2 cursor-pointer transition-all transform hover:-translate-y-0.5 active:translate-y-0"
            >
              <ShieldCheck className="w-4 h-4" />
              <span>Continuar para Pagamento Seguro</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        )}

        {/* Coupon Selector Modal */}
        {showCouponSelector && (
          <div className="absolute inset-0 bg-black/50 backdrop-blur-xs z-50 flex items-center justify-center p-4">
            <div className="bg-white rounded-2xl max-w-sm w-full p-5 shadow-2xl space-y-4 animate-in zoom-in-95 duration-150">
              <div className="flex items-center justify-between">
                <h4 className="font-bold text-sm text-gray-900 flex items-center gap-2">
                  <Ticket className="w-4 h-4 text-blue-600" /> Escolha seu Cupom
                </h4>
                <button
                  onClick={() => setShowCouponSelector(false)}
                  className="text-gray-400 hover:text-gray-600 cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="space-y-2.5 max-h-60 overflow-y-auto">
                {coupons.map((c) => {
                  const isClaimed = c.claimed || (userProfile?.claimedCoupons && userProfile.claimedCoupons.includes(c.id));
                  const isEligible = cartTotal >= c.minSpend;

                  return (
                    <div
                      key={c.id}
                      className={`p-3 rounded-xl border transition-all ${
                        appliedCoupon?.id === c.id
                          ? 'border-blue-500 bg-blue-50'
                          : 'border-gray-200 bg-white'
                      } ${!isEligible ? 'opacity-50' : ''}`}
                    >
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <div className="font-bold text-xs text-gray-900">{c.title}</div>
                          <div className="text-[11px] text-gray-500">{c.description}</div>
                          <div className="text-[10px] text-blue-600 font-semibold mt-1">
                            Gasto Mínimo: {formatBRL(c.minSpend)}
                          </div>
                        </div>

                        {isEligible ? (
                          <button
                            onClick={() => {
                              setAppliedCoupon(c);
                              setShowCouponSelector(false);
                              showToast(`Cupom ${c.code} aplicado!`, 'success');
                            }}
                            className="bg-emerald-600 hover:bg-emerald-700 text-white text-[11px] font-bold px-3 py-1.5 rounded-lg shrink-0 cursor-pointer"
                          >
                            Usar
                          </button>
                        ) : (
                          <span className="text-[10px] text-gray-400 font-semibold shrink-0">
                            Indisponível
                          </span>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
