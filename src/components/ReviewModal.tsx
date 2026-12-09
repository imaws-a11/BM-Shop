import React, { useState, useEffect } from 'react';
import { useMarketplace } from '../context/MarketplaceContext';
import {
  X,
  Star,
  Camera,
  Coins,
  ShieldCheck,
  CheckCircle2,
  Trash2,
  Sparkles,
} from 'lucide-react';

export const ReviewModal: React.FC = () => {
  const { reviewModalOrder, setReviewModalOrder, addReview, showToast } = useMarketplace();

  const [rating, setRating] = useState(5);
  const [hoverRating, setHoverRating] = useState(0);
  const [comment, setComment] = useState('');
  const [quality, setQuality] = useState(5);
  const [shippingSpeed, setShippingSpeed] = useState(5);
  const [packaging, setPackaging] = useState(5);
  const [sellerService, setSellerService] = useState(5);
  const [uploadedImages, setUploadedImages] = useState<string[]>([]);

  useEffect(() => {
    setRating(5);
    setHoverRating(0);
    setComment('');
    setQuality(5);
    setShippingSpeed(5);
    setPackaging(5);
    setSellerService(5);
    setUploadedImages([]);
  }, [reviewModalOrder?.orderId, reviewModalOrder?.product?.id]);

  if (!reviewModalOrder) return null;

  const { product, variation } = reviewModalOrder;

  const samplePhotoGallery = [
    'https://images.unsplash.com/photo-1590658268037-6bf12165a8df?w=600&auto=format&fit=crop&q=80',
    'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600&auto=format&fit=crop&q=80',
    'https://images.unsplash.com/photo-1521572267360-ee0c2909d518?w=600&auto=format&fit=crop&q=80',
  ];

  const handleSimulateAddPhoto = () => {
    if (uploadedImages.length >= 3) {
      showToast('Máximo de 3 fotos atingido', 'info');
      return;
    }
    const nextImg = samplePhotoGallery[uploadedImages.length % samplePhotoGallery.length];
    setUploadedImages((prev) => [...prev, nextImg]);
    showToast('Foto anexada à sua avaliação!', 'success');
  };

  const handleRemovePhoto = (idx: number) => {
    setUploadedImages((prev) => prev.filter((_, i) => i !== idx));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!comment.trim()) {
      showToast('Por favor, escreva um breve comentário sobre o produto', 'warning');
      return;
    }

    addReview(
      product.id,
      rating,
      comment.trim(),
      {
        quality,
        shippingSpeed,
        packaging,
        sellerService,
      },
      uploadedImages,
      variation?.name
    );

    setReviewModalOrder(null);
  };

  const starLabels = ['', 'Ruim', 'Razoável', 'Bom', 'Muito Bom', 'Excelente!'];

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black/65 backdrop-blur-sm flex items-center justify-center p-3 sm:p-4 animate-in fade-in duration-200">
      <div className="bg-white rounded-3xl max-w-lg w-full max-h-[92vh] overflow-y-auto shadow-2xl relative border border-gray-100 flex flex-col">
        {/* Header */}
        <div className="p-4 sm:p-5 bg-gradient-to-r from-emerald-800 to-teal-800 text-white flex items-center justify-between shadow-md sticky top-0 z-10">
          <div className="flex items-center gap-2">
            <Star className="w-5 h-5 fill-amber-300 text-amber-300" />
            <div>
              <h3 className="font-extrabold text-base">Avaliar Produto</h3>
              <p className="text-xs text-emerald-100">Ganhe +10 Moedas BM Shop ao enviar!</p>
            </div>
          </div>

          <button
            onClick={() => setReviewModalOrder(null)}
            className="p-1.5 rounded-full hover:bg-white/20 text-white transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <form onSubmit={handleSubmit} className="p-5 sm:p-6 space-y-5">
          {/* Product Mini Info */}
          <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-2xl border border-gray-100">
            <img
              src={
                product.images?.[0] && product.images[0].trim() !== ''
                  ? product.images[0]
                  : 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=800&auto=format&fit=crop&q=80'
              }
              alt={product.title}
              className="w-14 h-14 rounded-xl object-cover border shrink-0"
            />
            <div className="min-w-0 flex-1">
              <h4 className="text-xs font-bold text-gray-900 line-clamp-1">{product.title}</h4>
              {variation && (
                <div className="text-[11px] text-gray-500">Variação: {variation.name}</div>
              )}
              <div className="text-[10px] text-emerald-600 font-semibold flex items-center gap-1 mt-0.5">
                <CheckCircle2 className="w-3 h-3" /> Compra Verificada
              </div>
            </div>
          </div>

          {/* Primary Star Rating */}
          <div className="text-center space-y-2 py-2 bg-emerald-50/50 rounded-2xl border border-emerald-100">
            <label className="text-xs font-bold text-gray-700 uppercase tracking-wider block">
              Qual sua nota geral para o produto?
            </label>

            <div className="flex justify-center gap-2">
              {[1, 2, 3, 4, 5].map((s) => (
                <button
                  type="button"
                  key={s}
                  onMouseEnter={() => setHoverRating(s)}
                  onMouseLeave={() => setHoverRating(0)}
                  onClick={() => setRating(s)}
                  className="p-1 transition-transform hover:scale-125 focus:outline-none"
                >
                  <Star
                    className={`w-8 h-8 ${
                      s <= (hoverRating || rating)
                        ? 'fill-amber-400 text-amber-400'
                        : 'text-gray-300'
                    }`}
                  />
                </button>
              ))}
            </div>

            <div className="text-xs font-bold text-emerald-700">
              {starLabels[hoverRating || rating]}
            </div>
          </div>

          {/* Aspect Ratings (Qualidade, Envio, Embalagem, Atendimento) */}
          <div className="space-y-3 bg-gray-50 p-4 rounded-2xl border border-gray-200/80">
            <h4 className="text-xs font-bold text-gray-800 uppercase tracking-wider">
              Avaliação por Aspectos Detalhados
            </h4>

            {/* Qualidade */}
            <div className="flex items-center justify-between text-xs">
              <span className="text-gray-700 font-medium">Qualidade do Produto:</span>
              <div className="flex gap-1 text-amber-400">
                {[1, 2, 3, 4, 5].map((s) => (
                  <button
                    type="button"
                    key={s}
                    onClick={() => setQuality(s)}
                    className="p-0.5"
                  >
                    <Star
                      className={`w-4 h-4 ${s <= quality ? 'fill-amber-400' : 'text-gray-300'}`}
                    />
                  </button>
                ))}
              </div>
            </div>

            {/* Envio */}
            <div className="flex items-center justify-between text-xs">
              <span className="text-gray-700 font-medium">Velocidade de Envio:</span>
              <div className="flex gap-1 text-amber-400">
                {[1, 2, 3, 4, 5].map((s) => (
                  <button
                    type="button"
                    key={s}
                    onClick={() => setShippingSpeed(s)}
                    className="p-0.5"
                  >
                    <Star
                      className={`w-4 h-4 ${s <= shippingSpeed ? 'fill-amber-400' : 'text-gray-300'}`}
                    />
                  </button>
                ))}
              </div>
            </div>

            {/* Embalagem */}
            <div className="flex items-center justify-between text-xs">
              <span className="text-gray-700 font-medium">Embalagem & Proteção:</span>
              <div className="flex gap-1 text-amber-400">
                {[1, 2, 3, 4, 5].map((s) => (
                  <button
                    type="button"
                    key={s}
                    onClick={() => setPackaging(s)}
                    className="p-0.5"
                  >
                    <Star
                      className={`w-4 h-4 ${s <= packaging ? 'fill-amber-400' : 'text-gray-300'}`}
                    />
                  </button>
                ))}
              </div>
            </div>

            {/* Atendimento */}
            <div className="flex items-center justify-between text-xs">
              <span className="text-gray-700 font-medium">Atendimento do Vendedor:</span>
              <div className="flex gap-1 text-amber-400">
                {[1, 2, 3, 4, 5].map((s) => (
                  <button
                    type="button"
                    key={s}
                    onClick={() => setSellerService(s)}
                    className="p-0.5"
                  >
                    <Star
                      className={`w-4 h-4 ${s <= sellerService ? 'fill-amber-400' : 'text-gray-300'}`}
                    />
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Written Comment */}
          <div className="space-y-1.5">
            <label className="text-xs font-bold text-gray-700 uppercase tracking-wider block">
              Comentário Detalhado
            </label>
            <textarea
              rows={4}
              placeholder="Conte o que achou do acabamento, tempo de entrega, custo-benefício e atendimento da loja..."
              value={comment}
              onChange={(e) => setComment(e.target.value)}
              className="w-full bg-gray-50 border border-gray-200 rounded-2xl p-3.5 text-xs text-gray-900 focus:outline-none focus:ring-2 focus:ring-emerald-500"
              required
            />
          </div>

          {/* Photo Upload Simulator */}
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <label className="text-xs font-bold text-gray-700 uppercase tracking-wider">
                Adicionar Fotos do Produto ({uploadedImages.length}/3)
              </label>
              <span className="text-[11px] text-amber-600 font-bold flex items-center gap-1">
                <Coins className="w-3.5 h-3.5" /> +10 Moedas bônus
              </span>
            </div>

            <div className="flex items-center gap-3">
              {uploadedImages.map((img, i) => (
                <div key={i} className="relative w-16 h-16 rounded-xl overflow-hidden border">
                  <img src={img} alt="Upload" className="w-full h-full object-cover" />
                  <button
                    type="button"
                    onClick={() => handleRemovePhoto(i)}
                    className="absolute top-1 right-1 bg-red-600 text-white rounded-full p-0.5 shadow hover:bg-red-700"
                  >
                    <Trash2 className="w-3 h-3" />
                  </button>
                </div>
              ))}

              {uploadedImages.length < 3 && (
                <button
                  type="button"
                  onClick={handleSimulateAddPhoto}
                  className="w-16 h-16 rounded-xl border-2 border-dashed border-gray-300 hover:border-emerald-500 flex flex-col items-center justify-center text-gray-400 hover:text-emerald-700 transition-colors cursor-pointer bg-gray-50"
                >
                  <Camera className="w-5 h-5 mb-0.5" />
                  <span className="text-[9px] font-bold">+ Foto</span>
                </button>
              )}
            </div>
          </div>

          {/* Submit Button */}
          <div className="pt-2">
            <button
              type="submit"
              className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold text-xs sm:text-sm py-4 rounded-2xl shadow-xl shadow-emerald-700/20 flex items-center justify-center gap-2 cursor-pointer transition-all"
            >
              <Sparkles className="w-4 h-4" />
              <span>Publicar Avaliação & Receber Moedas</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
