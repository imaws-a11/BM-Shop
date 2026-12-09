import React, { useState } from 'react';
import { useMarketplace } from '../context/MarketplaceContext';
import { ADMIN_EMAIL } from '../data/mockData';
import {
  ShoppingBag,
  ShieldCheck,
  Lock,
  Mail,
  User,
  Eye,
  EyeOff,
  Sparkles,
  ArrowRight,
  ArrowLeft,
  Truck,
  CheckCircle2,
  AlertCircle,
  MapPin,
  Store,
} from 'lucide-react';

export const LoginPage: React.FC = () => {
  const { login, setCurrentView } = useMarketplace();

  // Mode: 'login' | 'register'
  const [authMode, setAuthMode] = useState<'login' | 'register'>('login');

  // Form fields
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');
  const [rememberMe, setRememberMe] = useState(true);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage('');

    if (!email.trim()) {
      setErrorMessage('Por favor, informe seu endereço de e-mail.');
      return;
    }

    if (!password.trim()) {
      setErrorMessage('Por favor, informe sua senha.');
      return;
    }

    const result = login(email, password, name);
    if (!result.success && result.error) {
      setErrorMessage(result.error);
    }
  };

  // Quick 1-click test helpers (No tabs required - directly signs in with the respective credentials)
  const handleQuickAdminLogin = () => {
    setEmail(ADMIN_EMAIL);
    setPassword('admin123');
    login(ADMIN_EMAIL, 'admin123', 'Carmen Helena');
  };

  const handleQuickCustomerLogin = () => {
    setEmail('lucas.silva@email.com');
    setPassword('cliente123');
    login('lucas.silva@email.com', 'cliente123', 'Lucas Silva');
  };

  const isDetectedAdmin = email.trim().toLowerCase() === ADMIN_EMAIL.toLowerCase();

  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-b from-[#f0fdf4] via-[#f8fafc] to-white text-gray-900">
      {/* Top Header */}
      <header className="bg-white border-b border-gray-200 py-3.5 px-4 sm:px-8 shadow-xs">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-emerald-600 to-teal-700 text-white flex items-center justify-center shadow-md shadow-emerald-600/20">
              <ShoppingBag className="w-6 h-6 fill-current" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-2xl font-black text-emerald-700 tracking-tight">BM Shop</span>
                <span className="text-xs font-bold uppercase tracking-wider text-blue-700 bg-blue-50 border border-blue-200 px-2 py-0.5 rounded-full">
                  Brumadinho
                </span>
              </div>
              <p className="text-[11px] text-gray-500 font-medium">Brumadinho MarketPlace</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <button
              onClick={() => setCurrentView('marketplace')}
              className="text-xs font-bold text-emerald-800 hover:text-emerald-950 bg-emerald-100 hover:bg-emerald-200 px-3 py-1.5 rounded-xl transition-colors cursor-pointer flex items-center gap-1.5"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Voltar para a Loja</span>
            </button>
            <div className="hidden sm:flex items-center gap-2 text-xs text-gray-600">
              <ShieldCheck className="w-4 h-4 text-emerald-600" />
              <span>Ambiente Seguro • MG</span>
            </div>
          </div>
        </div>
      </header>

      {/* Main Login Body */}
      <div className="flex-1 flex items-center justify-center p-4 sm:p-6 lg:p-8">
        <div className="w-full max-w-5xl grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          
          {/* Left Hero Brand Column */}
          <div className="hidden lg:flex lg:col-span-6 flex-col justify-center space-y-6 pr-4">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-100 text-emerald-800 text-xs font-bold w-fit border border-emerald-200">
              <Sparkles className="w-3.5 h-3.5 text-emerald-600" />
              O Marketplace Oficial de Brumadinho e Região
            </div>

            <h1 className="text-3xl sm:text-4xl font-black text-gray-900 tracking-tight leading-tight">
              Conectando compradores, lojistas e serviços em <span className="text-emerald-600">Brumadinho</span>
            </h1>

            <p className="text-sm text-gray-600 leading-relaxed">
              Descubra ofertas exclusivas no <strong>BM Shop</strong>. Converse diretamente com comerciantes locais no chat em tempo real, use cupons de desconto e conte com a garantia de compra segura.
            </p>

            {/* Benefit Highlights */}
            <div className="space-y-3 pt-2">
              <div className="flex items-start gap-3 bg-white p-3.5 rounded-xl border border-emerald-100 shadow-xs">
                <div className="w-9 h-9 rounded-lg bg-emerald-50 text-emerald-600 flex items-center justify-center shrink-0 border border-emerald-100">
                  <ShieldCheck className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-bold text-xs text-gray-900">Garantia BM Shop 100% Protegida</h4>
                  <p className="text-[11px] text-gray-500">
                    O pagamento fica protegido em custódia até você confirmar o recebimento do produto.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3 bg-white p-3.5 rounded-xl border border-blue-100 shadow-xs">
                <div className="w-9 h-9 rounded-lg bg-blue-50 text-blue-600 flex items-center justify-center shrink-0 border border-blue-100">
                  <Truck className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-bold text-xs text-gray-900">Entregas Rápidas e Frete Promocional</h4>
                  <p className="text-[11px] text-gray-500">
                    Comércio integrado em Brumadinho com entregas ágeis e cupons de frete grátis diários.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3 bg-white p-3.5 rounded-xl border border-slate-200 shadow-xs">
                <div className="w-9 h-9 rounded-lg bg-slate-100 text-slate-700 flex items-center justify-center shrink-0">
                  <Store className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-bold text-xs text-gray-900">Acesso Unificado para Clientes e Gestão</h4>
                  <p className="text-[11px] text-gray-500">
                    Faça login com seu e-mail. Acesso administrativo master para <strong>{ADMIN_EMAIL}</strong>.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Card: Unified Authentication Form (NO TABS) */}
          <div className="lg:col-span-6">
            <div className="bg-white rounded-2xl shadow-xl border border-gray-200 overflow-hidden">
              
              {/* Header of Form */}
              <div className="p-6 sm:p-7 border-b border-gray-100 bg-gradient-to-r from-emerald-50/60 to-blue-50/40">
                <div className="flex items-center justify-between">
                  <div>
                    <h2 className="text-xl font-extrabold text-gray-900 flex items-center gap-2">
                      <ShoppingBag className="w-5 h-5 text-emerald-600" />
                      {authMode === 'login' ? 'Entrar no BM Shop' : 'Criar Nova Conta'}
                    </h2>
                    <p className="text-xs text-gray-500 mt-1">
                      Brumadinho MarketPlace • Acesso para clientes e administração
                    </p>
                  </div>
                  <div className="text-right">
                    <button
                      type="button"
                      onClick={() => {
                        setAuthMode(authMode === 'login' ? 'register' : 'login');
                        setErrorMessage('');
                      }}
                      className="text-xs font-bold text-blue-600 hover:text-blue-800 hover:underline cursor-pointer"
                    >
                      {authMode === 'login' ? 'Criar conta' : 'Já sou cliente'}
                    </button>
                  </div>
                </div>
              </div>

              {/* Form Body */}
              <div className="p-6 sm:p-8 space-y-5">
                
                {/* Admin Identification Banner if detected */}
                {isDetectedAdmin && (
                  <div className="p-3.5 bg-slate-900 text-white rounded-xl text-xs space-y-1 shadow-md border border-slate-800 animate-in fade-in">
                    <div className="flex items-center justify-between">
                      <span className="font-bold flex items-center gap-1.5 text-emerald-400">
                        <ShieldCheck className="w-4 h-4 text-emerald-400" /> Conta Administradora Master
                      </span>
                      <span className="text-[10px] bg-emerald-500/20 text-emerald-300 font-bold px-2 py-0.5 rounded-full border border-emerald-500/30">
                        Painel Executivo BM Shop
                      </span>
                    </div>
                    <p className="text-slate-300 text-[11px] leading-relaxed">
                      Ao entrar, você será direcionada automaticamente para o painel de controle e monitoramento do marketplace.
                    </p>
                  </div>
                )}

                {/* Error Banner */}
                {errorMessage && (
                  <div className="p-3 bg-red-50 border border-red-200 text-red-700 text-xs rounded-xl flex items-start gap-2 animate-in fade-in">
                    <AlertCircle className="w-4 h-4 shrink-0 text-red-500 mt-0.5" />
                    <div className="leading-snug">{errorMessage}</div>
                  </div>
                )}

                {/* Main Form */}
                <form onSubmit={handleSubmit} className="space-y-4">
                  {/* Name field when registering */}
                  {authMode === 'register' && (
                    <div>
                      <label className="block text-xs font-bold text-gray-700 mb-1">Seu Nome Completo</label>
                      <div className="relative">
                        <input
                          type="text"
                          required
                          placeholder="Ex: Lucas Silva"
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                          className="w-full bg-gray-50 border border-gray-300 focus:bg-white focus:border-emerald-600 focus:ring-2 focus:ring-emerald-200 rounded-xl px-3.5 py-2.5 pl-10 text-sm outline-none transition-all"
                        />
                        <User className="w-4 h-4 text-gray-400 absolute left-3.5 top-3" />
                      </div>
                    </div>
                  )}

                  {/* Email field */}
                  <div>
                    <div className="flex items-center justify-between mb-1">
                      <label className="block text-xs font-bold text-gray-700">
                        E-mail ou Usuário
                      </label>
                      <span className="text-[11px] text-gray-500">
                        Ex: seu-email@exemplo.com
                      </span>
                    </div>
                    <div className="relative">
                      <input
                        type="email"
                        required
                        id="input-login-email"
                        placeholder="Digite seu e-mail"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="w-full bg-gray-50 border border-gray-300 focus:bg-white focus:border-emerald-600 focus:ring-2 focus:ring-emerald-200 rounded-xl px-3.5 py-2.5 pl-10 text-sm outline-none transition-all"
                      />
                      <Mail className="w-4 h-4 text-gray-400 absolute left-3.5 top-3" />
                    </div>
                  </div>

                  {/* Password field */}
                  <div>
                    <div className="flex items-center justify-between mb-1">
                      <label className="block text-xs font-bold text-gray-700">Senha de Acesso</label>
                      <span className="text-[11px] text-blue-600 hover:text-blue-700 cursor-pointer">
                        Esqueceu a senha?
                      </span>
                    </div>
                    <div className="relative">
                      <input
                        type={showPassword ? 'text' : 'password'}
                        required
                        id="input-login-password"
                        placeholder="••••••••"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        className="w-full bg-gray-50 border border-gray-300 focus:bg-white focus:border-emerald-600 focus:ring-2 focus:ring-emerald-200 rounded-xl px-3.5 py-2.5 pl-10 pr-10 text-sm outline-none transition-all"
                      />
                      <Lock className="w-4 h-4 text-gray-400 absolute left-3.5 top-3" />
                      <button
                        type="button"
                        onClick={() => setShowPassword(!showPassword)}
                        className="absolute right-3.5 top-3 text-gray-400 hover:text-gray-600 cursor-pointer"
                      >
                        {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                      </button>
                    </div>
                  </div>

                  {/* Remember Me */}
                  <div className="flex items-center justify-between text-xs text-gray-600 pt-1">
                    <label className="flex items-center gap-2 cursor-pointer select-none">
                      <input
                        type="checkbox"
                        checked={rememberMe}
                        onChange={(e) => setRememberMe(e.target.checked)}
                        className="rounded border-gray-300 text-emerald-600 focus:ring-emerald-600"
                      />
                      <span>Lembrar meus dados neste dispositivo</span>
                    </label>
                  </div>

                  {/* Submit Button */}
                  <button
                    type="submit"
                    id="btn-login-submit"
                    className="w-full py-3 px-4 rounded-xl font-bold text-sm text-white bg-emerald-600 hover:bg-emerald-700 shadow-md shadow-emerald-600/25 flex items-center justify-center gap-2 transition-all cursor-pointer transform active:scale-[0.99]"
                  >
                    <span>
                      {authMode === 'register'
                        ? 'Cadastrar e Acessar o BM Shop'
                        : isDetectedAdmin
                        ? 'Entrar no Painel Master Administrativo'
                        : 'Entrar no BM Shop'}
                    </span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </form>

                {/* Quick 1-Click Access for Demonstrations */}
                <div className="pt-3 border-t border-gray-100 space-y-2.5">
                  <div className="text-[11px] font-bold text-gray-400 uppercase tracking-wider text-center">
                    Acesso Rápido de Teste (1 Clique)
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {/* Customer Shortcut (Verde principal) */}
                    <button
                      type="button"
                      id="btn-quick-customer-login"
                      onClick={handleQuickCustomerLogin}
                      className="p-3 rounded-xl border border-emerald-200 hover:border-emerald-400 bg-emerald-50/80 hover:bg-emerald-100/80 text-left transition-all cursor-pointer group shadow-2xs"
                    >
                      <div className="flex items-center justify-between mb-0.5">
                        <span className="text-xs font-bold text-emerald-800 flex items-center gap-1.5">
                          <User className="w-3.5 h-3.5 text-emerald-600" />
                          Cliente Comprador
                        </span>
                        <span className="text-[9px] bg-emerald-600 text-white font-bold px-1.5 py-0.5 rounded">
                          Lucas Silva
                        </span>
                      </div>
                      <div className="text-[11px] text-gray-600 truncate font-mono">
                        lucas.silva@email.com
                      </div>
                    </button>

                    {/* Admin Shortcut (Azul secundário) */}
                    <button
                      type="button"
                      id="btn-quick-admin-login"
                      onClick={handleQuickAdminLogin}
                      className="p-3 rounded-xl border border-blue-200 hover:border-blue-400 bg-blue-50/80 hover:bg-blue-100/80 text-left transition-all cursor-pointer group shadow-2xs"
                    >
                      <div className="flex items-center justify-between mb-0.5">
                        <span className="text-xs font-bold text-blue-900 flex items-center gap-1.5">
                          <ShieldCheck className="w-3.5 h-3.5 text-blue-600" />
                          Admin Master
                        </span>
                        <span className="text-[9px] bg-blue-600 text-white font-bold px-1.5 py-0.5 rounded">
                          Carmen Helena
                        </span>
                      </div>
                      <div className="text-[11px] text-gray-600 truncate font-mono">
                        {ADMIN_EMAIL}
                      </div>
                    </button>
                  </div>
                </div>

                {/* Footer Security Badges */}
                <div className="pt-2 flex items-center justify-center gap-4 text-[11px] text-gray-400">
                  <span className="flex items-center gap-1 text-emerald-700">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" /> Criptografia SSL
                  </span>
                  <span>•</span>
                  <span className="flex items-center gap-1 text-blue-700">
                    <MapPin className="w-3.5 h-3.5 text-blue-600" /> Brumadinho - MG
                  </span>
                  <span>•</span>
                  <span className="flex items-center gap-1 text-emerald-700">
                    <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" /> Garantia BM Shop
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
