// ============================================================
// LIVRARIA EXPRESS — BookCard Component
// Product card with cover, rating, price, and add-to-cart
// ============================================================

import { ShoppingCart, Star } from 'lucide-react';
import { useState } from 'react';
import { useCart } from '@/contexts/CartContext';
import type { Book } from '@/lib/data';
import { toast } from 'sonner';

interface BookCardProps {
  book: Book;
  onClick: (book: Book) => void;
  animationDelay?: number;
}

function StarRating({ rating }: { rating: number }) {
  return (
    <div className="flex items-center gap-0.5">
      {[1, 2, 3, 4, 5].map(star => (
        <Star
          key={star}
          className={`w-3 h-3 ${star <= Math.round(rating) ? 'fill-amber-400 text-amber-400' : 'text-gray-200 fill-gray-200'}`}
        />
      ))}
    </div>
  );
}

export default function BookCard({ book, onClick, animationDelay = 0 }: BookCardProps) {
  const { addToCart } = useCart();
  const [adding, setAdding] = useState(false);

  const handleAddToCart = (e: React.MouseEvent) => {
    e.stopPropagation();
    setAdding(true);
    addToCart(book);
    toast.success(`"${book.title}" adicionado ao carrinho!`, {
      duration: 2000,
      position: 'bottom-right',
    });
    setTimeout(() => setAdding(false), 600);
  };

  const discount = book.originalPrice
    ? Math.round((1 - book.price / book.originalPrice) * 100)
    : null;

  return (
    <div
      className="book-card group cursor-pointer animate-fade-in-up"
      style={{ animationDelay: `${animationDelay}ms` }}
      onClick={() => onClick(book)}
    >
      {/* Cover */}
      <div className="relative overflow-hidden bg-gray-100" style={{ paddingTop: '140%' }}>
        <img
          src={book.cover}
          alt={book.title}
          className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
          loading="lazy"
        />

        {/* Badge */}
        {book.badge && (
          <div className="absolute top-2 left-2">
            <span className={`badge-${book.badge}`}>
              {book.badge === 'promo' ? `−${discount}%` : book.badge === 'novo' ? 'Novo' : 'Bestseller'}
            </span>
          </div>
        )}

        {/* Quick add overlay */}
        <div className="absolute inset-0 bg-[#0F2A4A]/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
          <button
            onClick={handleAddToCart}
            className="bg-orange-500 hover:bg-orange-600 text-white font-semibold px-5 py-2 rounded-lg text-sm transition-all transform translate-y-4 group-hover:translate-y-0 duration-300 flex items-center gap-2"
          >
            <ShoppingCart className="w-4 h-4" />
            Adicionar
          </button>
        </div>
      </div>

      {/* Info */}
      <div className="p-3">
        <h3 className="font-semibold text-sm text-gray-900 line-clamp-2 leading-tight mb-1 group-hover:text-[#0F2A4A] transition-colors">
          {book.title}
        </h3>
        <p className="text-xs text-gray-500 mb-2">{book.author}</p>

        {/* Rating */}
        <div className="flex items-center gap-1.5 mb-2">
          <StarRating rating={book.rating} />
          <span className="text-xs text-gray-400">({book.reviewCount})</span>
        </div>

        {/* Price */}
        <div className="flex items-end justify-between gap-2">
          <div>
            {book.originalPrice && (
              <div className="text-xs text-gray-400 line-through">
                R$ {book.originalPrice.toFixed(2).replace('.', ',')}
              </div>
            )}
            <div className="text-base font-bold text-[#0F2A4A]">
              R$ {book.price.toFixed(2).replace('.', ',')}
            </div>
          </div>

          <button
            onClick={handleAddToCart}
            className={`shrink-0 w-8 h-8 rounded-lg flex items-center justify-center transition-all duration-200 ${
              adding
                ? 'bg-green-500 scale-110'
                : 'bg-[#0F2A4A] hover:bg-orange-500'
            }`}
          >
            <ShoppingCart className="w-4 h-4 text-white" />
          </button>
        </div>
      </div>
    </div>
  );
}
