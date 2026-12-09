import React from 'react';
import { useMarketplace } from '../context/MarketplaceContext';
import {
  Laptop,
  Shirt,
  Home,
  Gamepad2,
  Sparkles,
  Watch,
  LayoutGrid,
} from 'lucide-react';

export const CategoryNav: React.FC = () => {
  const { selectedCategory, setSelectedCategory, setSelectedProduct } = useMarketplace();

  const categories = [
    { name: 'Todos', icon: LayoutGrid },
    { name: 'Eletrônicos', icon: Laptop },
    { name: 'Moda', icon: Shirt },
    { name: 'Casa & Decoração', icon: Home },
    { name: 'Games', icon: Gamepad2 },
    { name: 'Beleza & Saúde', icon: Sparkles },
    { name: 'Acessórios', icon: Watch },
  ];

  return (
    <div className="bg-white rounded-2xl p-4 shadow-sm border border-gray-100">
      <div className="flex items-center justify-between mb-3">
        <h3 className="text-sm font-bold uppercase tracking-wider text-gray-700">Categorias em Destaque</h3>
        <span className="text-xs text-blue-600 font-semibold cursor-pointer hover:underline">
          Ver todas
        </span>
      </div>

      <div className="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-none">
        {categories.map((cat) => {
          const Icon = cat.icon;
          const isSelected = selectedCategory === cat.name;

          return (
            <button
              key={cat.name}
              onClick={() => {
                setSelectedCategory(cat.name);
                setSelectedProduct(null);
              }}
              className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-semibold whitespace-nowrap transition-all cursor-pointer ${
                isSelected
                  ? 'bg-emerald-600 text-white shadow-md shadow-emerald-600/20'
                  : 'bg-gray-50 text-gray-700 hover:bg-emerald-50 hover:text-emerald-700 border border-gray-100'
              }`}
            >
              <Icon className="w-4 h-4" />
              <span>{cat.name}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
};
