// ============================================================
// LIVRARIA EXPRESS — Advantages Section
// Cards with icons, hover animations, scroll reveal
// ============================================================

import { useEffect, useRef, useState } from 'react';
import { advantages } from '@/lib/data';

export default function AdvantagesSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.2 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section id="vantagens" ref={sectionRef} className="py-14 bg-[#0F2A4A] relative overflow-hidden">
      {/* Decorative background pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-0 left-0 w-64 h-64 rounded-full bg-orange-400 -translate-x-1/2 -translate-y-1/2" />
        <div className="absolute bottom-0 right-0 w-96 h-96 rounded-full bg-orange-400 translate-x-1/3 translate-y-1/3" />
      </div>

      <div className="container mx-auto px-4 max-w-7xl relative">
        {/* Header */}
        <div className="text-center mb-10">
          <h2
            className={`text-2xl sm:text-3xl font-bold text-white mb-3 transition-all duration-700 ${
              visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
            }`}
            style={{ fontFamily: 'Space Grotesk, sans-serif' }}
          >
            Por que comprar na Livraria Express?
          </h2>
          <p
            className={`text-white/70 text-base max-w-xl mx-auto transition-all duration-700 delay-100 ${
              visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
            }`}
          >
            Oferecemos a melhor experiência de compra de livros online, com qualidade e praticidade.
          </p>
        </div>

        {/* Cards grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {advantages.map((adv, i) => (
            <div
              key={adv.title}
              className={`group bg-white/10 hover:bg-white/20 border border-white/10 hover:border-orange-400/50 rounded-xl p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl ${
                visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
              }`}
              style={{
                transitionDelay: visible ? `${i * 80}ms` : '0ms',
                transitionProperty: 'opacity, transform, background-color, border-color, box-shadow',
              }}
            >
              {/* Icon */}
              <div className="w-12 h-12 bg-orange-500/20 group-hover:bg-orange-500 rounded-xl flex items-center justify-center mb-4 transition-all duration-300">
                <span className="text-2xl">{adv.icon}</span>
              </div>

              <h3 className="text-white font-bold text-base mb-2" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
                {adv.title}
              </h3>
              <p className="text-white/65 text-sm leading-relaxed">
                {adv.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
