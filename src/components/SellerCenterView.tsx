import React, { useState } from 'react';
import { useMarketplace } from '../context/MarketplaceContext';
import {
  Store,
  Plus,
  Package,
  DollarSign,
  TrendingUp,
  Star,
  MessageCircle,
  Trash2,
  CheckCircle2,
  Truck,
  Image as ImageIcon,
  Sparkles,
  Pencil,
} from 'lucide-react';
import { formatBRL } from '../utils/formatters';
import { Product } from '../types';

export const SellerCenterView: React.FC = () => {
  const {
    products,
    addProduct,
    updateProduct,
    orders,
    setIsChatOpen,
    setCurrentView,
    setSelectedProduct,
    showToast,
  } = useMarketplace();

  const [showAddProductForm, setShowAddProductForm] = useState(false);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);

  // Form state
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState('Eletrônicos');
  const [price, setPrice] = useState('');
  const [originalPrice, setOriginalPrice] = useState('');
  const [stock, setStock] = useState('50');
  const [imageUrl, setImageUrl] = useState('https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=800&auto=format&fit=crop&q=80');
  const [description, setDescription] = useState('');
  const [freeShipping, setFreeShipping] = useState(true);
  const [variationName, setVariationName] = useState('Cor');
  const [variationOptions, setVariationOptions] = useState('Preto, Branco, Grafite');

  const sellerProducts = products;
  const totalRevenue = orders.reduce((acc, o) => acc + o.totalPaid, 0);
  const pendingOrders = orders.filter((o) => o.status === 'paid' || o.status === 'preparing').length;

  const handleStartEdit = (p: Product) => {
    setEditingProduct(p);
    setTitle(p.title);
    setCategory(p.category || 'Eletrônicos');
    setPrice(p.price.toFixed(2).replace('.', ','));
    setOriginalPrice(p.originalPrice ? p.originalPrice.toFixed(2).replace('.', ',') : '');
    setStock(String(p.stock ?? 20));
    setImageUrl(
      p.images?.[0] && p.images[0].trim() !== ''
        ? p.images[0]
        : 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=800&auto=format&fit=crop&q=80'
    );
    setDescription(p.description || '');
    setFreeShipping(Boolean(p.freeShipping));
    if (p.variations) {
      setVariationName(p.variations.name);
      setVariationOptions(p.variations.options.map((o) => o.name).join(', '));
    } else {
      setVariationName('Cor');
      setVariationOptions('');
    }
    setShowAddProductForm(true);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const resetSellerForm = () => {
    setEditingProduct(null);
    setTitle('');
    setCategory('Eletrônicos');
    setPrice('');
    setOriginalPrice('');
    setStock('50');
    setImageUrl('https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=800&auto=format&fit=crop&q=80');
    setDescription('');
    setFreeShipping(true);
    setVariationName('Cor');
    setVariationOptions('Preto, Branco, Grafite');
  };

  const handleCreateProduct = (e: React.FormEvent) => {
    e.preventDefault();
    const priceNum = parseFloat(price.replace(',', '.'));
    const origPriceNum = originalPrice ? parseFloat(originalPrice.replace(',', '.')) : priceNum * 1.4;
    const stockNum = Math.max(0, parseInt(stock, 10) || 0);

    if (isNaN(priceNum) || priceNum <= 0) {
      showToast('Por favor, digite um preço válido', 'warning');
      return;
    }

    const discountPct = origPriceNum > priceNum ? Math.round(((origPriceNum - priceNum) / origPriceNum) * 100) : 0;

    const parsedVariations = variationOptions
      .split(',')
      .map((opt, i) => ({
        id: `var_${Date.now()}_${i}`,
        name: opt.trim(),
        stock: Math.floor(stockNum / (variationOptions.split(',').length || 1)),
      }))
      .filter((v) => v.name.length > 0);

    const safeImg =
      imageUrl && imageUrl.trim() !== ''
        ? imageUrl.trim()
        : 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=800&auto=format&fit=crop&q=80';

    if (editingProduct) {
      updateProduct(editingProduct.id, {
        title: title.trim(),
        category,
        price: priceNum,
        originalPrice: origPriceNum,
        discountPercentage: discountPct,
        stock: stockNum,
        freeShipping,
        images: [safeImg, ...(editingProduct.images?.slice(1) || [])],
        description: description.trim() || editingProduct.description,
        variations:
          parsedVariations.length > 0
            ? {
                name: variationName,
                options: parsedVariations,
              }
            : undefined,
        installments: {
          count: 3,
          value: Number((priceNum / 3).toFixed(2)),
          interestFree: true,
        },
      });
    } else {
      addProduct({
        title: title.trim(),
        category,
        price: priceNum,
        originalPrice: origPriceNum,
        discountPercentage: discountPct,
        stock: stockNum,
        freeShipping,
        images: [safeImg],
        description: description.trim() || 'Produto original com envio rápido e garantia total BM Shop em Brumadinho.',
        specifications: {
          'Garantia': '90 dias direto com o vendedor',
          'Envio': 'Envio Imediato em até 24h',
          'Condição': 'Novo / Lacrado',
        },
        tags: ['Lançamento', freeShipping ? 'Frete Grátis' : 'Envio 24h'],
        variations:
          parsedVariations.length > 0
            ? {
                name: variationName,
                options: parsedVariations,
              }
            : undefined,
        installments: {
          count: 3,
          value: priceNum / 3,
          interestFree: true,
        },
      });
    }

    resetSellerForm();
    setShowAddProductForm(false);
  };

  return (
    <div className="max-w-5xl mx-auto space-y-6">
      {/* Top Banner */}
      <div className="bg-gradient-to-r from-gray-900 via-gray-800 to-gray-900 text-white rounded-2xl p-6 shadow-xl flex flex-wrap items-center justify-between gap-4 border border-gray-800">
        <div className="flex items-center gap-4">
          <div className="w-14 h-14 bg-gradient-to-tr from-emerald-600 to-teal-700 rounded-2xl flex items-center justify-center shadow-lg">
            <Store className="w-7 h-7 text-white" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-xl font-black">Central do Lojista BM Shop</h1>
              <span className="bg-blue-600 text-white text-[10px] font-extrabold px-2 py-0.5 rounded-full uppercase tracking-wider">
                Brumadinho
              </span>
            </div>
            <p className="text-xs text-gray-300 mt-1">
              Gerencie seus produtos anunciados, pedidos a despachar e atenda clientes no chat
            </p>
          </div>
        </div>

        <button
          onClick={() => {
            if (showAddProductForm) {
              setShowAddProductForm(false);
              resetSellerForm();
            } else {
              resetSellerForm();
              setShowAddProductForm(true);
            }
          }}
          className="bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold text-xs px-5 py-3 rounded-xl shadow-lg shadow-emerald-600/25 flex items-center gap-2 transition-all cursor-pointer transform hover:-translate-y-0.5 active:translate-y-0"
        >
          <Plus className="w-4 h-4" />
          <span>{showAddProductForm ? 'Fechar Formulário' : 'Cadastrar Novo Anúncio'}</span>
        </button>
      </div>

      {/* Metrics Row */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4">
        <div className="bg-white p-4 rounded-2xl border border-gray-100 shadow-sm space-y-1">
          <div className="flex items-center justify-between text-gray-400 text-xs">
            <span>Faturamento Bruto</span>
            <DollarSign className="w-4 h-4 text-emerald-500" />
          </div>
          <div className="text-lg sm:text-xl font-black text-gray-900">{formatBRL(totalRevenue)}</div>
          <div className="text-[10px] text-emerald-600 font-semibold flex items-center gap-1">
            <TrendingUp className="w-3 h-3" /> 100% Protegido em Escrow
          </div>
        </div>

        <div className="bg-white p-4 rounded-2xl border border-gray-100 shadow-sm space-y-1">
          <div className="flex items-center justify-between text-gray-400 text-xs">
            <span>Pedidos a Despachar</span>
            <Package className="w-4 h-4 text-blue-600" />
          </div>
          <div className="text-lg sm:text-xl font-black text-gray-900">{pendingOrders}</div>
          <div className="text-[10px] text-blue-600 font-semibold">Envio em 24h</div>
        </div>

        <div className="bg-white p-4 rounded-2xl border border-gray-100 shadow-sm space-y-1">
          <div className="flex items-center justify-between text-gray-400 text-xs">
            <span>Reputação da Loja</span>
            <Star className="w-4 h-4 text-amber-500 fill-amber-500" />
          </div>
          <div className="text-lg sm:text-xl font-black text-gray-900">4.9 / 5.0</div>
          <div className="text-[10px] text-gray-500 font-medium">Lojista Indicado BM</div>
        </div>

        <div className="bg-white p-4 rounded-2xl border border-gray-100 shadow-sm space-y-1">
          <div className="flex items-center justify-between text-gray-400 text-xs">
            <span>Taxa de Resposta</span>
            <MessageCircle className="w-4 h-4 text-emerald-500" />
          </div>
          <div className="text-lg sm:text-xl font-black text-gray-900">99%</div>
          <div className="text-[10px] text-emerald-600 font-semibold">Responde em minutos</div>
        </div>
      </div>

      {/* Add / Edit Product Form Drawer */}
      {showAddProductForm && (
        <div className="bg-white rounded-3xl p-6 shadow-xl border border-emerald-200 space-y-5 animate-in slide-in-from-top-3 duration-200">
          <div className="flex items-center justify-between pb-3 border-b border-gray-100">
            <h3 className="font-extrabold text-base text-gray-900 flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-emerald-600" />
              <span>{editingProduct ? 'Editar Produto Anunciado' : 'Cadastrar Novo Produto no Marketplace'}</span>
            </h3>
            <button
              type="button"
              onClick={() => {
                setShowAddProductForm(false);
                resetSellerForm();
              }}
              className="text-xs text-gray-500 hover:text-gray-700 cursor-pointer"
            >
              Cancelar
            </button>
          </div>

          <form onSubmit={handleCreateProduct} className="space-y-4">
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-gray-700 uppercase tracking-wider block">
                Título do Anúncio *
              </label>
              <input
                type="text"
                placeholder="Ex: Teclado Sem Fio Ergonômico Bluetooth Recarregável para PC e Tablet"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                className="w-full bg-gray-50 border border-gray-200 rounded-xl px-3.5 py-2.5 text-xs text-gray-900 focus:outline-none focus:ring-2 focus:ring-emerald-400"
                required
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div>
                <label className="text-xs font-bold text-gray-700 uppercase tracking-wider block mb-1">
                  Categoria *
                </label>
                <select
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                  className="w-full bg-gray-50 border border-gray-200 rounded-xl px-3 py-2 text-xs text-gray-800 font-semibold focus:outline-none focus:ring-2 focus:ring-emerald-400"
                >
                  {[
                    'Eletrônicos',
                    'Moda',
                    'Casa & Decoração',
                    'Games',
                    'Beleza & Saúde',
                    'Acessórios',
                    ...(category &&
                    !['Eletrônicos', 'Moda', 'Casa & Decoração', 'Games', 'Beleza & Saúde', 'Acessórios'].includes(category)
                      ? [category]
                      : []),
                  ].map((cat) => (
                    <option key={cat} value={cat}>
                      {cat}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="text-xs font-bold text-gray-700 uppercase tracking-wider block mb-1">
                  Preço de Venda (R$) *
                </label>
                <input
                  type="text"
                  placeholder="Ex: 59,90"
                  value={price}
                  onChange={(e) => setPrice(e.target.value)}
                  className="w-full bg-gray-50 border border-gray-200 rounded-xl px-3 py-2 text-xs font-bold text-gray-900 focus:outline-none focus:ring-2 focus:ring-emerald-400"
                  required
                />
              </div>

              <div>
                <label className="text-xs font-bold text-gray-700 uppercase tracking-wider block mb-1">
                  Estoque Inicial *
                </label>
                <input
                  type="number"
                  placeholder="50"
                  value={stock}
                  onChange={(e) => setStock(e.target.value)}
                  className="w-full bg-gray-50 border border-gray-200 rounded-xl px-3 py-2 text-xs font-bold text-gray-900 focus:outline-none focus:ring-2 focus:ring-emerald-400"
                  required
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="text-xs font-bold text-gray-700 uppercase tracking-wider block mb-1">
                  URL da Imagem de Capa
                </label>
                <input
                  type="url"
                  value={imageUrl}
                  onChange={(e) => setImageUrl(e.target.value)}
                  className="w-full bg-gray-50 border border-gray-200 rounded-xl px-3 py-2 text-xs text-gray-900 focus:outline-none focus:ring-2 focus:ring-emerald-400"
                  required
                />
              </div>

              <div>
                <label className="text-xs font-bold text-gray-700 uppercase tracking-wider block mb-1">
                  Variações (separadas por vírgula)
                </label>
                <input
                  type="text"
                  placeholder="Ex: Preto, Branco, Azul"
                  value={variationOptions}
                  onChange={(e) => setVariationOptions(e.target.value)}
                  className="w-full bg-gray-50 border border-gray-200 rounded-xl px-3 py-2 text-xs text-gray-900 focus:outline-none focus:ring-2 focus:ring-emerald-400"
                />
              </div>
            </div>

            <div>
              <label className="text-xs font-bold text-gray-700 uppercase tracking-wider block mb-1">
                Descrição do Produto
              </label>
              <textarea
                rows={3}
                placeholder="Detalhes técnicos, benefícios e diferenciais do seu item..."
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                className="w-full bg-gray-50 border border-gray-200 rounded-xl p-3 text-xs text-gray-900 focus:outline-none focus:ring-2 focus:ring-emerald-400"
              />
            </div>

            <div className="flex items-center gap-2 pt-1">
              <input
                type="checkbox"
                id="freeShipCheck"
                checked={freeShipping}
                onChange={(e) => setFreeShipping(e.target.checked)}
                className="w-4 h-4 rounded text-emerald-600 focus:ring-emerald-400"
              />
              <label htmlFor="freeShipCheck" className="text-xs font-bold text-gray-800 cursor-pointer">
                Oferecer Frete Grátis aos compradores (Aumenta vendas em até 40%)
              </label>
            </div>

            <div className="pt-2">
              <button
                type="submit"
                className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold text-xs py-3.5 rounded-xl shadow-lg shadow-emerald-600/25 transition-all cursor-pointer"
              >
                {editingProduct ? 'Salvar Alterações do Produto' : 'Publicar Anúncio Agora'}
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Listed Products in Marketplace */}
      <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100 space-y-4">
        <div className="flex items-center justify-between pb-3 border-b border-gray-100">
          <h3 className="font-extrabold text-sm text-gray-900">
            Produtos Anunciados na Plataforma ({sellerProducts.length})
          </h3>
          <span className="text-xs text-gray-500">Visualização de Estoque Ativo</span>
        </div>

        <div className="divide-y divide-gray-100">
          {sellerProducts.map((p) => (
            <div key={p.id} className="py-3 flex items-center justify-between gap-4">
              <div className="flex items-center gap-3 min-w-0">
                <img
                  src={
                    p.images?.[0] && p.images[0].trim() !== ''
                      ? p.images[0]
                      : 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=800&auto=format&fit=crop&q=80'
                  }
                  alt={p.title}
                  onClick={() => setSelectedProduct(p)}
                  className="w-12 h-12 rounded-xl object-cover border cursor-pointer hover:opacity-90 shrink-0"
                />
                <div className="min-w-0">
                  <h4
                    onClick={() => setSelectedProduct(p)}
                    className="text-xs font-semibold text-gray-900 truncate hover:text-emerald-700 cursor-pointer"
                  >
                    {p.title}
                  </h4>
                  <div className="text-[11px] text-gray-400 flex items-center gap-2">
                    <span>{p.category}</span>
                    <span>•</span>
                    <span className="text-emerald-600 font-medium">{p.stock} em estoque</span>
                    <span>•</span>
                    <span>{p.salesCount} vendas</span>
                  </div>
                </div>
              </div>

              <div className="text-right shrink-0 space-y-1">
                <div className="font-extrabold text-xs text-emerald-700">{formatBRL(p.price)}</div>
                <div className="flex items-center justify-end gap-2">
                  <button
                    type="button"
                    onClick={() => handleStartEdit(p)}
                    className="text-[11px] text-emerald-700 hover:text-emerald-800 bg-emerald-50 hover:bg-emerald-100 px-2 py-0.5 rounded-lg font-bold inline-flex items-center gap-1 cursor-pointer transition-colors"
                  >
                    <Pencil className="w-3 h-3" />
                    <span>Editar</span>
                  </button>
                  <button
                    onClick={() => setSelectedProduct(p)}
                    className="text-[11px] text-gray-500 hover:text-emerald-700 underline font-medium cursor-pointer"
                  >
                    Ver no Site
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
