import React, { useState, useEffect } from 'react';
import { useMarketplace } from '../context/MarketplaceContext';
import {
  X,
  ShieldCheck,
  CreditCard,
  QrCode,
  FileText,
  Wallet,
  CheckCircle2,
  Lock,
  Copy,
  Clock,
  ChevronRight,
  Truck,
  MapPin,
  Sparkles,
  Plus,
  Pencil,
} from 'lucide-react';
import { formatBRL, generatePixCode } from '../utils/formatters';
import { PaymentMethod, ShippingAddress } from '../types';
import { AddressForm } from './AddressesView';

export const CheckoutModal: React.FC = () => {
  const {
    isCheckoutOpen,
    setIsCheckoutOpen,
    cart,
    cartTotal,
    appliedCoupon,
    useCoins,
    userProfile,
    defaultAddress,
    addAddress,
    updateAddress,
    createOrderFromCart,
    activeOrderForPayment,
    payOrder,
    setCurrentView,
    setSelectedOrderForTracking,
    showToast,
  } = useMarketplace();

  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>('pix');
  const [installments, setInstallments] = useState(1);
  const [cardNumber, setCardNumber] = useState('4532 8921 4452 7890');
  const [cardHolder, setCardHolder] = useState(userProfile?.name || 'Lucas Silva');
  const [cardExpiry, setCardExpiry] = useState('12/29');
  const [cardCvv, setCardCvv] = useState('890');
  const [pixCountdown, setPixCountdown] = useState(600); // 10 min
  const [copiedPix, setCopiedPix] = useState(false);
  const [createdOrder, setCreatedOrder] = useState<any>(null);
  const [selectedAddressId, setSelectedAddressId] = useState<string>(defaultAddress.id);
  const [showAddressSelector, setShowAddressSelector] = useState(false);
  const [editingCheckoutAddress, setEditingCheckoutAddress] = useState<ShippingAddress | null>(null);
  const [isAddingCheckoutAddress, setIsAddingCheckoutAddress] = useState(false);

  const activeAddress =
    userProfile?.addresses?.find((a) => a.id === selectedAddressId) || defaultAddress;

  useEffect(() => {
    if (isCheckoutOpen) {
      setSelectedAddressId(defaultAddress.id);
      setShowAddressSelector(false);
      setEditingCheckoutAddress(null);
      setIsAddingCheckoutAddress(false);
    }
  }, [isCheckoutOpen, defaultAddress.id]);

  useEffect(() => {
    let timer: NodeJS.Timeout;
    if (activeOrderForPayment && pixCountdown > 0) {
      timer = setInterval(() => setPixCountdown((prev) => prev - 1), 1000);
    }
    return () => clearInterval(timer);
  }, [activeOrderForPayment, pixCountdown]);

  if (!isCheckoutOpen && !activeOrderForPayment) return null;

  const selectedItems = cart.filter((i) => i.selected);

  // Calculate discounts
  let couponDiscount = 0;
  if (appliedCoupon) {
    if (appliedCoupon.type === 'discount_fixed') {
      couponDiscount = appliedCoupon.value;
    } else if (appliedCoupon.type === 'discount_percentage') {
      const pct = (cartTotal * appliedCoupon.value) / 100;
      couponDiscount = appliedCoupon.maxDiscount ? Math.min(pct, appliedCoupon.maxDiscount) : pct;
    }
  }

  const coinsDiscount = useCoins ? Math.min(userProfile.coins / 100, cartTotal * 0.25) : 0;
  const finalTotal = Math.max(0.1, cartTotal - couponDiscount - coinsDiscount);

  const handleFinishOrder = () => {
    try {
      const order = createOrderFromCart(paymentMethod, installments, activeAddress);
      setCreatedOrder(order);

      if (paymentMethod === 'credit_card' || paymentMethod === 'bmpay') {
        setIsCheckoutOpen(false);
        setSelectedOrderForTracking(order);
        setCurrentView('orders');
      }
    } catch (err: any) {
      showToast(err.message || 'Erro ao processar pedido', 'error');
    }
  };

  const handleSimulatePixSuccess = () => {
    if (activeOrderForPayment) {
      payOrder(activeOrderForPayment.id);
      setIsCheckoutOpen(false);
      setSelectedOrderForTracking(activeOrderForPayment);
      setCurrentView('orders');
    }
  };

  const handleCopyPix = () => {
    if (activeOrderForPayment?.paymentDetails?.pixCode) {
      navigator.clipboard.writeText(activeOrderForPayment.paymentDetails.pixCode);
      setCopiedPix(true);
      showToast('Código PIX Copia e Cola copiado com sucesso!', 'success');
      setTimeout(() => setCopiedPix(false), 3000);
    }
  };

  const formatCountdown = (secs: number) => {
    const m = Math.floor(secs / 60);
    const s = secs % 60;
    return `${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black/65 backdrop-blur-sm flex items-center justify-center p-3 sm:p-4 animate-in fade-in duration-200">
      <div className="bg-white rounded-3xl max-w-2xl w-full max-h-[92vh] overflow-y-auto shadow-2xl relative border border-gray-100 flex flex-col">
        {/* Modal Top Header */}
        <div className="bg-gradient-to-r from-emerald-800 to-teal-800 text-white p-5 flex items-center justify-between sticky top-0 z-20 shadow-md">
          <div className="flex items-center gap-2.5">
            <ShieldCheck className="w-6 h-6 text-emerald-300" />
            <div>
              <h3 className="font-extrabold text-base leading-tight">Pagamento Seguro BM Shop</h3>
              <p className="text-xs text-emerald-100">Garantia total com proteção de dados em Brumadinho</p>
            </div>
          </div>

          <button
            onClick={() => {
              setIsCheckoutOpen(false);
            }}
            className="p-1.5 rounded-full hover:bg-white/20 text-white transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* If user is on pending PIX / Boleto payment screen */}
        {activeOrderForPayment ? (
          <div className="p-6 space-y-6 text-center">
            <div className="w-16 h-16 bg-emerald-50 text-emerald-600 rounded-full flex items-center justify-center mx-auto shadow-inner">
              <QrCode className="w-8 h-8" />
            </div>

            <div className="space-y-1">
              <span className="text-xs font-bold uppercase tracking-wider text-emerald-700 bg-emerald-100 px-3 py-1 rounded-full">
                Garantia BM Shop Ativada
              </span>
              <h2 className="text-xl font-extrabold text-gray-900 pt-2">
                Pague {formatBRL(activeOrderForPayment.totalPaid)} via PIX
              </h2>
              <p className="text-xs text-gray-500 max-w-md mx-auto">
                Abra seu aplicativo de banco favorito e escaneie o QR Code ou copie o código abaixo.
              </p>
            </div>

            {/* Countdown Box */}
            <div className="inline-flex items-center gap-2 bg-amber-50 border border-amber-200 text-amber-900 px-4 py-2 rounded-xl text-xs font-bold">
              <Clock className="w-4 h-4 text-amber-600" />
              <span>Código expira em: {formatCountdown(pixCountdown)}</span>
            </div>

            {/* QR Code display */}
            <div className="flex justify-center">
              <div className="p-4 bg-white rounded-2xl border-2 border-dashed border-gray-200 shadow-md inline-block">
                {activeOrderForPayment.paymentDetails?.pixQrCodeUrl ? (
                  <img
                    src={activeOrderForPayment.paymentDetails.pixQrCodeUrl}
                    alt="QR Code Pix"
                    className="w-52 h-52 rounded-xl"
                  />
                ) : (
                  <div className="w-52 h-52 bg-gray-100 flex items-center justify-center text-xs text-gray-400">
                    QR Code Gerado
                  </div>
                )}
              </div>
            </div>

            {/* Pix Copy and Paste String */}
            <div className="space-y-2 max-w-md mx-auto">
              <label className="text-xs font-bold text-gray-700 block text-left">
                Código PIX Copia e Cola:
              </label>
              <div className="flex items-center gap-2 bg-gray-50 border border-gray-200 rounded-xl p-2 px-3">
                <input
                  type="text"
                  readOnly
                  value={activeOrderForPayment.paymentDetails?.pixCode || ''}
                  className="bg-transparent text-xs text-gray-600 truncate flex-1 focus:outline-none"
                />
                <button
                  onClick={handleCopyPix}
                  className="bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold px-3 py-1.5 rounded-lg flex items-center gap-1 shrink-0 transition-colors shadow-sm cursor-pointer"
                >
                  <Copy className="w-3.5 h-3.5" />
                  <span>{copiedPix ? 'Copiado!' : 'Copiar'}</span>
                </button>
              </div>
            </div>

            {/* Action buttons */}
            <div className="pt-4 flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
              <button
                onClick={handleSimulatePixSuccess}
                className="flex-1 bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold text-xs py-3.5 rounded-xl shadow-lg shadow-emerald-600/20 flex items-center justify-center gap-2 cursor-pointer transition-all"
              >
                <CheckCircle2 className="w-4 h-4" />
                <span>Simular Pagamento Aprovado</span>
              </button>
              <button
                onClick={() => {
                  setIsCheckoutOpen(false);
                  setSelectedOrderForTracking(activeOrderForPayment);
                  setCurrentView('orders');
                }}
                className="flex-1 bg-gray-100 hover:bg-gray-200 text-gray-700 font-bold text-xs py-3.5 rounded-xl transition-colors"
              >
                Ver Meus Pedidos
              </button>
            </div>
          </div>
        ) : (
          /* Normal Checkout Flow */
          <div className="p-5 sm:p-6 space-y-6">
            {/* 1. Endereço de Entrega */}
            <div className="bg-gray-50 p-4 rounded-2xl border border-gray-200 space-y-3">
              <div className="flex items-center justify-between text-xs gap-2">
                <div className="flex items-center gap-2 font-bold text-gray-900">
                  <MapPin className="w-4 h-4 text-emerald-600 shrink-0" />
                  <span>Endereço de Entrega</span>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setShowAddressSelector((prev) => !prev);
                    setEditingCheckoutAddress(null);
                    setIsAddingCheckoutAddress(false);
                  }}
                  className="text-blue-600 font-bold cursor-pointer hover:underline shrink-0"
                >
                  {showAddressSelector ? 'Fechar' : 'Alterar / Editar'}
                </button>
              </div>

              {!showAddressSelector ? (
                <div className="text-xs text-gray-700 pl-6">
                  <div className="font-bold text-gray-900">
                    {activeAddress.name} • {activeAddress.phone}
                  </div>
                  <div>
                    {activeAddress.street}, {activeAddress.number}{' '}
                    {activeAddress.complement}
                  </div>
                  <div className="text-gray-500">
                    {activeAddress.neighborhood} - {activeAddress.city}/{' '}
                    {activeAddress.state} • CEP {activeAddress.zipCode}
                  </div>
                </div>
              ) : (
                <div className="space-y-3 pt-1">
                  {editingCheckoutAddress || isAddingCheckoutAddress ? (
                    <div className="bg-white p-3.5 rounded-xl border border-emerald-200 shadow-xs space-y-2">
                      <div className="text-xs font-extrabold text-gray-900">
                        {editingCheckoutAddress ? 'Editar Endereço' : 'Novo Endereço de Entrega'}
                      </div>
                      <AddressForm
                        compact
                        key={editingCheckoutAddress?.id || 'checkout_new'}
                        initialData={editingCheckoutAddress || undefined}
                        submitLabel="Salvar e Usar Este Endereço"
                        onSave={(data) => {
                          if (editingCheckoutAddress) {
                            updateAddress(editingCheckoutAddress.id, data);
                            setSelectedAddressId(editingCheckoutAddress.id);
                          } else {
                            const saved = addAddress(data);
                            setSelectedAddressId(saved.id);
                          }
                          setEditingCheckoutAddress(null);
                          setIsAddingCheckoutAddress(false);
                          setShowAddressSelector(false);
                        }}
                        onCancel={() => {
                          setEditingCheckoutAddress(null);
                          setIsAddingCheckoutAddress(false);
                        }}
                      />
                    </div>
                  ) : (
                    <div className="space-y-2">
                      {(userProfile?.addresses || [activeAddress]).map((addr) => {
                        const isSelected = addr.id === activeAddress.id;
                        return (
                          <div
                            key={addr.id}
                            onClick={() => {
                              setSelectedAddressId(addr.id);
                              setShowAddressSelector(false);
                            }}
                            className={`p-3 rounded-xl border transition-all cursor-pointer flex items-start justify-between gap-2 ${
                              isSelected
                                ? 'bg-white border-emerald-500 shadow-xs'
                                : 'bg-white/70 border-gray-200 hover:border-emerald-300'
                            }`}
                          >
                            <div className="text-xs space-y-0.5 min-w-0">
                              <div className="font-bold text-gray-900 flex items-center gap-1.5 flex-wrap">
                                <span>{addr.name}</span>
                                {addr.isDefault && (
                                  <span className="text-[9px] bg-emerald-100 text-emerald-800 px-1.5 py-0.2 rounded-full font-extrabold">
                                    Principal
                                  </span>
                                )}
                              </div>
                              <div className="text-gray-600 truncate">
                                {addr.street}, {addr.number}
                                {addr.complement ? ` (${addr.complement})` : ''}
                              </div>
                              <div className="text-[11px] text-gray-500">
                                {addr.neighborhood} • {addr.city}/{addr.state} • CEP {addr.zipCode}
                              </div>
                            </div>

                            <button
                              type="button"
                              onClick={(e) => {
                                e.stopPropagation();
                                setEditingCheckoutAddress(addr);
                              }}
                              className="px-2.5 py-1 rounded-lg bg-gray-100 hover:bg-emerald-50 text-gray-700 hover:text-emerald-700 font-bold text-[11px] flex items-center gap-1 shrink-0 cursor-pointer"
                            >
                              <Pencil className="w-3 h-3" />
                              <span>Editar</span>
                            </button>
                          </div>
                        );
                      })}

                      <button
                        type="button"
                        onClick={() => setIsAddingCheckoutAddress(true)}
                        className="w-full py-2.5 rounded-xl border border-dashed border-emerald-400 bg-emerald-50/50 hover:bg-emerald-50 text-emerald-700 font-bold text-xs flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
                      >
                        <Plus className="w-4 h-4" />
                        <span>Cadastrar Novo Endereço</span>
                      </button>
                    </div>
                  )}
                </div>
              )}
            </div>

            {/* 2. Seleção de Método de Pagamento */}
            <div className="space-y-3">
              <label className="text-xs font-bold text-gray-800 uppercase tracking-wider block">
                Escolha a Forma de Pagamento
              </label>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                {/* PIX */}
                <button
                  type="button"
                  onClick={() => setPaymentMethod('pix')}
                  className={`p-3 rounded-2xl border-2 text-left transition-all cursor-pointer flex flex-col justify-between ${
                    paymentMethod === 'pix'
                      ? 'border-emerald-600 bg-emerald-50/70 shadow-sm'
                      : 'border-gray-200 bg-white hover:border-gray-300'
                  }`}
                >
                  <div className="flex items-center justify-between mb-2">
                    <QrCode
                      className={`w-5 h-5 ${paymentMethod === 'pix' ? 'text-emerald-600' : 'text-gray-500'}`}
                    />
                    <span className="text-[9px] bg-emerald-100 text-emerald-800 font-bold px-1.5 py-0.2 rounded">
                      Instantâneo
                    </span>
                  </div>
                  <div>
                    <div className="font-bold text-xs text-gray-900">PIX</div>
                    <div className="text-[10px] text-gray-500">Aprovação imediata</div>
                  </div>
                </button>

                {/* Cartão de Crédito */}
                <button
                  type="button"
                  onClick={() => setPaymentMethod('credit_card')}
                  className={`p-3 rounded-2xl border-2 text-left transition-all cursor-pointer flex flex-col justify-between ${
                    paymentMethod === 'credit_card'
                      ? 'border-blue-600 bg-blue-50/70 shadow-sm'
                      : 'border-gray-200 bg-white hover:border-gray-300'
                  }`}
                >
                  <div className="flex items-center justify-between mb-2">
                    <CreditCard
                      className={`w-5 h-5 ${
                        paymentMethod === 'credit_card' ? 'text-blue-600' : 'text-gray-500'
                      }`}
                    />
                    <span className="text-[9px] bg-blue-100 text-blue-800 font-bold px-1.5 py-0.2 rounded">
                      Até 12x
                    </span>
                  </div>
                  <div>
                    <div className="font-bold text-xs text-gray-900">Cartão de Crédito</div>
                    <div className="text-[10px] text-gray-500">Sem juros</div>
                  </div>
                </button>

                {/* Boleto Bancário */}
                <button
                  type="button"
                  onClick={() => setPaymentMethod('boleto')}
                  className={`p-3 rounded-2xl border-2 text-left transition-all cursor-pointer flex flex-col justify-between ${
                    paymentMethod === 'boleto'
                      ? 'border-emerald-600 bg-emerald-50/70 shadow-sm'
                      : 'border-gray-200 bg-white hover:border-gray-300'
                  }`}
                >
                  <div className="flex items-center justify-between mb-2">
                    <FileText
                      className={`w-5 h-5 ${
                        paymentMethod === 'boleto' ? 'text-emerald-600' : 'text-gray-500'
                      }`}
                    />
                  </div>
                  <div>
                    <div className="font-bold text-xs text-gray-900">Boleto Bancário</div>
                    <div className="text-[10px] text-gray-500">Compensação 1-2 dias</div>
                  </div>
                </button>

                {/* BM Pay */}
                <button
                  type="button"
                  onClick={() => setPaymentMethod('bmpay')}
                  className={`p-3 rounded-2xl border-2 text-left transition-all cursor-pointer flex flex-col justify-between ${
                    paymentMethod === 'bmpay'
                      ? 'border-blue-600 bg-blue-50/70 shadow-sm'
                      : 'border-gray-200 bg-white hover:border-gray-300'
                  }`}
                >
                  <div className="flex items-center justify-between mb-2">
                    <Wallet
                      className={`w-5 h-5 ${
                        paymentMethod === 'bmpay' ? 'text-blue-600' : 'text-gray-500'
                      }`}
                    />
                    <span className="text-[9px] bg-blue-100 text-blue-800 font-bold px-1.5 py-0.2 rounded">
                      Saldo
                    </span>
                  </div>
                  <div>
                    <div className="font-bold text-xs text-gray-900">BM Pay</div>
                    <div className="text-[10px] text-gray-500">
                      Saldo: {formatBRL(userProfile.walletBalance)}
                    </div>
                  </div>
                </button>
              </div>

              {/* Credit Card Detailed Form */}
              {paymentMethod === 'credit_card' && (
                <div className="bg-slate-50 p-4 rounded-2xl border border-gray-200 space-y-3 animate-in fade-in duration-150">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-gray-800 flex items-center gap-1.5">
                      <Lock className="w-3.5 h-3.5 text-emerald-600" />
                      Dados do Cartão (Criptografia SSL 256-bit)
                    </span>
                    <div className="flex gap-1 text-[10px] font-bold text-gray-400">
                      <span>VISA</span>
                      <span>•</span>
                      <span>MASTERCARD</span>
                      <span>•</span>
                      <span>ELO</span>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <div>
                      <label className="text-[11px] font-semibold text-gray-600 block mb-0.5">
                        Número do Cartão
                      </label>
                      <input
                        type="text"
                        value={cardNumber}
                        onChange={(e) => setCardNumber(e.target.value)}
                        className="w-full bg-white border border-gray-200 rounded-xl px-3 py-2 text-xs font-mono font-bold text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-400"
                      />
                    </div>

                    <div>
                      <label className="text-[11px] font-semibold text-gray-600 block mb-0.5">
                        Nome Impresso no Cartão
                      </label>
                      <input
                        type="text"
                        value={cardHolder}
                        onChange={(e) => setCardHolder(e.target.value)}
                        className="w-full bg-white border border-gray-200 rounded-xl px-3 py-2 text-xs font-bold text-gray-900 uppercase focus:outline-none focus:ring-2 focus:ring-blue-400"
                      />
                    </div>

                    <div className="grid grid-cols-2 gap-2">
                      <div>
                        <label className="text-[11px] font-semibold text-gray-600 block mb-0.5">
                          Validade
                        </label>
                        <input
                          type="text"
                          value={cardExpiry}
                          onChange={(e) => setCardExpiry(e.target.value)}
                          className="w-full bg-white border border-gray-200 rounded-xl px-3 py-2 text-xs font-mono font-bold text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-400"
                        />
                      </div>
                      <div>
                        <label className="text-[11px] font-semibold text-gray-600 block mb-0.5">
                          CVV (Cód. Segurança)
                        </label>
                        <input
                          type="text"
                          value={cardCvv}
                          onChange={(e) => setCardCvv(e.target.value)}
                          className="w-full bg-white border border-gray-200 rounded-xl px-3 py-2 text-xs font-mono font-bold text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-400"
                        />
                      </div>
                    </div>

                    {/* Installments selector */}
                    <div>
                      <label className="text-[11px] font-semibold text-gray-600 block mb-0.5">
                        Número de Parcelas
                      </label>
                      <select
                        value={installments}
                        onChange={(e) => setInstallments(Number(e.target.value))}
                        className="w-full bg-white border border-gray-200 rounded-xl px-3 py-2 text-xs font-bold text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-400"
                      >
                        {[1, 2, 3, 4, 5, 6, 10, 12].map((i) => (
                          <option key={i} value={i}>
                            {i}x de {formatBRL(finalTotal / i)} sem juros
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* 3. Escrow BM Shop Guarantee Box */}
            <div className="bg-emerald-50/90 border border-emerald-200 rounded-2xl p-4 space-y-1.5 text-xs">
              <div className="flex items-center gap-2 font-bold text-emerald-950">
                <ShieldCheck className="w-5 h-5 text-emerald-600" />
                <span>Como funciona a Garantia BM Shop?</span>
              </div>
              <p className="text-emerald-800 text-[11px] leading-relaxed">
                Seu pagamento não vai direto para a conta do vendedor! Ele fica protegido pelo BM Shop em
                uma conta caução segura (escrow). O dinheiro só é liberado para a loja após você receber o
                produto, testar e clicar em <strong>"Confirmar Recebimento"</strong>.
              </p>
            </div>

            {/* 4. Total & Pay Button */}
            <div className="pt-2 space-y-3 border-t border-gray-200">
              <div className="space-y-1 text-xs">
                <div className="flex justify-between text-gray-600">
                  <span>Itens selecionados ({selectedItems.length}):</span>
                  <span>{formatBRL(cartTotal)}</span>
                </div>
                {couponDiscount > 0 && (
                  <div className="flex justify-between text-blue-600">
                    <span>Cupom de desconto:</span>
                    <span>-{formatBRL(couponDiscount)}</span>
                  </div>
                )}
                {coinsDiscount > 0 && (
                  <div className="flex justify-between text-emerald-600">
                    <span>Moedas BM Shop:</span>
                    <span>-{formatBRL(coinsDiscount)}</span>
                  </div>
                )}
                <div className="flex justify-between text-gray-600">
                  <span>Frete com Garantia:</span>
                  <span className="text-emerald-600 font-bold">Grátis</span>
                </div>
                <div className="flex justify-between text-gray-900 font-extrabold text-base pt-2 border-t border-gray-200">
                  <span>Valor Total a Pagar:</span>
                  <span className="text-emerald-700 text-xl font-black">{formatBRL(finalTotal)}</span>
                </div>
              </div>

              <button
                onClick={handleFinishOrder}
                className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold text-sm py-4 rounded-2xl shadow-xl shadow-emerald-600/30 flex items-center justify-center gap-2 cursor-pointer transition-all transform hover:-translate-y-0.5 active:translate-y-0"
              >
                <Lock className="w-4 h-4" />
                <span>Pagar {formatBRL(finalTotal)} com Garantia BM Shop</span>
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
