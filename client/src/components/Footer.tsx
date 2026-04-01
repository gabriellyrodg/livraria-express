// ============================================================
// LIVRARIA EXPRESS — Footer
// Company info, links, social media, copyright
// ============================================================

import { BookOpen, Instagram, Facebook, Twitter, Youtube } from 'lucide-react';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#0a1f38] text-white">
      {/* Newsletter strip */}
      <div className="bg-orange-500 py-8">
        <div className="container mx-auto px-4 max-w-7xl">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <div>
              <h3 className="font-bold text-lg text-white" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
                Receba novidades e ofertas exclusivas
              </h3>
              <p className="text-white/80 text-sm">Cadastre seu e-mail e fique por dentro de tudo</p>
            </div>
            <div className="flex gap-2 w-full sm:w-auto">
              <input
                type="email"
                placeholder="seu@email.com"
                className="flex-1 sm:w-64 px-4 py-2.5 rounded-lg text-gray-800 text-sm outline-none"
              />
              <button className="bg-[#0F2A4A] hover:bg-[#1a3a5c] text-white font-semibold px-5 py-2.5 rounded-lg text-sm transition-colors whitespace-nowrap">
                Cadastrar
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Main footer */}
      <div className="py-12">
        <div className="container mx-auto px-4 max-w-7xl">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {/* Brand */}
            <div>
              <div className="flex items-center gap-2 mb-4">
                <div className="w-9 h-9 bg-orange-500 rounded-lg flex items-center justify-center">
                  <BookOpen className="w-5 h-5 text-white" />
                </div>
                <div>
                  <div className="text-white font-bold text-lg leading-none" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>Livraria</div>
                  <div className="text-orange-400 font-bold text-sm leading-none tracking-widest uppercase">Express</div>
                </div>
              </div>
              <p className="text-white/60 text-sm leading-relaxed mb-4">
                Sua livraria online com os melhores títulos, preços acessíveis e entrega rápida para todo o Brasil.
              </p>
              <div className="flex gap-3">
                {[Instagram, Facebook, Twitter, Youtube].map((Icon, i) => (
                  <button
                    key={i}
                    className="w-8 h-8 bg-white/10 hover:bg-orange-500 rounded-lg flex items-center justify-center transition-colors"
                  >
                    <Icon className="w-4 h-4 text-white" />
                  </button>
                ))}
              </div>
            </div>

            {/* Links */}
            <div>
              <h4 className="font-bold text-sm uppercase tracking-wide text-white/90 mb-4">Categorias</h4>
              <ul className="space-y-2">
                {['Romance', 'Ficção Científica', 'Fantasia', 'Terror', 'Desenvolvimento Pessoal', 'Acadêmicos'].map(cat => (
                  <li key={cat}>
                    <button className="text-white/60 hover:text-orange-400 text-sm transition-colors">
                      {cat}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            {/* Info */}
            <div>
              <h4 className="font-bold text-sm uppercase tracking-wide text-white/90 mb-4">Institucional</h4>
              <ul className="space-y-2">
                {['Sobre Nós', 'Política de Privacidade', 'Termos de Uso', 'Trocas e Devoluções', 'Perguntas Frequentes', 'Blog Literário'].map(link => (
                  <li key={link}>
                    <button className="text-white/60 hover:text-orange-400 text-sm transition-colors">
                      {link}
                    </button>
                  </li>
                ))}
              </ul>
            </div>


          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-white/10 py-4">
        <div className="container mx-auto px-4 max-w-7xl flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-white/40">
          <p>© {currentYear} Livraria Express. Todos os direitos reservados.</p>
          <p>Projeto acadêmico fictício — Gabrielly, Carlos Filipe, Maria Eduarda, Maria Luiza e Juliano</p>
        </div>
      </div>
    </footer>
  );
}
