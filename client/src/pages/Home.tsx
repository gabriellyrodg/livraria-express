// ============================================================
// LIVRARIA EXPRESS — Home Page
// Integrates all sections: Header, Banner, Categories, Products,
// Highlights, Advantages, Cart, Product Modal, Footer
// ============================================================

import { useState, useCallback, useRef } from 'react';
import Header from '@/components/Header';
import HeroBanner from '@/components/HeroBanner';
import CategoriesSection from '@/components/CategoriesSection';
import ProductsGrid from '@/components/ProductsGrid';
import HighlightsSection from '@/components/HighlightsSection';
import AdvantagesSection from '@/components/AdvantagesSection';
import CartDrawer from '@/components/CartDrawer';
import ProductModal from '@/components/ProductModal';
import Footer from '@/components/Footer';
import type { Book } from '@/lib/data';
import PromoStrip from '@/components/PromoStrip';

export default function Home() {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState('');
  const [selectedBook, setSelectedBook] = useState<Book | null>(null);

  // Section refs for smooth scrolling
  const sectionRefs = useRef<Record<string, HTMLElement | null>>({});

  const scrollToSection = useCallback((id: string) => {
    const el = document.getElementById(id);
    if (el) {
      const headerHeight = 120; // header + top bar
      const top = el.getBoundingClientRect().top + window.scrollY - headerHeight;
      window.scrollTo({ top, behavior: 'smooth' });
    }
  }, []);

  const handleSearch = useCallback((query: string) => {
    setSearchQuery(query);
    if (query.trim()) {
      setActiveCategory('');
      setTimeout(() => scrollToSection('produtos'), 100);
    }
  }, [scrollToSection]);

  const handleCategoryFilter = useCallback((category: string) => {
    setActiveCategory(category);
    setSearchQuery('');
    if (category) {
      setTimeout(() => scrollToSection('produtos'), 100);
    }
  }, [scrollToSection]);

  const handleBookClick = useCallback((book: Book) => {
    setSelectedBook(book);
  }, []);

  const handleCloseModal = useCallback(() => {
    setSelectedBook(null);
  }, []);

  const handleBannerCta = useCallback((slideId: number) => {
    if (slideId === 1) {
      scrollToSection('produtos');
    } else if (slideId === 2) {
      handleCategoryFilter('');
      setTimeout(() => scrollToSection('ofertas'), 100);
    } else if (slideId === 3) {
      setTimeout(() => scrollToSection('mais-vendidos'), 100);
    }
  }, [scrollToSection, handleCategoryFilter]);

  return (
    <div className="min-h-screen flex flex-col">
      {/* Header */}
      <Header
        onSearch={handleSearch}
        onCategoryFilter={handleCategoryFilter}
        activeCategory={activeCategory}
        onBookClick={handleBookClick}
        scrollToSection={scrollToSection}
      />

      {/* Main content */}
      <main className="flex-1">
        {/* Hero Banner */}
        <HeroBanner onCtaClick={handleBannerCta} />

        {/* Promo Strip */}
        <PromoStrip />

        {/* Categories */}
        <CategoriesSection
          activeCategory={activeCategory}
          onCategoryClick={handleCategoryFilter}
        />

        {/* Products Grid */}
        <section id="ofertas">
          <ProductsGrid
            searchQuery={searchQuery}
            activeCategory={activeCategory}
            onCategoryChange={handleCategoryFilter}
            onBookClick={handleBookClick}
          />
        </section>

        {/* Highlights: Bestsellers, New, Promo */}
        <HighlightsSection onBookClick={handleBookClick} />

        {/* Mid-page promo banner */}
        <section className="py-0">
          <div className="relative overflow-hidden bg-[#0F2A4A] py-12">
            <div className="absolute inset-0 opacity-10">
              <div className="absolute top-0 right-0 w-80 h-80 rounded-full bg-orange-400 translate-x-1/3 -translate-y-1/3" />
              <div className="absolute bottom-0 left-0 w-60 h-60 rounded-full bg-orange-400 -translate-x-1/3 translate-y-1/3" />
            </div>
            <div className="container mx-auto px-4 max-w-7xl relative">
              <div className="flex flex-col md:flex-row items-center justify-between gap-6">
                <div>
                  <div className="text-orange-400 text-sm font-bold uppercase tracking-widest mb-2">Oferta Especial</div>
                  <h2 className="text-white text-2xl sm:text-3xl font-bold mb-2" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
                    Frete Grátis em Pedidos Acima de R$ 99
                  </h2>
                  <p className="text-white/70">Aproveite nossa seleção completa com entrega para todo o Brasil</p>
                </div>
                <button
                  onClick={() => scrollToSection('produtos')}
                  className="shrink-0 bg-orange-500 hover:bg-orange-600 text-white font-bold px-8 py-3.5 rounded-xl transition-all hover:scale-105 active:scale-95 shadow-lg"
                >
                  Ver Todos os Livros
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* Advantages */}
        <AdvantagesSection />
      </main>

      {/* Footer */}
      <Footer />

      {/* Cart Drawer */}
      <CartDrawer />

      {/* Product Modal */}
      {selectedBook && (
        <ProductModal book={selectedBook} onClose={handleCloseModal} />
      )}
    </div>
  );
}
