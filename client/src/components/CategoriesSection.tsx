// ============================================================
// LIVRARIA EXPRESS — Categories Section
// Grid of category cards with hover animations
// ============================================================

import { categories } from '@/lib/data';

interface CategoriesSectionProps {
  activeCategory: string;
  onCategoryClick: (id: string) => void;
}

export default function CategoriesSection({ activeCategory, onCategoryClick }: CategoriesSectionProps) {
  return (
    <section className="py-10 bg-white border-b border-gray-100">
      <div className="container mx-auto px-4 max-w-7xl">
        <div className="flex items-center justify-between mb-6">
          <h2 className="section-title text-xl font-bold">Explorar por Categoria</h2>
          {activeCategory && (
            <button
              onClick={() => onCategoryClick('')}
              className="text-sm text-orange-500 hover:text-orange-600 font-medium transition-colors"
            >
              Ver todas →
            </button>
          )}
        </div>

        <div className="grid grid-cols-3 sm:grid-cols-6 gap-3">
          {categories.map((cat, i) => (
            <button
              key={cat.id}
              onClick={() => onCategoryClick(cat.id)}
              className={`category-card animate-fade-in-up ${
                activeCategory === cat.id
                  ? 'bg-[#0F2A4A] text-white border-[#0F2A4A]'
                  : ''
              }`}
              style={{ animationDelay: `${i * 50}ms` }}
            >
              <span className="text-2xl">{cat.icon}</span>
              <span className={`text-xs font-semibold text-center leading-tight ${
                activeCategory === cat.id ? 'text-white' : 'text-gray-700'
              }`}>
                {cat.name}
              </span>
              <span className={`text-xs ${
                activeCategory === cat.id ? 'text-white/70' : 'text-gray-400'
              }`}>
                {cat.count} livros
              </span>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
