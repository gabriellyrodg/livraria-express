// ============================================================
// LIVRARIA EXPRESS — Products Grid
// Filterable grid of book cards with sort options
// ============================================================

import { useState, useMemo } from 'react';
import { SlidersHorizontal, ChevronDown } from 'lucide-react';
import { books, categories } from '@/lib/data';
import BookCard from './BookCard';
import type { Book } from '@/lib/data';

interface ProductsGridProps {
  searchQuery: string;
  activeCategory: string;
  onCategoryChange: (cat: string) => void;
  onBookClick: (book: Book) => void;
}

type SortOption = 'relevance' | 'price-asc' | 'price-desc' | 'rating' | 'reviews';

const sortLabels: Record<SortOption, string> = {
  relevance: 'Relevância',
  'price-asc': 'Menor preço',
  'price-desc': 'Maior preço',
  rating: 'Melhor avaliação',
  reviews: 'Mais avaliados',
};

export default function ProductsGrid({ searchQuery, activeCategory, onCategoryChange, onBookClick }: ProductsGridProps) {
  const [sort, setSort] = useState<SortOption>('relevance');
  const [showSortMenu, setShowSortMenu] = useState(false);

  const filtered = useMemo(() => {
    let result = [...books];

    if (activeCategory) {
      result = result.filter(b => b.category === activeCategory);
    }

    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      result = result.filter(b =>
        b.title.toLowerCase().includes(q) ||
        b.author.toLowerCase().includes(q) ||
        b.category.toLowerCase().includes(q) ||
        b.tags.some(t => t.toLowerCase().includes(q))
      );
    }

    switch (sort) {
      case 'price-asc': return result.sort((a, b) => a.price - b.price);
      case 'price-desc': return result.sort((a, b) => b.price - a.price);
      case 'rating': return result.sort((a, b) => b.rating - a.rating);
      case 'reviews': return result.sort((a, b) => b.reviewCount - a.reviewCount);
      default: return result;
    }
  }, [searchQuery, activeCategory, sort]);

  const activeCategoryName = categories.find(c => c.id === activeCategory)?.name;

  return (
    <section id="produtos" className="py-10">
      <div className="container mx-auto px-4 max-w-7xl">
        {/* Header */}
        <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
          <div>
            <h2 className="section-title text-xl font-bold">
              {searchQuery
                ? `Resultados para "${searchQuery}"`
                : activeCategoryName
                  ? activeCategoryName
                  : 'Todos os Livros'}
            </h2>
            <p className="text-sm text-gray-500 mt-2">
              {filtered.length} {filtered.length === 1 ? 'livro encontrado' : 'livros encontrados'}
            </p>
          </div>

          {/* Filters row */}
          <div className="flex items-center gap-3">
            {/* Category pills */}
            <div className="hidden md:flex items-center gap-2 overflow-x-auto">
              <button
                onClick={() => onCategoryChange('')}
                className={`shrink-0 px-3 py-1.5 rounded-full text-xs font-semibold transition-all ${
                  !activeCategory
                    ? 'bg-[#0F2A4A] text-white'
                    : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                }`}
              >
                Todos
              </button>
              {categories.map(cat => (
                <button
                  key={cat.id}
                  onClick={() => onCategoryChange(cat.id)}
                  className={`shrink-0 px-3 py-1.5 rounded-full text-xs font-semibold transition-all ${
                    activeCategory === cat.id
                      ? 'bg-[#0F2A4A] text-white'
                      : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                  }`}
                >
                  {cat.icon} {cat.name}
                </button>
              ))}
            </div>

            {/* Sort */}
            <div className="relative">
              <button
                onClick={() => setShowSortMenu(v => !v)}
                className="flex items-center gap-2 px-3 py-2 border border-gray-200 rounded-lg text-sm text-gray-700 hover:border-gray-300 transition-colors bg-white"
              >
                <SlidersHorizontal className="w-4 h-4" />
                <span className="hidden sm:block">{sortLabels[sort]}</span>
                <ChevronDown className={`w-3 h-3 transition-transform ${showSortMenu ? 'rotate-180' : ''}`} />
              </button>
              {showSortMenu && (
                <div className="absolute right-0 top-full mt-1 bg-white border border-gray-100 rounded-xl shadow-lg py-1 w-44 z-20">
                  {(Object.keys(sortLabels) as SortOption[]).map(opt => (
                    <button
                      key={opt}
                      onClick={() => { setSort(opt); setShowSortMenu(false); }}
                      className={`w-full text-left px-4 py-2 text-sm transition-colors ${
                        sort === opt
                          ? 'bg-[#0F2A4A] text-white font-semibold'
                          : 'text-gray-700 hover:bg-gray-50'
                      }`}
                    >
                      {sortLabels[opt]}
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Grid */}
        {filtered.length > 0 ? (
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4 stagger-children">
            {filtered.map((book, i) => (
              <BookCard
                key={book.id}
                book={book}
                onClick={onBookClick}
                animationDelay={i * 50}
              />
            ))}
          </div>
        ) : (
          <div className="text-center py-20">
            <div className="text-5xl mb-4">📚</div>
            <h3 className="text-lg font-semibold text-gray-700 mb-2">Nenhum livro encontrado</h3>
            <p className="text-gray-500 text-sm mb-4">Tente buscar por outro termo ou categoria</p>
            <button
              onClick={() => onCategoryChange('')}
              className="bg-[#0F2A4A] text-white px-6 py-2 rounded-lg text-sm font-semibold hover:bg-[#1a3a5c] transition-colors"
            >
              Ver todos os livros
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
