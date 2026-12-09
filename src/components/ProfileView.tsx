import React from 'react';
import { useMarketplace } from '../context/MarketplaceContext';
import {
  User,
  Package,
  Heart,
  Ticket,
  Store,
  ShieldCheck,
  MapPin,
  Coins,
  MessageCircle,
  BellRing,
  LogOut,
  ChevronRight,
  ExternalLink,
  Sparkles,
  Phone,
  Mail,
  Truck,
} from 'lucide-react';
import { formatBRL } from '../utils/formatters';

export const ProfileView: React.FC = () => {
  const {
    userProfile,
    defaultAddress,
    orders,
    coupons,
    favorites,
    monitoredProductIds,
    setCurrentView,
    setIsChatOpen,
    isAdmin,
    setAdminViewMode,
    logout,
  } = useMarketplace();

  const activeOrdersCount = orders.filter(
    (o) => o.status !== 'completed' && o.status !== 'cancelled'
  ).length;

  const primaryAddress = defaultAddress;

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      {/* User Header Profile Card */}
      <div className="bg-gradient-to-r from-emerald-800 via-teal-800 to-blue-800 text-white rounded-3xl p-6 sm:p-8 shadow-xl relative overflow-hidden">
        <div className="flex flex-col sm:flex-row items-center sm:items-start gap-5 relative z-10 text-center sm:text-left">
          <div className="relative">
            <img
              src={userProfile?.avatar || 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=150&auto=format&fit=crop&q=80'}
              alt={userProfile?.name || 'Perfil'}
              className="w-20 h-20 sm:w-24 sm:h-24 rounded-2xl object-cover border-4 border-white/20 shadow-xl"
            />
            {isAdmin && (
              <span className="absolute -bottom-2 -right-2 bg-slate-900 text-emerald-300 border border-emerald-400 text-[10px] font-black px-2 py-0.5 rounded-full shadow-md">
                ADMIN
              </span>
            )}
          </div>

          <div className="space-y-1.5 flex-1">
            <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2">
              <h1 className="text-xl sm:text-2xl font-black tracking-tight">{userProfile?.name || 'Cliente BM Shop'}</h1>
              <span className="bg-emerald-500/30 text-emerald-100 text-xs font-bold px-2.5 py-0.5 rounded-full border border-emerald-400/30">
                Cliente Ouro • Brumadinho
              </span>
            </div>

            <div className="flex flex-wrap items-center justify-center sm:justify-start gap-4 text-xs text-emerald-100/90 pt-1">
              <span className="flex items-center gap-1.5">
                <Mail className="w-3.5 h-3.5" /> {userProfile?.email || 'cliente@bmshop.com'}
              </span>
              <span className="flex items-center gap-1.5">
                <Phone className="w-3.5 h-3.5" /> {primaryAddress.phone || '(31) 98452-9901'}
              </span>
            </div>

            <div className="flex items-center justify-center sm:justify-start gap-1.5 text-xs text-white/80 pt-1">
              <MapPin className="w-3.5 h-3.5 text-emerald-300 shrink-0" />
              <span>
                {primaryAddress.street}, {primaryAddress.number} - {primaryAddress.neighborhood}, {primaryAddress.city}/{primaryAddress.state} ({primaryAddress.zipCode})
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* KPI Stats Bar */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4">
        {/* Coins */}
        <div
          onClick={() => setCurrentView('coupons')}
          className="bg-white p-4 rounded-2xl border border-gray-100 shadow-sm hover:shadow-md transition-all cursor-pointer space-y-1"
        >
          <div className="flex items-center justify-between text-gray-500 text-xs font-medium">
            <span>Moedas BM</span>
            <Coins className="w-4 h-4 text-emerald-600" />
          </div>
          <div className="text-xl font-extrabold text-gray-900">{userProfile.coins}</div>
          <div className="text-[11px] text-emerald-700 font-bold">
            = {formatBRL(userProfile.coins / 100)} de desconto
          </div>
        </div>

        {/* Orders */}
        <div
          onClick={() => setCurrentView('orders')}
          className="bg-white p-4 rounded-2xl border border-gray-100 shadow-sm hover:shadow-md transition-all cursor-pointer space-y-1"
        >
          <div className="flex items-center justify-between text-gray-500 text-xs font-medium">
            <span>Meus Pedidos</span>
            <Package className="w-4 h-4 text-blue-600" />
          </div>
          <div className="text-xl font-extrabold text-gray-900">{orders.length}</div>
          <div className="text-[11px] text-blue-700 font-bold">
            {activeOrdersCount} em andamento
          </div>
        </div>

        {/* Coupons */}
        <div
          onClick={() => setCurrentView('coupons')}
          className="bg-white p-4 rounded-2xl border border-gray-100 shadow-sm hover:shadow-md transition-all cursor-pointer space-y-1"
        >
          <div className="flex items-center justify-between text-gray-500 text-xs font-medium">
            <span>Cupons Ativos</span>
            <Ticket className="w-4 h-4 text-purple-600" />
          </div>
          <div className="text-xl font-extrabold text-gray-900">
            {userProfile?.claimedCoupons?.length ?? coupons.length}
          </div>
          <div className="text-[11px] text-purple-700 font-bold">
            Frete grátis e descontos
          </div>
        </div>

        {/* Monitored & Favorites */}
        <div
          onClick={() => setCurrentView('favorites')}
          className="bg-white p-4 rounded-2xl border border-gray-100 shadow-sm hover:shadow-md transition-all cursor-pointer space-y-1"
        >
          <div className="flex items-center justify-between text-gray-500 text-xs font-medium">
            <span>Monitor de Preço</span>
            <BellRing className="w-4 h-4 text-amber-500" />
          </div>
          <div className="text-xl font-extrabold text-gray-900">
            {monitoredProductIds.length}
          </div>
          <div className="text-[11px] text-amber-700 font-bold">
            Alertas Toast ativos
          </div>
        </div>
      </div>

      {/* Main Options List */}
      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm divide-y divide-gray-100 overflow-hidden">
        {/* Delivery Address Details (Clickable row matching other options) */}
        <button
          type="button"
          onClick={() => setCurrentView('addresses')}
          className="w-full p-4 flex items-center justify-between gap-3 hover:bg-gray-50 transition-colors cursor-pointer group"
        >
          <div className="flex items-center gap-3 min-w-0">
            <div className="w-10 h-10 rounded-xl bg-emerald-50 text-emerald-700 flex items-center justify-center shrink-0">
              <MapPin className="w-5 h-5" />
            </div>
            <div className="text-left min-w-0">
              <div className="font-bold text-sm text-gray-900 flex flex-wrap items-center gap-2">
                <span>Endereço de Entrega Principal</span>
                <span className="text-[10px] bg-emerald-100 text-emerald-800 font-bold px-2 py-0.5 rounded-full">
                  {primaryAddress.city} / {primaryAddress.state}
                </span>
                {(userProfile?.addresses?.length || 0) > 1 && (
                  <span className="text-[10px] bg-gray-100 text-gray-600 font-bold px-2 py-0.5 rounded-full">
                    {userProfile.addresses.length} salvos
                  </span>
                )}
              </div>
              <div className="text-xs text-gray-500 break-words">
                {primaryAddress.street}, {primaryAddress.number}
                {primaryAddress.complement ? ` (${primaryAddress.complement})` : ''} - {primaryAddress.neighborhood}, {primaryAddress.city}/{primaryAddress.state} • CEP {primaryAddress.zipCode}
              </div>
            </div>
          </div>
          <ChevronRight className="w-5 h-5 text-gray-400 group-hover:translate-x-1 transition-transform shrink-0" />
        </button>

        {/* Admin Shortcut if Admin */}
        {isAdmin && (
          <button
            onClick={() => setAdminViewMode('admin_dashboard')}
            className="w-full p-4 flex items-center justify-between hover:bg-slate-900 hover:text-emerald-300 transition-colors cursor-pointer group bg-slate-950 text-white"
          >
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-slate-800 text-emerald-400 flex items-center justify-center">
                <ShieldCheck className="w-5 h-5" />
              </div>
              <div className="text-left">
                <div className="font-bold text-sm text-emerald-300 flex items-center gap-2">
                  <span>Painel Master Admin BM Shop</span>
                  <span className="text-[10px] bg-emerald-500/20 text-emerald-300 px-2 py-0.5 rounded-full font-bold">
                    Super Usuário
                  </span>
                </div>
                <div className="text-xs text-slate-400">
                  Gerenciar catálogo, pedidos em custódia, cupons e moderação
                </div>
              </div>
            </div>
            <ChevronRight className="w-5 h-5 text-emerald-400 group-hover:translate-x-1 transition-transform" />
          </button>
        )}

        {/* Orders shortcut */}
        <button
          onClick={() => setCurrentView('orders')}
          className="w-full p-4 flex items-center justify-between hover:bg-gray-50 transition-colors cursor-pointer group"
        >
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-emerald-50 text-emerald-700 flex items-center justify-center">
              <Package className="w-5 h-5" />
            </div>
            <div className="text-left">
              <div className="font-bold text-sm text-gray-900">Meus Pedidos & Rastreamento</div>
              <div className="text-xs text-gray-500">Histórico de compras e status de envio em Brumadinho</div>
            </div>
          </div>
          <ChevronRight className="w-5 h-5 text-gray-400 group-hover:translate-x-1 transition-transform" />
        </button>

        {/* Monitored & Favorites */}
        <button
          onClick={() => setCurrentView('favorites')}
          className="w-full p-4 flex items-center justify-between hover:bg-gray-50 transition-colors cursor-pointer group"
        >
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-blue-50 text-blue-700 flex items-center justify-center">
              <BellRing className="w-5 h-5" />
            </div>
            <div className="text-left">
              <div className="font-bold text-sm text-gray-900">Preços Monitorados & Favoritos</div>
              <div className="text-xs text-gray-500">Produtos sob radar com alerta visual Toast e lista de desejos</div>
            </div>
          </div>
          <ChevronRight className="w-5 h-5 text-gray-400 group-hover:translate-x-1 transition-transform" />
        </button>

        {/* Coupons */}
        <button
          onClick={() => setCurrentView('coupons')}
          className="w-full p-4 flex items-center justify-between hover:bg-gray-50 transition-colors cursor-pointer group"
        >
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-purple-50 text-purple-700 flex items-center justify-center">
              <Ticket className="w-5 h-5" />
            </div>
            <div className="text-left">
              <div className="font-bold text-sm text-gray-900">Central de Cupons & Vouchers</div>
              <div className="text-xs text-gray-500">Resgate cupons de desconto e frete grátis para sua região</div>
            </div>
          </div>
          <ChevronRight className="w-5 h-5 text-gray-400 group-hover:translate-x-1 transition-transform" />
        </button>

        {/* Chat */}
        <button
          onClick={() => setIsChatOpen(true)}
          className="w-full p-4 flex items-center justify-between hover:bg-gray-50 transition-colors cursor-pointer group"
        >
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-teal-50 text-teal-700 flex items-center justify-center">
              <MessageCircle className="w-5 h-5" />
            </div>
            <div className="text-left">
              <div className="font-bold text-sm text-gray-900">Conversas com Lojistas (Chat)</div>
              <div className="text-xs text-gray-500">Fale diretamente com vendedores e faça propostas de ofertas</div>
            </div>
          </div>
          <ChevronRight className="w-5 h-5 text-gray-400 group-hover:translate-x-1 transition-transform" />
        </button>

        {/* Seller Center */}
        <button
          onClick={() => setCurrentView('seller_center')}
          className="w-full p-4 flex items-center justify-between hover:bg-gray-50 transition-colors cursor-pointer group"
        >
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-amber-50 text-amber-700 flex items-center justify-center">
              <Store className="w-5 h-5" />
            </div>
            <div className="text-left">
              <div className="font-bold text-sm text-gray-900">Central do Lojista (Venda no BM Shop)</div>
              <div className="text-xs text-gray-500">Cadastre seus produtos e comece a vender no marketplace local</div>
            </div>
          </div>
          <ChevronRight className="w-5 h-5 text-gray-400 group-hover:translate-x-1 transition-transform" />
        </button>
      </div>

      {/* Account Settings / Switch Account */}
      <div className="bg-white rounded-2xl p-4 border border-gray-100 shadow-sm flex flex-wrap items-center justify-between gap-3">
        <div className="text-xs text-gray-500">
          Sessão ativa como <strong>{userProfile.email}</strong>
        </div>

        <button
          onClick={() => {
            logout();
            setCurrentView('login');
          }}
          className="text-xs font-bold text-red-600 hover:text-red-700 hover:bg-red-50 px-3.5 py-2 rounded-xl border border-red-200 transition-colors flex items-center gap-1.5 cursor-pointer"
        >
          <LogOut className="w-4 h-4" />
          <span>Trocar de Conta / Sair</span>
        </button>
      </div>
    </div>
  );
};
