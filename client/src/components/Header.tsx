// ============================================================
// LIVRARIA EXPRESS — Header
// Navy #0F2A4A | Accent Orange | Space Grotesk font
// Fixed top nav with search, cart, and navigation
// ============================================================

import { useState, useRef, useEffect } from 'react';
import { ShoppingCart, User, Search, Menu, X, BookOpen, ChevronDown } from 'lucide-react';
import { useCart } from '@/contexts/CartContext';
import { books, categories } from '@/lib/data';
import type { Book } from '@/lib/data';

interface HeaderProps {
  onSearch: (query: string) => void;
  onCategoryFilter: (category: string) => void;
  activeCategory: string;
  onBookClick: (book: Book) => void;
  scrollToSection: (id: string) => void;
}

export default function Header({ onSearch, onCategoryFilter, activeCategory, onBookClick, scrollToSection }: HeaderProps) {
  const { totalItems, openCart } = useCart();
  const [searchQuery, setSearchQuery] = useState('');
  const [searchResults, setSearchResults] = useState<Book[]>([]);
  const [showResults, setShowResults] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [showCategories, setShowCategories] = useState(false);
  const [cartBounce, setCartBounce] = useState(false);
  const searchRef = useRef<HTMLDivElement>(null);

  // Bounce animation when cart updates
  useEffect(() => {
    if (totalItems > 0) {
      setCartBounce(true);
      const t = setTimeout(() => setCartBounce(false), 300);
      return () => clearTimeout(t);
    }
  }, [totalItems]);

  const handleSearch = (value: string) => {
    setSearchQuery(value);
    onSearch(value);
    if (value.trim().length > 1) {
      const results = books.filter(b =>
        b.title.toLowerCase().includes(value.toLowerCase()) ||
        b.author.toLowerCase().includes(value.toLowerCase()) ||
        b.category.toLowerCase().includes(value.toLowerCase())
      ).slice(0, 5);
      setSearchResults(results);
      setShowResults(true);
    } else {
      setShowResults(false);
    }
  };

  const handleResultClick = (book: Book) => {
    onBookClick(book);
    setSearchQuery('');
    setShowResults(false);
  };

  // Close search on outside click
  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (searchRef.current && !searchRef.current.contains(e.target as Node)) {
        setShowResults(false);
      }
    };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, []);

  const navLinks = [
    { label: 'Início', action: () => scrollToSection('inicio') },
    { label: 'Categorias', action: () => setShowCategories(v => !v), hasDropdown: true },
    { label: 'Ofertas', action: () => scrollToSection('ofertas') },
    { label: 'Mais Vendidos', action: () => scrollToSection('mais-vendidos') },
    { label: 'Vantagens', action: () => scrollToSection('vantagens') },
  ];

  return (
    <>
      {/* Top bar */}
      <div className="bg-[#0a1f38] text-white text-xs py-1.5 text-center">
        <span>🚚 Frete grátis em compras acima de R$ 99,00 — </span>
        <span className="text-orange-400 font-semibold">Aproveite!</span>
      </div>

      {/* Main header */}
      <header className="sticky top-0 z-50 bg-[#0F2A4A] shadow-lg">
        <div className="container mx-auto px-4 max-w-7xl">
          <div className="flex items-center gap-4 h-16">
            {/* Logo */}
            <button
              onClick={() => scrollToSection('inicio')}
              className="flex items-center gap-2 shrink-0 group"
            >
              <div className="w-9 h-9 bg-orange-500 rounded-lg flex items-center justify-center group-hover:bg-orange-400 transition-colors">
                <BookOpen className="w-5 h-5 text-white" />
              </div>
              <div className="hidden sm:block">
                <div className="text-white font-bold text-lg leading-none" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
                  Livraria
                </div>
                <div className="text-orange-400 font-bold text-sm leading-none tracking-widest uppercase">
                  Express
                </div>
              </div>
            </button>

            {/* Search bar */}
            <div ref={searchRef} className="flex-1 relative max-w-2xl">
              <div className="flex items-center bg-white rounded-lg overflow-hidden">
                <input
                  type="text"
                  value={searchQuery}
                  onChange={e => handleSearch(e.target.value)}
                  placeholder="Buscar livros, autores, categorias..."
                  className="flex-1 px-4 py-2.5 text-sm text-gray-800 outline-none bg-transparent"
                  onFocus={() => searchQuery.length > 1 && setShowResults(true)}
                />
                <button className="px-4 py-2.5 bg-orange-500 hover:bg-orange-600 transition-colors">
                  <Search className="w-4 h-4 text-white" />
                </button>
              </div>

              {/* Search dropdown */}
              {showResults && searchResults.length > 0 && (
                <div className="absolute top-full left-0 right-0 mt-1 bg-white rounded-lg shadow-xl border border-gray-100 overflow-hidden z-50">
                  {searchResults.map(book => (
                    <button
                      key={book.id}
                      onClick={() => handleResultClick(book)}
                      className="w-full flex items-center gap-3 px-4 py-3 hover:bg-gray-50 transition-colors text-left"
                    >
                      <img src={book.cover} alt={book.title} className="w-8 h-11 object-cover rounded" />
                      <div className="flex-1 min-w-0">
                        <div className="text-sm font-semibold text-gray-800 truncate">{book.title}</div>
                        <div className="text-xs text-gray-500">{book.author}</div>
                      </div>
                      <div className="text-sm font-bold text-orange-500 shrink-0">
                        R$ {book.price.toFixed(2).replace('.', ',')}
                      </div>
                    </button>
                  ))}
                </div>
              )}
              {showResults && searchResults.length === 0 && searchQuery.length > 1 && (
                <div className="absolute top-full left-0 right-0 mt-1 bg-white rounded-lg shadow-xl border border-gray-100 p-4 text-center text-sm text-gray-500 z-50">
                  Nenhum livro encontrado para "{searchQuery}"
                </div>
              )}
            </div>

            {/* Actions */}
            <div className="flex items-center gap-2 shrink-0">
              <button className="hidden sm:flex items-center gap-1.5 text-white hover:text-orange-400 transition-colors px-3 py-2 rounded-lg hover:bg-white/10">
                <User className="w-5 h-5" />
                <span className="text-sm font-medium">Entrar</span>
              </button>

              <button
                onClick={openCart}
                className="relative flex items-center gap-1.5 text-white hover:text-orange-400 transition-colors px-3 py-2 rounded-lg hover:bg-white/10"
              >
                <div className={`relative ${cartBounce ? 'cart-pulse' : ''}`}>
                  <ShoppingCart className="w-5 h-5" />
                  {totalItems > 0 && (
                    <span className="absolute -top-2 -right-2 bg-orange-500 text-white text-xs w-5 h-5 rounded-full flex items-center justify-center font-bold">
                      {totalItems > 9 ? '9+' : totalItems}
                    </span>
                  )}
                </div>
                <span className="hidden sm:block text-sm font-medium">Carrinho</span>
              </button>

              <button
                className="sm:hidden text-white p-2"
                onClick={() => setMobileMenuOpen(v => !v)}
              >
                {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </button>
            </div>
          </div>

          {/* Desktop nav */}
          <nav className="hidden sm:flex items-center gap-1 pb-2 relative">
            {navLinks.map(link => (
              <div key={link.label} className="relative">
                <button
                  onClick={link.action}
                  className={`flex items-center gap-1 px-3 py-1.5 rounded-md text-sm font-medium transition-colors ${
                    link.label === 'Categorias' && showCategories
                      ? 'bg-white/20 text-white'
                      : 'text-white/80 hover:text-white hover:bg-white/10'
                  }`}
                >
                  {link.label}
                  {link.hasDropdown && <ChevronDown className={`w-3 h-3 transition-transform ${showCategories ? 'rotate-180' : ''}`} />}
                </button>
              </div>
            ))}

            {/* Categories dropdown */}
            {showCategories && (
              <div className="absolute top-full left-0 mt-1 bg-white rounded-xl shadow-xl border border-gray-100 p-3 grid grid-cols-2 gap-2 w-72 z-50">
                <button
                  onClick={() => { onCategoryFilter(''); setShowCategories(false); }}
                  className={`text-left px-3 py-2 rounded-lg text-sm transition-colors col-span-2 font-semibold ${
                    activeCategory === '' ? 'bg-[#0F2A4A] text-white' : 'hover:bg-gray-50 text-gray-700'
                  }`}
                >
                  Todas as Categorias
                </button>
                {categories.map(cat => (
                  <button
                    key={cat.id}
                    onClick={() => { onCategoryFilter(cat.id); setShowCategories(false); scrollToSection('produtos'); }}
                    className={`text-left px-3 py-2 rounded-lg text-sm transition-colors ${
                      activeCategory === cat.id ? 'bg-[#0F2A4A] text-white' : 'hover:bg-gray-50 text-gray-700'
                    }`}
                  >
                    <span className="mr-1">{cat.icon}</span> {cat.name}
                  </button>
                ))}
              </div>
            )}
          </nav>
        </div>

        {/* Mobile menu */}
        {mobileMenuOpen && (
          <div className="sm:hidden bg-[#0a1f38] border-t border-white/10 px-4 py-3 space-y-1">
            {navLinks.map(link => (
              <button
                key={link.label}
                onClick={() => { link.action(); setMobileMenuOpen(false); }}
                className="w-full text-left px-3 py-2.5 text-white/80 hover:text-white hover:bg-white/10 rounded-lg text-sm font-medium transition-colors"
              >
                {link.label}
              </button>
            ))}
            <button className="w-full text-left px-3 py-2.5 text-white/80 hover:text-white hover:bg-white/10 rounded-lg text-sm font-medium transition-colors flex items-center gap-2">
              <User className="w-4 h-4" /> Entrar / Criar conta
            </button>
          </div>
        )}
      </header>
    </>
  );
}
