import React, { useState } from 'react';
import { useMarketplace } from '../context/MarketplaceContext';
import {
  Package,
  Truck,
  CheckCircle2,
  Clock,
  ShieldCheck,
  Star,
  MessageCircle,
  ChevronRight,
  RotateCcw,
  ArrowRight,
  ExternalLink,
  ShoppingBag,
} from 'lucide-react';
import { formatBRL } from '../utils/formatters';
import { OrderStatus, Order } from '../types';

export const OrdersView: React.FC = () => {
  const {
    orders,
    advanceOrderStage,
    confirmOrderReceipt,
    setReviewModalOrder,
    openChatWithSeller,
    setCurrentView,
    setSelectedProduct,
    selectedOrderForTracking,
    setSelectedOrderForTracking,
    setActiveOrderForPayment,
  } = useMarketplace();

  const [activeTab, setActiveTab] = useState<'all' | OrderStatus>('all');

  const filteredOrders = orders.filter((ord) => {
    if (activeTab === 'all') return true;
    return ord.status === activeTab;
  });

  const getStatusBadge = (status: OrderStatus) => {
    switch (status) {
      case 'awaiting_payment':
        return <span className="bg-amber-100 text-amber-800 font-bold text-xs px-2.5 py-1 rounded-full">Aguardando Pagamento</span>;
      case 'paid':
        return <span className="bg-blue-100 text-blue-800 font-bold text-xs px-2.5 py-1 rounded-full">Pagamento Aprovado</span>;
      case 'preparing':
        return <span className="bg-purple-100 text-purple-800 font-bold text-xs px-2.5 py-1 rounded-full">Em Preparação</span>;
      case 'shipped':
        return <span className="bg-blue-100 text-blue-800 font-bold text-xs px-2.5 py-1 rounded-full flex items-center gap-1"><Truck className="w-3.5 h-3.5" /> A Caminho</span>;
      case 'delivered':
        return <span className="bg-teal-100 text-teal-800 font-bold text-xs px-2.5 py-1 rounded-full">Entregue (Aguardando Confirmação)</span>;
      case 'completed':
        return <span className="bg-emerald-100 text-emerald-800 font-bold text-xs px-2.5 py-1 rounded-full flex items-center gap-1"><CheckCircle2 className="w-3.5 h-3.5" /> Concluído</span>;
      case 'cancelled':
        return <span className="bg-rose-100 text-rose-800 font-bold text-xs px-2.5 py-1 rounded-full">Cancelado</span>;
    }
  };

  return (
    <div className="max-w-5xl mx-auto space-y-6">
      {/* View Header */}
      <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100 flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-xl font-extrabold text-gray-900 flex items-center gap-2">
            <Package className="w-6 h-6 text-emerald-600" /> Meus Pedidos & Rastreamento
          </h1>
          <p className="text-xs text-gray-500 mt-0.5">
            Acompanhe o status dos seus envios protegidos pela Garantia BM Shop em Brumadinho
          </p>
        </div>

        <button
          onClick={() => setCurrentView('marketplace')}
          className="bg-emerald-50 hover:bg-emerald-100 text-emerald-800 font-bold text-xs px-4 py-2 rounded-xl transition-colors cursor-pointer"
        >
          Continuar Comprando
        </button>
      </div>

      {/* Filter Tabs */}
      <div className="bg-white rounded-2xl p-2 shadow-sm border border-gray-100 flex gap-2 overflow-x-auto scrollbar-none">
        {[
          { key: 'all', label: `Todos (${orders.length})` },
          { key: 'awaiting_payment', label: 'A Pagar' },
          { key: 'paid', label: 'Pagos' },
          { key: 'preparing', label: 'Preparação' },
          { key: 'shipped', label: 'A Caminho' },
          { key: 'delivered', label: 'Entregues' },
          { key: 'completed', label: 'Concluídos' },
        ].map((tab) => (
          <button
            key={tab.key}
            onClick={() => setActiveTab(tab.key as any)}
            className={`px-4 py-2 rounded-xl text-xs font-bold whitespace-nowrap transition-all cursor-pointer ${
              activeTab === tab.key
                ? 'bg-emerald-600 text-white shadow-sm'
                : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Orders List */}
      {filteredOrders.length === 0 ? (
        <div className="bg-white rounded-2xl p-12 text-center border border-gray-100 shadow-sm space-y-3">
          <div className="w-16 h-16 bg-gray-50 text-gray-400 rounded-full flex items-center justify-center mx-auto">
            <ShoppingBag className="w-8 h-8" />
          </div>
          <h3 className="font-bold text-gray-800 text-sm">Nenhum pedido nesta categoria</h3>
          <p className="text-xs text-gray-500 max-w-sm mx-auto">
            Você não possui compras com este status no momento. Aproveite nossos cupons e ofertas!
          </p>
          <button
            onClick={() => setCurrentView('marketplace')}
            className="bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold px-5 py-2.5 rounded-xl shadow transition-colors cursor-pointer"
          >
            Ver Ofertas na Loja
          </button>
        </div>
      ) : (
        <div className="space-y-4">
          {filteredOrders.map((order) => (
            <div
              key={order.id}
              className="bg-white rounded-2xl border border-gray-100 shadow-sm p-4 sm:p-5 space-y-4"
            >
              {/* Order Header */}
              <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-gray-100 text-xs">
                <div className="flex items-center gap-2">
                  <span className="font-bold text-gray-900">Pedido #{order.orderNumber}</span>
                  <span className="text-gray-400">•</span>
                  <span className="text-gray-500">{order.createdAt}</span>
                </div>

                <div className="flex items-center gap-2">
                  {getStatusBadge(order.status)}
                </div>
              </div>

              {/* Seller & Chat */}
              <div className="flex items-center justify-between text-xs pb-1">
                <div className="flex items-center gap-2 font-bold text-gray-800">
                  {order.seller?.avatar && order.seller.avatar.trim() !== '' ? (
                    <img
                      src={order.seller.avatar}
                      alt=""
                      className="w-5 h-5 rounded-full object-cover border"
                    />
                  ) : null}
                  <span>{order.seller?.name || 'Vendedor'}</span>
                  {order.seller?.isOfficial && (
                    <span className="bg-emerald-700 text-white text-[8px] font-black px-1.5 py-0.2 rounded">
                      BM MALL
                    </span>
                  )}
                </div>

                <button
                  onClick={() =>
                    openChatWithSeller(
                      order.seller?.id || '',
                      order.seller?.name || '',
                      order.seller?.avatar || '',
                      order.items[0]?.product
                    )
                  }
                  className="text-blue-600 hover:text-blue-700 font-bold flex items-center gap-1 cursor-pointer"
                >
                  <MessageCircle className="w-3.5 h-3.5" />
                  <span>Chat com a Loja</span>
                </button>
              </div>

              {/* Items in order */}
              <div className="divide-y divide-gray-50">
                {order.items.map((item, idx) => {
                  const orderItemImg = item.product.images?.[0] || 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=800&auto=format&fit=crop&q=80';

                  return (
                    <div key={idx} className="py-2.5 flex items-start gap-3">
                      <img
                        src={orderItemImg}
                        alt={item.product.title}
                        onClick={() => setSelectedProduct(item.product)}
                        className="w-16 h-16 rounded-xl object-cover border cursor-pointer hover:opacity-90 shrink-0"
                      />
                    <div className="flex-1 min-w-0">
                      <h4
                        onClick={() => setSelectedProduct(item.product)}
                        className="text-xs font-semibold text-gray-900 line-clamp-1 hover:text-emerald-700 cursor-pointer"
                      >
                        {item.product.title}
                      </h4>
                      {item.variation && (
                        <div className="text-[11px] text-gray-500">
                          Variação: {item.variation.name}
                        </div>
                      )}
                      <div className="text-xs text-gray-400 mt-1">
                        Qtd: {item.quantity} x {formatBRL(item.price)}
                      </div>
                    </div>
                    <div className="text-right font-bold text-gray-900 text-xs">
                      {formatBRL(item.price * item.quantity)}
                    </div>
                  </div>
                  );
                })}
              </div>

              {/* Summary Row */}
              <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-gray-100 text-xs bg-gray-50/50 p-3 rounded-xl">
                <div>
                  <span className="text-gray-500">Código de Rastreio: </span>
                  <span className="font-mono font-bold text-gray-800">{order.trackingCode}</span>
                </div>

                <div className="flex items-baseline gap-2">
                  <span className="text-gray-500">Total do Pedido:</span>
                  <span className="text-base font-extrabold text-emerald-700">
                    {formatBRL(order.totalPaid)}
                  </span>
                </div>
              </div>

              {/* Interactive Visual Timeline */}
              <div className="p-4 bg-emerald-50/40 rounded-xl border border-emerald-100/60 space-y-3">
                <div className="flex items-center justify-between text-xs font-bold text-gray-800">
                  <span className="flex items-center gap-1.5 text-emerald-800">
                    <Truck className="w-4 h-4 text-emerald-600" /> Linha do Tempo de Rastreamento
                  </span>
                  <span className="text-gray-500 text-[11px]">{order.estimatedDelivery}</span>
                </div>

                <div className="space-y-2 text-xs">
                  {order.timeline.map((step, sIdx) => (
                    <div key={sIdx} className="flex items-start gap-2.5">
                      <div className="mt-1 w-2.5 h-2.5 rounded-full bg-emerald-600 shrink-0 ring-2 ring-emerald-200"></div>
                      <div className="flex-1">
                        <div className="font-bold text-gray-900 flex items-center justify-between">
                          <span>{step.title}</span>
                          <span className="text-[10px] text-gray-400 font-normal">{step.date}</span>
                        </div>
                        <p className="text-[11px] text-gray-600 leading-snug">{step.description}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Order Actions & Interactive Simulator */}
              <div className="flex flex-wrap items-center justify-between gap-2 pt-2">
                {/* Simulator advance button */}
                {order.status !== 'completed' && order.status !== 'cancelled' && (
                  <button
                    onClick={() => advanceOrderStage(order.id)}
                    className="bg-gray-100 hover:bg-gray-200 text-gray-700 text-xs font-semibold px-3.5 py-2 rounded-xl transition-colors flex items-center gap-1.5 cursor-pointer"
                    title="Simula o avanço do pacote na transportadora"
                  >
                    <Truck className="w-3.5 h-3.5 text-blue-600" />
                    <span>Avançar Etapa de Entrega (Simulador)</span>
                  </button>
                )}

                <div className="flex flex-wrap items-center gap-2 ml-auto">
                  {/* If awaiting payment */}
                  {order.status === 'awaiting_payment' && (
                    <button
                      onClick={() => setActiveOrderForPayment(order)}
                      className="bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold px-4 py-2 rounded-xl shadow cursor-pointer"
                    >
                      Pagar com PIX Agora
                    </button>
                  )}

                  {/* If delivered or shipped: Confirm receipt */}
                  {(order.status === 'delivered' || order.status === 'shipped') && (
                    <button
                      onClick={() => confirmOrderReceipt(order.id)}
                      className="bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold px-4 py-2 rounded-xl shadow-md flex items-center gap-1.5 cursor-pointer transition-all"
                    >
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      <span>Confirmar Recebimento (Liberar Saldo)</span>
                    </button>
                  )}

                  {/* If completed: Review button */}
                  {order.status === 'completed' && (
                    <button
                      onClick={() =>
                        setReviewModalOrder({
                          orderId: order.id,
                          product: order.items[0].product,
                          variation: order.items[0].variation,
                        })
                      }
                      className="bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold px-4 py-2 rounded-xl shadow-md flex items-center gap-1.5 cursor-pointer transition-all"
                    >
                      <Star className="w-3.5 h-3.5 fill-current" />
                      <span>Avaliar Produto (+10 Moedas BM Shop)</span>
                    </button>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
