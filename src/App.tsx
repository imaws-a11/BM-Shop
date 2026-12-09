import React from 'react';
import { MarketplaceProvider, useMarketplace } from './context/MarketplaceContext';
import { Navbar } from './components/Navbar';
import { PromoBannerCarousel } from './components/PromoBannerCarousel';
import { CategoryNav } from './components/CategoryNav';
import { FlashDeals } from './components/FlashDeals';
import { FilterSidebar } from './components/FilterSidebar';
import { ProductCard } from './components/ProductCard';
import { ProductDetailModal } from './components/ProductDetailModal';
import { CartDrawer } from './components/CartDrawer';
import { CheckoutModal } from './components/CheckoutModal';
import { IntegratedChat } from './components/IntegratedChat';
import { OrdersView } from './components/OrdersView';
import { ReviewModal } from './components/ReviewModal';
import { SellerCenterView } from './components/SellerCenterView';
import { CouponsView } from './components/CouponsView';
import { FavoritesView } from './components/FavoritesView';
import { ProfileView } from './components/ProfileView';
import { AddressesView } from './components/AddressesView';
import { BottomNav } from './components/BottomNav';
import { ToastContainer } from './components/ToastContainer';
import { LoginPage } from './components/LoginPage';
import { AdminPortalView } from './components/AdminPortalView';
import { ShieldCheck, Truck, RotateCcw, Headphones } from 'lucide-react';

const MarketplaceContent: React.FC = () => {
  const { currentView, filteredProducts, searchQuery } = useMarketplace();

  return (
    <div className="min-h-screen flex flex-col bg-[#f5f7f9] text-gray-900 selection:bg-emerald-500 selection:text-white">
      {/* Toast Notifications Container */}
      <ToastContainer />

      {/* BM Shop Optimized Navbar */}
      <Navbar />

      {/* Main Container with safe padding for mobile bottom nav */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-3 sm:px-4 py-4 sm:py-6 pb-24 md:pb-8 space-y-6">
        {/* 1. Vitrine de Produtos (Tela de Início) */}
        {currentView === 'marketplace' && (
          <>
            {/* Promo Carousel and Feature Pills (shown if not actively searching specific term) */}
            {!searchQuery && (
              <>
                <PromoBannerCarousel />
                <CategoryNav />
                <FlashDeals />
              </>
            )}

            {/* Main Products Grid with Sidebar */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-6 items-start">
              {/* Sidebar Filters (Collapsible on mobile, 3 cols on desktop) */}
              <div className="lg:col-span-3">
                <FilterSidebar />
              </div>

              {/* Products Grid (9 cols on desktop) */}
              <div className="lg:col-span-9 space-y-4">
                <div className="bg-white rounded-2xl p-3.5 sm:p-4 shadow-sm border border-gray-100 flex flex-wrap items-center justify-between gap-3">
                  <div className="text-xs font-bold text-gray-800 uppercase tracking-wider">
                    {searchQuery ? `Resultados para "${searchQuery}"` : 'Destaques em Brumadinho & Mais Populares'}
                  </div>
                  <span className="text-xs text-emerald-700 font-semibold bg-emerald-50 px-2.5 py-1 rounded-full border border-emerald-100">
                    {filteredProducts.length} produto(s) encontrado(s)
                  </span>
                </div>

                {filteredProducts.length === 0 ? (
                  <div className="bg-white rounded-2xl p-10 sm:p-12 text-center border border-gray-100 shadow-sm space-y-3">
                    <div className="w-16 h-16 bg-emerald-50 text-emerald-600 rounded-full flex items-center justify-center mx-auto font-bold text-xl">
                      🔍
                    </div>
                    <h3 className="font-bold text-gray-900 text-sm">Nenhum produto encontrado</h3>
                    <p className="text-xs text-gray-500 max-w-sm mx-auto">
                      Tente buscar por termos mais genéricos ou limpe os filtros aplicados.
                    </p>
                  </div>
                ) : (
                  <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-3 gap-3 sm:gap-4">
                    {filteredProducts.map((product) => (
                      <ProductCard key={product.id} product={product} />
                    ))}
                  </div>
                )}
              </div>
            </div>
          </>
        )}

        {/* 2. Meus Pedidos & Rastreamento */}
        {currentView === 'orders' && <OrdersView />}

        {/* 3. Central do Lojista */}
        {currentView === 'seller_center' && <SellerCenterView />}

        {/* 4. Central de Cupons & Moedas */}
        {currentView === 'coupons' && <CouponsView />}

        {/* 5. Favoritos & Radar de Preços Monitorados */}
        {currentView === 'favorites' && <FavoritesView />}

        {/* 6. Minha Conta & Perfil */}
        {currentView === 'profile' && <ProfileView />}

        {/* 6b. Meus Endereços de Entrega */}
        {currentView === 'addresses' && <AddressesView />}

        {/* 7. Login / Trocar de Conta */}
        {currentView === 'login' && <LoginPage />}
      </main>

      {/* Product Detail Modal */}
      <ProductDetailModal />

      {/* Cart Drawer */}
      <CartDrawer />

      {/* Checkout Modal (Pagamento Seguro & Escrow) */}
      <CheckoutModal />

      {/* Review Modal (Sistema de Avaliações Detalhado) */}
      <ReviewModal />

      {/* Real-time Integrated Chat Dock */}
      <IntegratedChat />

      {/* Mobile Bottom Navigation Bar */}
      <BottomNav />

      {/* BM Shop Footer with Trust Badges */}
      <footer className="bg-white border-t border-gray-200 mt-12 mb-16 md:mb-0 text-xs text-gray-600">
        {/* Trust features banner */}
        <div className="border-b border-gray-100 bg-gray-50/70">
          <div className="max-w-7xl mx-auto px-4 py-8 grid grid-cols-2 md:grid-cols-4 gap-6 text-center sm:text-left">
            <div className="flex flex-col sm:flex-row items-center gap-3">
              <div className="w-12 h-12 rounded-2xl bg-emerald-100 text-emerald-700 flex items-center justify-center shrink-0">
                <ShieldCheck className="w-6 h-6" />
              </div>
              <div>
                <h4 className="font-extrabold text-gray-900 text-xs">Garantia BM Shop</h4>
                <p className="text-[11px] text-gray-500">Seu dinheiro protegido em custódia até a entrega</p>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row items-center gap-3">
              <div className="w-12 h-12 rounded-2xl bg-blue-100 text-blue-700 flex items-center justify-center shrink-0">
                <Truck className="w-6 h-6" />
              </div>
              <div>
                <h4 className="font-extrabold text-gray-900 text-xs">Entregas em Brumadinho</h4>
                <p className="text-[11px] text-gray-500">Comércio integrado e cupons de frete grátis</p>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row items-center gap-3">
              <div className="w-12 h-12 rounded-2xl bg-teal-100 text-teal-700 flex items-center justify-center shrink-0">
                <RotateCcw className="w-6 h-6" />
              </div>
              <div>
                <h4 className="font-extrabold text-gray-900 text-xs">Troca Garantida</h4>
                <p className="text-[11px] text-gray-500">Até 30 dias para devolução de lojas oficiais</p>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row items-center gap-3">
              <div className="w-12 h-12 rounded-2xl bg-indigo-100 text-indigo-700 flex items-center justify-center shrink-0">
                <Headphones className="w-6 h-6" />
              </div>
              <div>
                <h4 className="font-extrabold text-gray-900 text-xs">Chat com Lojistas 24/7</h4>
                <p className="text-[11px] text-gray-500">Converse direto com vendedores e suporte local</p>
              </div>
            </div>
          </div>
        </div>

        {/* Copyright */}
        <div className="max-w-7xl mx-auto px-4 py-6 flex flex-wrap items-center justify-between gap-4 text-gray-400 text-[11px]">
          <div>
            © 2026 BM Shop - Brumadinho MarketPlace. Todos os direitos reservados.
          </div>
          <div className="flex items-center gap-4">
            <span className="hover:text-gray-600 cursor-pointer">Termos de Serviço</span>
            <span>•</span>
            <span className="hover:text-gray-600 cursor-pointer">Privacidade & Segurança</span>
            <span>•</span>
            <span className="hover:text-gray-600 cursor-pointer">Política de Reembolso</span>
          </div>
        </div>
      </footer>
    </div>
  );
};

const MainRouter: React.FC = () => {
  const { isAuthenticated, isAdmin, adminViewMode, currentView } = useMarketplace();

  // If logged out or navigated specifically to login page, show LoginPage
  if (!isAuthenticated || currentView === 'login') {
    return (
      <>
        <ToastContainer />
        <LoginPage />
      </>
    );
  }

  // If admin and in Master Dashboard mode, display the Admin Portal
  if (isAdmin && adminViewMode === 'admin_dashboard') {
    return (
      <>
        <ToastContainer />
        <AdminPortalView />
      </>
    );
  }

  // Display client marketplace with all restored screens and bottom navigation
  return <MarketplaceContent />;
};

export default function App() {
  return (
    <MarketplaceProvider>
      <MainRouter />
    </MarketplaceProvider>
  );
}
