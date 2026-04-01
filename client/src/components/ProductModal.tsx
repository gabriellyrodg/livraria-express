// ============================================================
// LIVRARIA EXPRESS — Product Modal
// Full product detail view with reviews and purchase actions
// ============================================================

import { X, Star, ShoppingCart, Zap, Share2, BookOpen, Tag } from 'lucide-react';
import { useCart } from '@/contexts/CartContext';
import type { Book } from '@/lib/data';
import { toast } from 'sonner';

interface ProductModalProps {
  book: Book | null;
  onClose: () => void;
}

const mockReviews = [
  { name: 'Maria S.', rating: 5, date: 'Mar 2026', text: 'Livro incrível! Não consegui parar de ler. Recomendo muito para todos os amantes de literatura.' },
  { name: 'João P.', rating: 4, date: 'Fev 2026', text: 'Muito bom, narrativa envolvente e personagens bem desenvolvidos. Chegou rápido e bem embalado.' },
  { name: 'Ana L.', rating: 5, date: 'Jan 2026', text: 'Uma das melhores leituras do ano! A Livraria Express entregou em 2 dias, perfeito.' },
];

function StarRating({ rating, size = 'sm' }: { rating: number; size?: 'sm' | 'md' }) {
  const cls = size === 'md' ? 'w-4 h-4' : 'w-3 h-3';
  return (
    <div className="flex items-center gap-0.5">
      {[1, 2, 3, 4, 5].map(star => (
        <Star
          key={star}
          className={`${cls} ${star <= Math.round(rating) ? 'fill-amber-400 text-amber-400' : 'text-gray-200 fill-gray-200'}`}
        />
      ))}
    </div>
  );
}

export default function ProductModal({ book, onClose }: ProductModalProps) {
  const { addToCart, openCart } = useCart();

  if (!book) return null;

  const discount = book.originalPrice
    ? Math.round((1 - book.price / book.originalPrice) * 100)
    : null;

  const handleAddToCart = () => {
    addToCart(book);
    toast.success(`"${book.title}" adicionado ao carrinho!`, { duration: 2000, position: 'bottom-right' });
  };

  const handleBuyNow = () => {
    addToCart(book);
    onClose();
    openCart();
  };

  return (
    <div className={`product-modal open`} onClick={onClose}>
      {/* Background overlay */}
      <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" />

      {/* Modal content */}
      <div
        className="product-modal-content relative"
        onClick={e => e.stopPropagation()}
      >
        {/* Close button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-10 w-8 h-8 bg-gray-100 hover:bg-gray-200 rounded-full flex items-center justify-center transition-colors"
        >
          <X className="w-4 h-4 text-gray-600" />
        </button>

        <div className="flex flex-col md:flex-row gap-0">
          {/* Left: Cover */}
          <div className="md:w-56 shrink-0 bg-gray-50 flex items-start justify-center p-6 rounded-t-xl md:rounded-l-xl md:rounded-tr-none">
            <div className="relative">
              <img
                src={book.cover}
                alt={book.title}
                className="w-40 md:w-44 rounded-lg shadow-xl"
              />
              {book.badge && (
                <div className="absolute top-2 left-2">
                  <span className={`badge-${book.badge}`}>
                    {book.badge === 'promo' ? `−${discount}%` : book.badge === 'novo' ? 'Novo' : 'Bestseller'}
                  </span>
                </div>
              )}
            </div>
          </div>

          {/* Right: Details */}
          <div className="flex-1 p-6 overflow-y-auto">
            {/* Category */}
            <div className="flex items-center gap-2 mb-3">
              <Tag className="w-3 h-3 text-orange-500" />
              <span className="text-xs text-orange-500 font-semibold uppercase tracking-wide">
                {book.category}
              </span>
            </div>

            {/* Title & Author */}
            <h2 className="text-xl font-bold text-gray-900 mb-1 leading-tight" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
              {book.title}
            </h2>
            <p className="text-gray-500 text-sm mb-3">por <span className="font-semibold text-gray-700">{book.author}</span></p>

            {/* Rating */}
            <div className="flex items-center gap-2 mb-4">
              <StarRating rating={book.rating} size="md" />
              <span className="text-sm font-bold text-gray-800">{book.rating}</span>
              <span className="text-sm text-gray-400">({book.reviewCount} avaliações)</span>
            </div>

            {/* Price */}
            <div className="bg-gray-50 rounded-xl p-4 mb-4">
              <div className="flex items-end gap-3">
                <div>
                  {book.originalPrice && (
                    <div className="text-sm text-gray-400 line-through">
                      R$ {book.originalPrice.toFixed(2).replace('.', ',')}
                    </div>
                  )}
                  <div className="text-2xl font-bold text-[#0F2A4A]">
                    R$ {book.price.toFixed(2).replace('.', ',')}
                  </div>
                </div>
                {discount && (
                  <div className="bg-orange-500 text-white text-sm font-bold px-2 py-1 rounded-lg">
                    −{discount}%
                  </div>
                )}
              </div>
              <p className="text-xs text-gray-500 mt-1">
                ou em até 6x de R$ {(book.price / 6).toFixed(2).replace('.', ',')} sem juros
              </p>
            </div>

            {/* Description */}
            <div className="mb-5">
              <h3 className="font-semibold text-gray-800 mb-2 flex items-center gap-1.5">
                <BookOpen className="w-4 h-4 text-[#0F2A4A]" />
                Sobre o livro
              </h3>
              <p className="text-sm text-gray-600 leading-relaxed">{book.description}</p>
            </div>

            {/* Tags */}
            <div className="flex flex-wrap gap-2 mb-5">
              {book.tags.map(tag => (
                <span key={tag} className="bg-gray-100 text-gray-600 text-xs px-3 py-1 rounded-full">
                  #{tag}
                </span>
              ))}
            </div>

            {/* Actions */}
            <div className="flex gap-3 mb-6">
              <button
                onClick={handleBuyNow}
                className="flex-1 bg-orange-500 hover:bg-orange-600 text-white font-bold py-3 rounded-xl transition-all duration-200 hover:scale-[1.02] active:scale-[0.98] flex items-center justify-center gap-2 shadow-md"
              >
                <Zap className="w-4 h-4" />
                Comprar Agora
              </button>
              <button
                onClick={handleAddToCart}
                className="flex-1 bg-[#0F2A4A] hover:bg-[#1a3a5c] text-white font-bold py-3 rounded-xl transition-all duration-200 hover:scale-[1.02] active:scale-[0.98] flex items-center justify-center gap-2"
              >
                <ShoppingCart className="w-4 h-4" />
                Adicionar
              </button>
            </div>

            {/* Reviews */}
            <div className="border-t border-gray-100 pt-5">
              <h3 className="font-semibold text-gray-800 mb-3 flex items-center gap-2">
                <Star className="w-4 h-4 fill-amber-400 text-amber-400" />
                Avaliações dos Leitores
              </h3>
              <div className="space-y-3">
                {mockReviews.map((review, i) => (
                  <div key={i} className="bg-gray-50 rounded-xl p-3">
                    <div className="flex items-center justify-between mb-1">
                      <div className="flex items-center gap-2">
                        <div className="w-7 h-7 bg-[#0F2A4A] rounded-full flex items-center justify-center text-white text-xs font-bold">
                          {review.name[0]}
                        </div>
                        <span className="text-sm font-semibold text-gray-700">{review.name}</span>
                      </div>
                      <div className="flex items-center gap-1.5">
                        <StarRating rating={review.rating} />
                        <span className="text-xs text-gray-400">{review.date}</span>
                      </div>
                    </div>
                    <p className="text-xs text-gray-600 leading-relaxed pl-9">{review.text}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
