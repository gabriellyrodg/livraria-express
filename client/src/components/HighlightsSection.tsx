// ============================================================
// LIVRARIA EXPRESS — Highlights Section
// Tabs: Mais Vendidos | Lançamentos | Promoções
// ============================================================

import { useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { books } from '@/lib/data';
import BookCard from './BookCard';
import type { Book } from '@/lib/data';

interface HighlightsSectionProps {
  onBookClick: (book: Book) => void;
}

type Tab = 'bestsellers' | 'new' | 'promo';

const tabs: { id: Tab; label: string; emoji: string }[] = [
  { id: 'bestsellers', label: 'Mais Vendidos', emoji: '🏆' },
  { id: 'new', label: 'Lançamentos', emoji: '✨' },
  { id: 'promo', label: 'Promoções', emoji: '🔥' },
];

export default function HighlightsSection({ onBookClick }: HighlightsSectionProps) {
  const [activeTab, setActiveTab] = useState<Tab>('bestsellers');

  const tabBooks: Record<Tab, Book[]> = {
    bestsellers: books.filter(b => b.badge === 'bestseller' || b.reviewCount > 200),
    new: books.filter(b => b.badge === 'novo'),
    promo: books.filter(b => b.badge === 'promo'),
  };

  const displayed = tabBooks[activeTab];

  return (
    <section id="mais-vendidos" className="py-12 bg-gray-50">
      <div className="container mx-auto px-4 max-w-7xl">
        {/* Header with tabs */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
          <h2 className="section-title text-xl font-bold">Destaques</h2>

          <div className="flex bg-white rounded-xl p-1 border border-gray-200 shadow-sm w-fit">
            {tabs.map(tab => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center gap-1.5 px-4 py-2 rounded-lg text-sm font-semibold transition-all duration-200 ${
                  activeTab === tab.id
                    ? 'bg-[#0F2A4A] text-white shadow-sm'
                    : 'text-gray-600 hover:text-gray-900'
                }`}
              >
                <span>{tab.emoji}</span>
                <span className="hidden sm:block">{tab.label}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Books grid */}
        {displayed.length > 0 ? (
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4 stagger-children">
            {displayed.map((book, i) => (
              <BookCard
                key={book.id}
                book={book}
                onClick={onBookClick}
                animationDelay={i * 60}
              />
            ))}
          </div>
        ) : (
          <div className="text-center py-12 text-gray-400">
            <div className="text-4xl mb-3">📖</div>
            <p>Nenhum livro nesta categoria no momento.</p>
          </div>
        )}
      </div>
    </section>
  );
}
