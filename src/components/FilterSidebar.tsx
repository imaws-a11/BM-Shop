import React, { useState } from 'react';
import { useMarketplace } from '../context/MarketplaceContext';
import { Filter, Star, Truck, ShieldCheck, Zap, RotateCcw, ChevronDown, ChevronUp } from 'lucide-react';

export const FilterSidebar: React.FC = () => {
  const {
    selectedCategory,
    setSelectedCategory,
    selectedTag,
    setSelectedTag,
    sortBy,
    setSortBy,
    products,
    setSearchQuery,
  } = useMarketplace();

  const [isMobileOpen, setIsMobileOpen] = useState(false);

  const categories = [
    'Todos',
    'Eletrônicos',
    'Moda',
    'Casa & Decoração',
    'Games',
    'Beleza & Saúde',
    'Acessórios',
  ];

  const filterTags = [
    { label: 'Todos', value: 'Todos' },
    { label: 'Frete Grátis', value: 'Frete Grátis', icon: Truck },
    { label: 'BM Mall (Lojas Oficiais)', value: 'BM Mall', icon: ShieldCheck },
    { label: 'Ofertas Relâmpago', value: 'Ofertas Relâmpago', icon: Zap },
    { label: 'Vendedor Indicado', value: 'Vendedor Indicado' },
  ];

  const handleReset = () => {
    setSelectedCategory('Todos');
    setSelectedTag('Todos');
    setSortBy('relevance');
    setSearchQuery('');
  };

  const hasActiveFilters = selectedCategory !== 'Todos' || selectedTag !== 'Todos' || sortBy !== 'relevance';

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
      {/* Mobile Toggle Button */}
      <div className="lg:hidden p-3.5 flex items-center justify-between border-b border-gray-100 bg-gray-50/70">
        <button
          onClick={() => setIsMobileOpen(!isMobileOpen)}
          className="flex items-center gap-2 font-bold text-gray-800 text-xs cursor-pointer"
        >
          <Filter className="w-4 h-4 text-emerald-600" />
          <span>Filtros e Categorias</span>
          {hasActiveFilters && (
            <span className="w-2 h-2 rounded-full bg-blue-600 animate-pulse"></span>
          )}
        </button>

        <div className="flex items-center gap-2">
          {hasActiveFilters && (
            <button
              onClick={handleReset}
              className="text-[11px] text-gray-500 hover:text-emerald-700 font-semibold cursor-pointer"
            >
              Limpar
            </button>
          )}
          <button
            onClick={() => setIsMobileOpen(!isMobileOpen)}
            className="p-1 text-gray-500 hover:text-gray-800 cursor-pointer"
          >
            {isMobileOpen ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {/* Filter Body (Always visible on lg, collapsible on mobile) */}
      <div className={`p-4 sm:p-5 space-y-5 ${isMobileOpen ? 'block' : 'hidden lg:block'}`}>
        {/* Desktop Header with Reset */}
        <div className="hidden lg:flex items-center justify-between pb-3 border-b border-gray-100">
          <div className="flex items-center gap-2 font-bold text-gray-900 text-sm">
            <Filter className="w-4 h-4 text-emerald-600" />
            <span>Filtros de Busca</span>
          </div>
          <button
            onClick={handleReset}
            className="text-xs text-gray-500 hover:text-emerald-600 flex items-center gap-1 cursor-pointer transition-colors"
          >
            <RotateCcw className="w-3 h-3" />
            Limpar
          </button>
        </div>

        {/* Ordenar Por */}
        <div className="space-y-2">
          <label className="text-xs font-bold text-gray-700 uppercase tracking-wider block">
            Ordenar Por
          </label>
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value as any)}
            className="w-full bg-gray-50 border border-gray-200 text-gray-800 text-xs font-semibold rounded-xl px-3 py-2.5 focus:ring-2 focus:ring-emerald-400 focus:outline-none cursor-pointer"
          >
            <option value="relevance">Mais Relevantes</option>
            <option value="sales">Mais Vendidos (Populares)</option>
            <option value="price_asc">Menor Preço</option>
            <option value="price_desc">Maior Preço</option>
            <option value="rating">Melhor Avaliação</option>
          </select>
        </div>

        {/* Categorias */}
        <div className="space-y-2">
          <label className="text-xs font-bold text-gray-700 uppercase tracking-wider block">
            Categorias
          </label>
          <div className="space-y-1">
            {categories.map((cat) => {
              const count = cat === 'Todos' ? products.length : products.filter((p) => p.category === cat).length;
              const isSelected = selectedCategory === cat;

              return (
                <button
                  key={cat}
                  onClick={() => {
                    setSelectedCategory(cat);
                    setIsMobileOpen(false);
                  }}
                  className={`w-full text-left text-xs px-2.5 py-1.5 rounded-lg flex items-center justify-between transition-colors cursor-pointer ${
                    isSelected
                      ? 'bg-emerald-50 font-bold text-emerald-800 border-l-2 border-emerald-600 pl-2'
                      : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
                  }`}
                >
                  <span>{cat}</span>
                  <span className="text-[11px] text-gray-400">({count})</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Tags & Selos de Confiança */}
        <div className="space-y-2 pt-2 border-t border-gray-100">
          <label className="text-xs font-bold text-gray-700 uppercase tracking-wider block">
            Benefícios & Selos
          </label>
          <div className="flex flex-col gap-1.5">
            {filterTags.map((item) => {
              const Icon = item.icon;
              const isSelected = selectedTag === item.value;

              return (
                <button
                  key={item.value}
                  onClick={() => {
                    setSelectedTag(item.value);
                    setIsMobileOpen(false);
                  }}
                  className={`text-left text-xs px-2.5 py-2 rounded-xl flex items-center gap-2 transition-all cursor-pointer ${
                    isSelected
                      ? 'bg-emerald-600 text-white font-bold shadow-sm'
                      : 'text-gray-700 hover:bg-gray-50 border border-transparent'
                  }`}
                >
                  {Icon && <Icon className="w-3.5 h-3.5" />}
                  <span>{item.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Garantia BM Shop Info Box */}
        <div className="p-3 bg-gradient-to-br from-emerald-50 to-blue-50 rounded-xl border border-emerald-200/60 text-xs space-y-1.5">
          <div className="flex items-center gap-1.5 font-bold text-emerald-800">
            <ShieldCheck className="w-4 h-4 text-emerald-600" />
            <span>Garantia BM Shop</span>
          </div>
          <p className="text-[11px] text-gray-600 leading-relaxed">
            Receba seu pedido exatamente como no anúncio ou seu dinheiro de volta 100% garantido em Brumadinho.
          </p>
        </div>
      </div>
    </div>
  );
};
