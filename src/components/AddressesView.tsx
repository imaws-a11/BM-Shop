import React, { useState } from 'react';
import { useMarketplace } from '../context/MarketplaceContext';
import { ShippingAddress } from '../types';
import {
  MapPin,
  Plus,
  Pencil,
  Trash2,
  CheckCircle2,
  ArrowLeft,
  Phone,
  User,
  Home,
  Check,
  X,
  Sparkles,
} from 'lucide-react';

const BRAZILIAN_STATES = [
  'AC', 'AL', 'AP', 'AM', 'BA', 'CE', 'DF', 'ES', 'GO',
  'MA', 'MT', 'MS', 'MG', 'PA', 'PB', 'PR', 'PE', 'PI',
  'RJ', 'RN', 'RS', 'RO', 'RR', 'SC', 'SP', 'SE', 'TO',
];

function formatZipCode(value: string): string {
  const digits = value.replace(/\D/g, '').slice(0, 8);
  if (digits.length > 5) {
    return `${digits.slice(0, 5)}-${digits.slice(5)}`;
  }
  return digits;
}

function formatPhone(value: string): string {
  const digits = value.replace(/\D/g, '').slice(0, 11);
  if (digits.length <= 2) return digits;
  if (digits.length <= 6) return `(${digits.slice(0, 2)}) ${digits.slice(2)}`;
  if (digits.length <= 10) return `(${digits.slice(0, 2)}) ${digits.slice(2, 6)}-${digits.slice(6)}`;
  return `(${digits.slice(0, 2)}) ${digits.slice(2, 7)}-${digits.slice(7)}`;
}

interface AddressFormProps {
  initialData?: Partial<ShippingAddress>;
  submitLabel?: string;
  onSave: (data: Omit<ShippingAddress, 'id'>) => void;
  onCancel?: () => void;
  compact?: boolean;
}

export const AddressForm: React.FC<AddressFormProps> = ({
  initialData,
  submitLabel = 'Salvar Endereço',
  onSave,
  onCancel,
  compact = false,
}) => {
  const { userProfile } = useMarketplace();

  const [name, setName] = useState(initialData?.name ?? userProfile?.name ?? '');
  const [phone, setPhone] = useState(initialData?.phone ?? '');
  const [zipCode, setZipCode] = useState(initialData?.zipCode ?? '');
  const [street, setStreet] = useState(initialData?.street ?? '');
  const [number, setNumber] = useState(initialData?.number ?? '');
  const [complement, setComplement] = useState(initialData?.complement ?? '');
  const [neighborhood, setNeighborhood] = useState(initialData?.neighborhood ?? '');
  const [city, setCity] = useState(initialData?.city ?? 'Brumadinho');
  const [state, setState] = useState(initialData?.state ?? 'MG');
  const [isDefault, setIsDefault] = useState(initialData?.isDefault ?? true);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const handleQuickFillBrumadinho = () => {
    setZipCode('35460-000');
    setCity('Brumadinho');
    setState('MG');
    if (!neighborhood.trim()) setNeighborhood('Centro');
    setErrorMsg(null);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!name.trim()) {
      setErrorMsg('Informe o nome completo de quem vai receber o pedido.');
      return;
    }
    if (phone.replace(/\D/g, '').length < 10) {
      setErrorMsg('Informe um telefone/WhatsApp válido com DDD.');
      return;
    }
    if (zipCode.replace(/\D/g, '').length < 8) {
      setErrorMsg('Informe um CEP válido com 8 dígitos.');
      return;
    }
    if (!street.trim()) {
      setErrorMsg('Informe o nome da rua, avenida ou logradouro.');
      return;
    }
    if (!number.trim()) {
      setErrorMsg('Informe o número (ou "S/N" se não houver).');
      return;
    }
    if (!neighborhood.trim()) {
      setErrorMsg('Informe o bairro.');
      return;
    }
    if (!city.trim() || !state.trim()) {
      setErrorMsg('Informe a cidade e o estado (UF).');
      return;
    }

    setErrorMsg(null);
    onSave({
      name: name.trim(),
      phone: phone.trim(),
      zipCode: zipCode.trim(),
      street: street.trim(),
      number: number.trim(),
      complement: complement.trim() || undefined,
      neighborhood: neighborhood.trim(),
      city: city.trim(),
      state: state.trim().toUpperCase(),
      isDefault,
    });
  };

  return (
    <form onSubmit={handleSubmit} className={compact ? 'space-y-3' : 'space-y-4'}>
      {errorMsg && (
        <div className="bg-rose-50 border border-rose-200 text-rose-700 text-xs font-semibold px-3.5 py-2.5 rounded-xl">
          {errorMsg}
        </div>
      )}

      {!initialData?.id && (
        <div className="flex flex-wrap items-center justify-between gap-2 bg-emerald-50/70 border border-emerald-200 rounded-xl px-3 py-2">
          <span className="text-[11px] font-medium text-emerald-900 flex items-center gap-1.5">
            <Sparkles className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
            Entrega rápida em Brumadinho e região?
          </span>
          <button
            type="button"
            onClick={handleQuickFillBrumadinho}
            className="text-[11px] font-bold text-emerald-700 hover:text-emerald-800 bg-white border border-emerald-300 px-2.5 py-1 rounded-lg shadow-2xs cursor-pointer transition-colors"
          >
            Usar CEP Brumadinho (35460-000)
          </button>
        </div>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <div>
          <label className="block text-[11px] font-bold text-gray-700 mb-1">
            Nome do Destinatário *
          </label>
          <div className="relative">
            <User className="w-4 h-4 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Ex: Lucas Silva"
              className="w-full pl-9 pr-3 py-2.5 text-xs bg-white border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500"
            />
          </div>
        </div>

        <div>
          <label className="block text-[11px] font-bold text-gray-700 mb-1">
            Telefone / WhatsApp *
          </label>
          <div className="relative">
            <Phone className="w-4 h-4 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="tel"
              value={phone}
              onChange={(e) => setPhone(formatPhone(e.target.value))}
              placeholder="(31) 99999-9999"
              className="w-full pl-9 pr-3 py-2.5 text-xs bg-white border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500"
            />
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        <div>
          <label className="block text-[11px] font-bold text-gray-700 mb-1">CEP *</label>
          <input
            type="text"
            inputMode="numeric"
            value={zipCode}
            onChange={(e) => setZipCode(formatZipCode(e.target.value))}
            placeholder="35460-000"
            className="w-full px-3 py-2.5 text-xs bg-white border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500"
          />
        </div>

        <div className="sm:col-span-2">
          <label className="block text-[11px] font-bold text-gray-700 mb-1">
            Rua / Avenida *
          </label>
          <input
            type="text"
            value={street}
            onChange={(e) => setStreet(e.target.value)}
            placeholder="Ex: Rua Presidente Kennedy"
            className="w-full px-3 py-2.5 text-xs bg-white border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500"
          />
        </div>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        <div>
          <label className="block text-[11px] font-bold text-gray-700 mb-1">Número *</label>
          <input
            type="text"
            value={number}
            onChange={(e) => setNumber(e.target.value)}
            placeholder="120"
            className="w-full px-3 py-2.5 text-xs bg-white border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500"
          />
        </div>

        <div>
          <label className="block text-[11px] font-bold text-gray-700 mb-1">
            Complemento
          </label>
          <input
            type="text"
            value={complement}
            onChange={(e) => setComplement(e.target.value)}
            placeholder="Apto, Casa..."
            className="w-full px-3 py-2.5 text-xs bg-white border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500"
          />
        </div>

        <div className="col-span-2">
          <label className="block text-[11px] font-bold text-gray-700 mb-1">Bairro *</label>
          <input
            type="text"
            value={neighborhood}
            onChange={(e) => setNeighborhood(e.target.value)}
            placeholder="Ex: Centro"
            className="w-full px-3 py-2.5 text-xs bg-white border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500"
          />
        </div>
      </div>

      <div className="grid grid-cols-3 gap-3">
        <div className="col-span-2">
          <label className="block text-[11px] font-bold text-gray-700 mb-1">Cidade *</label>
          <input
            type="text"
            value={city}
            onChange={(e) => setCity(e.target.value)}
            placeholder="Ex: Brumadinho"
            className="w-full px-3 py-2.5 text-xs bg-white border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500"
          />
        </div>

        <div>
          <label className="block text-[11px] font-bold text-gray-700 mb-1">Estado *</label>
          <select
            value={state}
            onChange={(e) => setState(e.target.value)}
            className="w-full px-3 py-2.5 text-xs bg-white border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500"
          >
            {BRAZILIAN_STATES.map((uf) => (
              <option key={uf} value={uf}>
                {uf}
              </option>
            ))}
          </select>
        </div>
      </div>

      <label className="flex items-center gap-2.5 pt-1 cursor-pointer select-none">
        <input
          type="checkbox"
          checked={isDefault}
          onChange={(e) => setIsDefault(e.target.checked)}
          className="w-4 h-4 rounded text-emerald-600 border-gray-300 focus:ring-emerald-500 cursor-pointer"
        />
        <span className="text-xs font-semibold text-gray-700">
          Definir como endereço de entrega principal
        </span>
      </label>

      <div className="flex flex-col-reverse sm:flex-row items-stretch sm:items-center justify-end gap-2.5 pt-2">
        {onCancel && (
          <button
            type="button"
            onClick={onCancel}
            className="px-4 py-2.5 rounded-xl border border-gray-300 bg-white hover:bg-gray-50 text-gray-700 font-bold text-xs transition-colors cursor-pointer"
          >
            Cancelar
          </button>
        )}
        <button
          type="submit"
          className="px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold text-xs shadow-md shadow-emerald-600/20 flex items-center justify-center gap-1.5 transition-all cursor-pointer"
        >
          <Check className="w-4 h-4" />
          <span>{submitLabel}</span>
        </button>
      </div>
    </form>
  );
};

export const AddressesView: React.FC = () => {
  const {
    userProfile,
    addAddress,
    updateAddress,
    deleteAddress,
    setDefaultAddress,
    setCurrentView,
  } = useMarketplace();

  const addresses = userProfile?.addresses || [];

  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingAddress, setEditingAddress] = useState<ShippingAddress | null>(null);
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);

  const handleOpenCreate = () => {
    setEditingAddress(null);
    setIsFormOpen(true);
    setConfirmDeleteId(null);
  };

  const handleOpenEdit = (addr: ShippingAddress) => {
    setEditingAddress(addr);
    setIsFormOpen(true);
    setConfirmDeleteId(null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSave = (data: Omit<ShippingAddress, 'id'>) => {
    if (editingAddress) {
      updateAddress(editingAddress.id, data);
    } else {
      addAddress(data);
    }
    setIsFormOpen(false);
    setEditingAddress(null);
  };

  return (
    <div className="max-w-4xl mx-auto space-y-5">
      {/* Header */}
      <div className="bg-white rounded-2xl p-4 sm:p-5 shadow-sm border border-gray-100 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <button
            onClick={() => setCurrentView('profile')}
            className="p-2 rounded-xl bg-gray-100 hover:bg-gray-200 text-gray-700 transition-colors cursor-pointer"
            title="Voltar ao Perfil"
            aria-label="Voltar ao Perfil"
          >
            <ArrowLeft className="w-4 h-4" />
          </button>
          <div>
            <h1 className="text-lg sm:text-xl font-extrabold text-gray-900 flex items-center gap-2">
              <MapPin className="w-5 h-5 text-emerald-600" />
              <span>Meus Endereços de Entrega</span>
            </h1>
            <p className="text-xs text-gray-500 mt-0.5">
              Adicione, edite ou escolha seu endereço principal para envios do BM Shop
            </p>
          </div>
        </div>

        {!isFormOpen && (
          <button
            onClick={handleOpenCreate}
            className="w-full sm:w-auto bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold text-xs px-4 py-2.5 rounded-xl shadow-md shadow-emerald-600/20 flex items-center justify-center gap-1.5 transition-all cursor-pointer"
          >
            <Plus className="w-4 h-4" />
            <span>Novo Endereço</span>
          </button>
        )}
      </div>

      {/* Add / Edit Form Card */}
      {isFormOpen && (
        <div className="bg-white rounded-2xl p-5 sm:p-6 shadow-md border-2 border-emerald-200 space-y-4 animate-in fade-in duration-150">
          <div className="flex items-center justify-between border-b border-gray-100 pb-3">
            <h2 className="font-extrabold text-sm sm:text-base text-gray-900 flex items-center gap-2">
              <Home className="w-4 h-4 text-emerald-600" />
              <span>
                {editingAddress ? 'Editar Endereço de Entrega' : 'Cadastrar Novo Endereço'}
              </span>
            </h2>
            <button
              type="button"
              onClick={() => {
                setIsFormOpen(false);
                setEditingAddress(null);
              }}
              className="p-1.5 rounded-lg text-gray-400 hover:text-gray-600 hover:bg-gray-100 cursor-pointer"
              aria-label="Fechar formulário"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <AddressForm
            key={editingAddress?.id || 'new'}
            initialData={editingAddress || undefined}
            submitLabel={editingAddress ? 'Salvar Alterações' : 'Salvar Endereço'}
            onSave={handleSave}
            onCancel={() => {
              setIsFormOpen(false);
              setEditingAddress(null);
            }}
          />
        </div>
      )}

      {/* Saved Addresses List */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {addresses.map((addr) => (
          <div
            key={addr.id}
            className={`bg-white rounded-2xl p-4 sm:p-5 border-2 transition-all flex flex-col justify-between gap-4 ${
              addr.isDefault
                ? 'border-emerald-500 shadow-md shadow-emerald-500/5 bg-emerald-50/20'
                : 'border-gray-100 shadow-sm hover:border-gray-200'
            }`}
          >
            <div className="space-y-2">
              <div className="flex items-start justify-between gap-2">
                <div className="font-extrabold text-sm text-gray-900 flex items-center gap-2 flex-wrap">
                  <span>{addr.name}</span>
                  {addr.isDefault && (
                    <span className="inline-flex items-center gap-1 bg-emerald-100 text-emerald-800 text-[10px] font-black px-2 py-0.5 rounded-full">
                      <CheckCircle2 className="w-3 h-3" />
                      Principal
                    </span>
                  )}
                </div>
              </div>

              <div className="text-xs text-gray-600 flex items-center gap-1.5">
                <Phone className="w-3.5 h-3.5 text-gray-400 shrink-0" />
                <span>{addr.phone}</span>
              </div>

              <div className="text-xs text-gray-700 leading-relaxed bg-gray-50/80 p-3 rounded-xl border border-gray-100">
                <div className="font-semibold text-gray-900">
                  {addr.street}, {addr.number}
                  {addr.complement ? ` — ${addr.complement}` : ''}
                </div>
                <div className="text-gray-600">
                  {addr.neighborhood} • {addr.city}/{addr.state}
                </div>
                <div className="text-[11px] font-bold text-emerald-700 mt-1">
                  CEP: {addr.zipCode}
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-gray-100">
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => handleOpenEdit(addr)}
                  className="px-3 py-1.5 rounded-xl bg-gray-100 hover:bg-emerald-50 text-gray-700 hover:text-emerald-700 font-bold text-xs flex items-center gap-1.5 transition-colors cursor-pointer"
                >
                  <Pencil className="w-3.5 h-3.5" />
                  <span>Editar</span>
                </button>

                {addresses.length > 1 && (
                  confirmDeleteId === addr.id ? (
                    <div className="flex items-center gap-1.5">
                      <button
                        type="button"
                        onClick={() => {
                          deleteAddress(addr.id);
                          setConfirmDeleteId(null);
                        }}
                        className="px-2.5 py-1.5 rounded-xl bg-rose-600 hover:bg-rose-700 text-white font-bold text-xs cursor-pointer"
                      >
                        Confirmar
                      </button>
                      <button
                        type="button"
                        onClick={() => setConfirmDeleteId(null)}
                        className="px-2.5 py-1.5 rounded-xl bg-gray-100 hover:bg-gray-200 text-gray-600 font-bold text-xs cursor-pointer"
                      >
                        Cancelar
                      </button>
                    </div>
                  ) : (
                    <button
                      type="button"
                      onClick={() => setConfirmDeleteId(addr.id)}
                      className="px-3 py-1.5 rounded-xl bg-gray-100 hover:bg-rose-50 text-gray-600 hover:text-rose-600 font-bold text-xs flex items-center gap-1 transition-colors cursor-pointer"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                      <span>Excluir</span>
                    </button>
                  )
                )}
              </div>

              {!addr.isDefault && (
                <button
                  type="button"
                  onClick={() => setDefaultAddress(addr.id)}
                  className="text-xs font-bold text-emerald-700 hover:text-emerald-800 hover:bg-emerald-50 px-3 py-1.5 rounded-xl transition-colors cursor-pointer"
                >
                  Definir como Principal
                </button>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
