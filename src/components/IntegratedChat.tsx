import React, { useState, useRef, useEffect } from 'react';
import { useMarketplace } from '../context/MarketplaceContext';
import {
  MessageCircle,
  X,
  Send,
  Image as ImageIcon,
  DollarSign,
  ShieldCheck,
  CheckCheck,
  Sparkles,
  ChevronLeft,
  Store,
  ExternalLink,
  Plus,
  Headphones,
} from 'lucide-react';
import { formatBRL } from '../utils/formatters';

export const IntegratedChat: React.FC = () => {
  const {
    isChatOpen,
    setIsChatOpen,
    chatThreads,
    activeChatThread,
    setActiveChatThread,
    openChatWithSeller,
    openSupportChat,
    sendChatMessage,
    totalUnreadChatCount,
    setSelectedProduct,
    products,
  } = useMarketplace();

  const [inputMessage, setInputMessage] = useState('');
  const [showOfferModal, setShowOfferModal] = useState(false);
  const [offerPriceInput, setOfferPriceInput] = useState('');
  const [selectedImageFile, setSelectedImageFile] = useState<string | null>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Auto scroll to bottom of chat
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [activeChatThread?.messages]);

  if (!isChatOpen) {
    return (
      <button
        id="floating-chat-trigger"
        onClick={() => setIsChatOpen(true)}
        className="fixed bottom-20 right-3 sm:bottom-6 sm:right-6 z-30 bg-gradient-to-r from-emerald-700 to-teal-700 text-white p-3.5 sm:p-4 rounded-full shadow-2xl hover:scale-105 active:scale-95 transition-all flex items-center gap-2 cursor-pointer border-2 border-white group"
        title="Abrir Chat BM Shop"
      >
        <div className="relative">
          <MessageCircle className="w-5 h-5 sm:w-6 sm:h-6" />
          {totalUnreadChatCount > 0 && (
            <span className="absolute -top-2 -right-2 bg-blue-500 text-white text-[10px] sm:text-xs font-black w-4.5 h-4.5 sm:w-5 sm:h-5 rounded-full flex items-center justify-center border-2 border-emerald-800">
              {totalUnreadChatCount}
            </span>
          )}
        </div>
        <span className="font-bold text-xs sm:text-sm hidden sm:inline pr-1">Chat Lojistas</span>
      </button>
    );
  }

  const handleSendMessage = (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (!inputMessage.trim() && !selectedImageFile) return;

    if (activeChatThread) {
      sendChatMessage(activeChatThread.id, inputMessage.trim(), undefined, selectedImageFile || undefined);
      setInputMessage('');
      setSelectedImageFile(null);
    }
  };

  const handleSendOffer = (e: React.FormEvent) => {
    e.preventDefault();
    const priceNum = parseFloat(offerPriceInput.replace(',', '.'));
    if (isNaN(priceNum) || priceNum <= 0) return;

    if (activeChatThread) {
      sendChatMessage(
        activeChatThread.id,
        `Gostaria de fazer uma proposta de oferta no valor de ${formatBRL(priceNum)} para este produto. Aceita?`,
        priceNum
      );
      setShowOfferModal(false);
      setOfferPriceInput('');
    }
  };

  const isSupportThread = activeChatThread?.sellerId === 'support_bmshop';
  const supportThread = chatThreads.find((t) => t.sellerId === 'support_bmshop');
  const storeThreads = chatThreads.filter((t) => t.sellerId !== 'support_bmshop');

  const quickQuestions = isSupportThread
    ? [
        'Preciso de ajuda com um pedido',
        'Dúvida sobre entrega e rastreio',
        'Dúvida sobre pagamento ou reembolso',
        'Problema com cupom ou minha conta',
      ]
    : [
        'Olá! Está disponível à pronta entrega?',
        'Faz o envio ainda hoje?',
        'O produto é 100% original e novo?',
        'Tem como dar um desconto no PIX?',
      ];

  const handleQuickQuestion = (q: string) => {
    if (activeChatThread) {
      sendChatMessage(activeChatThread.id, q);
    }
  };

  const simulateImageSelect = () => {
    const sampleImages = [
      'https://images.unsplash.com/photo-1590658268037-6bf12165a8df?w=400&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1521572267360-ee0c2909d518?w=400&auto=format&fit=crop&q=80',
    ];
    const picked = sampleImages[Math.floor(Math.random() * sampleImages.length)];
    setSelectedImageFile(picked);
  };

  return (
    <div
      id="bmshop-chat-window"
      className="fixed inset-x-2 bottom-2 top-14 sm:top-auto sm:inset-auto sm:bottom-6 sm:right-6 z-50 sm:w-[420px] sm:h-[580px] bg-white rounded-2xl shadow-2xl border border-emerald-200 flex flex-col overflow-hidden animate-in slide-in-from-bottom-5 duration-200"
    >
      {/* Chat Top Header */}
      <div className="bg-gradient-to-r from-emerald-800 to-teal-800 text-white p-3.5 flex items-center justify-between shadow-md">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-full bg-white/20 flex items-center justify-center">
            <MessageCircle className="w-5 h-5" />
          </div>
          <div>
            <h3 className="font-bold text-sm leading-tight flex items-center gap-1.5">
              <span>Chat BM Shop</span>
              <span className="text-[10px] bg-blue-500 text-white font-extrabold px-1.5 py-0.2 rounded">
                Ao Vivo
              </span>
            </h3>
            <p className="text-[11px] text-emerald-100 flex items-center gap-1">
              <ShieldCheck className="w-3 h-3 text-emerald-300" />
              <span>Garantia de Compra Segura • Brumadinho</span>
            </p>
          </div>
        </div>

        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => openSupportChat()}
            className="px-2.5 py-1.5 rounded-xl bg-white/15 hover:bg-white/25 active:scale-95 text-white text-xs font-bold flex items-center gap-1.5 transition-all cursor-pointer border border-white/20"
            title="Abrir Suporte"
          >
            <Headphones className="w-3.5 h-3.5 text-emerald-200" />
            <span>Suporte</span>
          </button>

          <button
            onClick={() => setIsChatOpen(false)}
            className="w-8 h-8 rounded-full hover:bg-white/20 flex items-center justify-center text-white transition-colors cursor-pointer"
            title="Fechar Chat"
          >
            <X className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* Main Body: Threads List vs Active Chat */}
      <div className="flex-1 min-h-0 flex overflow-hidden">
        {/* If no active thread selected or in multi-thread view, show threads list */}
        {!activeChatThread ? (
          <div className="w-full min-h-0 flex flex-col bg-gray-50">
            {/* Atalho fixo de Suporte */}
            <button
              type="button"
              onClick={() => openSupportChat()}
              className="w-full p-3.5 bg-emerald-50/80 hover:bg-emerald-100/70 border-b border-emerald-200 flex items-center justify-between gap-3 transition-colors cursor-pointer text-left shrink-0"
            >
              <div className="flex items-center gap-3 min-w-0">
                <div className="relative w-11 h-11 rounded-xl bg-emerald-600 text-white flex items-center justify-center shrink-0 shadow-sm">
                  <Headphones className="w-5 h-5" />
                  {(supportThread?.unreadCount || 0) > 0 && (
                    <span className="absolute -top-1 -right-1 bg-blue-600 text-white text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center border border-white">
                      {supportThread?.unreadCount}
                    </span>
                  )}
                </div>
                <div className="min-w-0">
                  <div className="font-extrabold text-xs text-gray-900">Suporte</div>
                  <p className="text-[11px] text-gray-600 truncate">
                    Precisa de ajuda? Envie suas dúvidas por aqui
                  </p>
                </div>
              </div>
              <span className="text-[11px] font-bold text-emerald-700 bg-white border border-emerald-200 px-2.5 py-1 rounded-lg shrink-0">
                Ajuda
              </span>
            </button>

            <div className="p-3 bg-white border-b border-gray-100 font-bold text-xs text-gray-700 uppercase tracking-wider shrink-0">
              Conversas com Lojas ({storeThreads.length})
            </div>
            <div className="flex-1 overflow-y-auto divide-y divide-gray-100">
              {storeThreads.map((thread) => (
                <div
                  key={thread.id}
                  onClick={() => openChatWithSeller(thread.sellerId, thread.sellerName, thread.sellerAvatar)}
                  className="p-3.5 hover:bg-emerald-50/70 cursor-pointer flex items-center gap-3 transition-colors bg-white"
                >
                  <div className="relative">
                    {thread.sellerAvatar && thread.sellerAvatar.trim() !== '' ? (
                      <img
                        src={thread.sellerAvatar}
                        alt={thread.sellerName}
                        className="w-12 h-12 rounded-xl object-cover border"
                      />
                    ) : (
                      <div className="w-12 h-12 rounded-xl bg-emerald-100 flex items-center justify-center text-emerald-700 font-bold">
                        <Store className="w-6 h-6" />
                      </div>
                    )}
                    {thread.unreadCount > 0 && (
                      <span className="absolute -top-1 -right-1 bg-emerald-600 text-white text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center">
                        {thread.unreadCount}
                      </span>
                    )}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between">
                      <div className="font-bold text-xs text-gray-900 truncate flex items-center gap-1">
                        <span>{thread.sellerName}</span>
                        {thread.isOfficial && (
                          <span className="bg-emerald-700 text-white text-[8px] font-black px-1 rounded">
                            MALL
                          </span>
                        )}
                      </div>
                      <span className="text-[10px] text-gray-400">{thread.lastMessageTime}</span>
                    </div>
                    <p className="text-xs text-gray-500 truncate mt-0.5">{thread.lastMessage}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ) : (
          /* Active Thread View */
          <div className="w-full min-h-0 flex flex-col h-full bg-slate-50">
            {/* Thread Seller / Support Bar */}
            <div className="bg-white border-b border-gray-200 p-2.5 flex items-center justify-between shadow-xs shrink-0">
              <div className="flex items-center gap-2.5">
                <button
                  onClick={() => {
                    const ctx = chatThreads.find((t) => t.id === activeChatThread.id);
                    if (ctx) ctx.unreadCount = 0;
                    setActiveChatThread(null);
                  }}
                  className="p-1 hover:bg-gray-100 rounded-lg text-gray-600 transition-colors cursor-pointer"
                  title="Voltar para lista de conversas"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>

                {isSupportThread ? (
                  <div className="w-9 h-9 rounded-xl bg-emerald-600 flex items-center justify-center text-white shadow-xs">
                    <Headphones className="w-5 h-5" />
                  </div>
                ) : activeChatThread.sellerAvatar && activeChatThread.sellerAvatar.trim() !== '' ? (
                  <img
                    src={activeChatThread.sellerAvatar}
                    alt={activeChatThread.sellerName}
                    className="w-9 h-9 rounded-xl object-cover border"
                  />
                ) : (
                  <div className="w-9 h-9 rounded-xl bg-emerald-100 flex items-center justify-center text-emerald-700 font-bold">
                    <Store className="w-5 h-5" />
                  </div>
                )}

                <div>
                  <div className="font-bold text-xs text-gray-900 flex items-center gap-1">
                    <span>{isSupportThread ? 'Suporte' : activeChatThread.sellerName}</span>
                  </div>
                  <div className="flex items-center gap-1 text-[10px] text-emerald-600 font-medium">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></span>
                    <span>
                      {isSupportThread
                        ? 'Atendimento ao Cliente • Online agora'
                        : 'Online agora • Responde em minutos'}
                    </span>
                  </div>
                </div>
              </div>

              {/* Offer Button (only for seller chats, not Support) */}
              {!isSupportThread && (
                <button
                  onClick={() => setShowOfferModal(true)}
                  className="bg-blue-50 hover:bg-blue-100 text-blue-700 border border-blue-200 font-bold text-[11px] px-2.5 py-1 rounded-lg flex items-center gap-1 cursor-pointer transition-colors"
                  title="Fazer proposta de negociação"
                >
                  <DollarSign className="w-3.5 h-3.5" />
                  <span>Oferta</span>
                </button>
              )}
            </div>

            {/* Pinned Product Banner if present */}
            {activeChatThread.productId && (
              <div className="bg-white border-b border-emerald-100 p-2 px-3 flex items-center justify-between gap-2 text-xs shrink-0">
                <div className="flex items-center gap-2 truncate">
                  {activeChatThread.productImage && activeChatThread.productImage.trim() !== '' ? (
                    <img
                      src={activeChatThread.productImage}
                      alt="Produto"
                      className="w-8 h-8 rounded-lg object-cover border shrink-0"
                    />
                  ) : null}
                  <div className="truncate">
                    <div className="font-semibold text-gray-800 truncate">
                      {activeChatThread.productTitle || 'Produto em discussão'}
                    </div>
                    {activeChatThread.productPrice && (
                      <div className="font-bold text-emerald-700 text-[11px]">
                        {formatBRL(activeChatThread.productPrice)}
                      </div>
                    )}
                  </div>
                </div>

                <button
                  onClick={() => {
                    const found = products.find((p) => p.id === activeChatThread.productId);
                    if (found) setSelectedProduct(found);
                  }}
                  className="text-blue-600 hover:text-blue-700 font-bold text-[11px] flex items-center gap-0.5 shrink-0 cursor-pointer"
                >
                  <span>Ver Anúncio</span>
                  <ExternalLink className="w-3 h-3" />
                </button>
              </div>
            )}

            {/* Messages Area */}
            <div className="flex-1 min-h-0 overflow-y-auto p-3 space-y-3">
              {activeChatThread.messages.map((msg) => {
                const isUser = msg.senderId === 'user';
                const isSystem = msg.senderId === 'system';

                if (isSystem) {
                  return (
                    <div
                      key={msg.id}
                      className="bg-emerald-50 border border-emerald-200/80 rounded-xl p-2.5 text-center text-[11px] text-emerald-950 space-y-0.5 shadow-xs"
                    >
                      <div className="font-bold flex items-center justify-center gap-1 text-emerald-700">
                        <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
                        <span>Aviso de Segurança BM Shop</span>
                      </div>
                      <p className="text-gray-700 leading-snug">{msg.text}</p>
                    </div>
                  );
                }

                return (
                  <div
                    key={msg.id}
                    className={`flex flex-col ${isUser ? 'items-end' : 'items-start'}`}
                  >
                    <div
                      className={`max-w-[82%] rounded-2xl p-3 text-xs leading-relaxed shadow-sm ${
                        isUser
                          ? 'bg-emerald-600 text-white rounded-br-xs'
                          : 'bg-white text-gray-800 border border-gray-100 rounded-bl-xs'
                      }`}
                    >
                      {/* Product snippet attachment */}
                      {msg.productSnippet && (
                        <div className="mb-2 p-2 bg-black/10 rounded-xl flex items-center gap-2 border border-white/20">
                          {msg.productSnippet.imageUrl && msg.productSnippet.imageUrl.trim() !== '' ? (
                            <img
                              src={msg.productSnippet.imageUrl}
                              alt=""
                              className="w-10 h-10 rounded-lg object-cover"
                            />
                          ) : null}
                          <div className="truncate text-[11px]">
                            <div className="font-bold truncate">{msg.productSnippet.title}</div>
                            <div className="text-amber-200 font-extrabold">
                              {formatBRL(msg.productSnippet.price)}
                            </div>
                          </div>
                        </div>
                      )}

                      {/* Offer card if offer */}
                      {msg.isOffer && (
                        <div className="mb-2 p-2 bg-amber-400 text-gray-900 rounded-xl font-bold text-center border shadow-xs">
                          🏷️ Proposta de Oferta: {formatBRL(msg.offerPrice || 0)}
                          <div className="text-[10px] font-medium text-emerald-950 mt-0.5">
                            {msg.offerStatus === 'accepted' ? '✅ Proposta Aceita pelo Vendedor' : 'Aguardando confirmação'}
                          </div>
                        </div>
                      )}

                      {/* Photo Attachment if present */}
                      {msg.imageAttachment && msg.imageAttachment.trim() !== '' ? (
                        <img
                          src={msg.imageAttachment}
                          alt="Anexo"
                          className="rounded-lg mb-1.5 max-h-40 w-full object-cover border border-white/30"
                        />
                      ) : null}

                      <p>{msg.text}</p>
                    </div>

                    <div className="flex items-center gap-1 mt-1 text-[10px] text-gray-400 px-1">
                      <span>{msg.timestamp}</span>
                      {isUser && <CheckCheck className="w-3 h-3 text-emerald-600" />}
                    </div>
                  </div>
                );
              })}
              <div ref={messagesEndRef} />
            </div>

            {/* Quick Questions Chips */}
            <div className="bg-white border-t border-gray-100 px-2.5 py-2 shrink-0 space-y-1.5">
              <div className="text-[10px] font-bold uppercase tracking-wider text-gray-400 px-0.5">
                Perguntas rápidas
              </div>
              <div className="flex flex-wrap gap-1.5">
                {quickQuestions.map((q, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => handleQuickQuestion(q)}
                    className="bg-gray-100 hover:bg-emerald-50 hover:text-emerald-700 active:scale-95 text-gray-700 text-[11px] font-semibold px-2.5 py-1.5 rounded-lg transition-all border border-gray-200 hover:border-emerald-300 cursor-pointer text-left"
                  >
                    {q}
                  </button>
                ))}
              </div>
            </div>

            {/* Selected Image Preview Pill */}
            {selectedImageFile && (
              <div className="px-3 py-1.5 bg-emerald-50 border-t border-emerald-200 flex items-center justify-between text-xs text-emerald-900">
                <span className="flex items-center gap-1 truncate">
                  <ImageIcon className="w-3.5 h-3.5" /> Foto anexada pronta para envio
                </span>
                <button onClick={() => setSelectedImageFile(null)} className="text-gray-500 hover:text-red-500 cursor-pointer">
                  <X className="w-4 h-4" />
                </button>
              </div>
            )}

            {/* Input Bar */}
            <form onSubmit={handleSendMessage} className="bg-white p-2.5 border-t border-gray-200 flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={simulateImageSelect}
                className="p-2 text-gray-500 hover:text-blue-600 hover:bg-blue-50 rounded-xl transition-colors cursor-pointer"
                title="Anexar foto"
              >
                <ImageIcon className="w-5 h-5" />
              </button>

              <input
                type="text"
                placeholder={
                  isSupportThread
                    ? 'Digite sua dúvida para o suporte...'
                    : 'Digite sua mensagem para a loja...'
                }
                value={inputMessage}
                onChange={(e) => setInputMessage(e.target.value)}
                className="flex-1 bg-gray-100 text-gray-900 text-xs px-3.5 py-2.5 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-400"
              />

              <button
                type="submit"
                disabled={!inputMessage.trim() && !selectedImageFile}
                className="p-2.5 bg-emerald-600 disabled:opacity-40 text-white rounded-xl hover:bg-emerald-700 transition-colors shadow-sm cursor-pointer"
              >
                <Send className="w-4 h-4" />
              </button>
            </form>
          </div>
        )}
      </div>

      {/* Offer Negotiation Modal */}
      {showOfferModal && (
        <div className="absolute inset-0 bg-black/50 backdrop-blur-xs z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl p-5 max-w-xs w-full shadow-2xl space-y-4 animate-in zoom-in-95 duration-150">
            <div className="flex items-center justify-between">
              <h4 className="font-bold text-sm text-gray-900 flex items-center gap-1.5">
                <DollarSign className="w-4 h-4 text-emerald-600" /> Fazer Oferta Direta
              </h4>
              <button onClick={() => setShowOfferModal(false)} className="text-gray-400 hover:text-gray-600 cursor-pointer">
                <X className="w-4 h-4" />
              </button>
            </div>

            <p className="text-xs text-gray-600 leading-relaxed">
              Digite o valor que você gostaria de pagar por este produto para negociar diretamente com o vendedor:
            </p>

            <form onSubmit={handleSendOffer} className="space-y-3">
              <div className="relative">
                <span className="absolute left-3 top-2.5 text-xs font-bold text-gray-500">R$</span>
                <input
                  type="number"
                  step="0.10"
                  placeholder="0,00"
                  value={offerPriceInput}
                  onChange={(e) => setOfferPriceInput(e.target.value)}
                  className="w-full pl-9 pr-3 py-2 bg-gray-50 border border-gray-200 rounded-xl text-sm font-bold text-gray-900 focus:outline-none focus:ring-2 focus:ring-emerald-400"
                  autoFocus
                />
              </div>

              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => setShowOfferModal(false)}
                  className="flex-1 py-2 text-xs font-semibold text-gray-600 bg-gray-100 rounded-xl hover:bg-gray-200 cursor-pointer"
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  className="flex-1 py-2 text-xs font-bold text-white bg-emerald-600 rounded-xl hover:bg-emerald-700 shadow-sm cursor-pointer"
                >
                  Enviar Oferta
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
