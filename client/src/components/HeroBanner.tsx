// ============================================================
// LIVRARIA EXPRESS — Hero Banner com Carrossel
// Full-width cinematic banner with auto-sliding
// ============================================================

import { useState, useEffect, useCallback } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { bannerSlides } from '@/lib/data';

interface HeroBannerProps {
  onCtaClick: (slideId: number) => void;
}

export default function HeroBanner({ onCtaClick }: HeroBannerProps) {
  const [current, setCurrent] = useState(0);
  const [isTransitioning, setIsTransitioning] = useState(false);

  const goTo = useCallback((index: number) => {
    if (isTransitioning) return;
    setIsTransitioning(true);
    setCurrent(index);
    setTimeout(() => setIsTransitioning(false), 600);
  }, [isTransitioning]);

  const next = useCallback(() => goTo((current + 1) % bannerSlides.length), [current, goTo]);
  const prev = useCallback(() => goTo((current - 1 + bannerSlides.length) % bannerSlides.length), [current, goTo]);

  // Auto-advance
  useEffect(() => {
    const timer = setInterval(next, 5000);
    return () => clearInterval(timer);
  }, [next]);

  const slide = bannerSlides[current];

  return (
    <section id="inicio" className="relative overflow-hidden" style={{ height: 'clamp(320px, 55vw, 520px)' }}>
      {/* Background images */}
      {bannerSlides.map((s, i) => (
        <div
          key={s.id}
          className="absolute inset-0 transition-opacity duration-700"
          style={{ opacity: i === current ? 1 : 0 }}
        >
          <img
            src={s.image}
            alt={s.title}
            className="w-full h-full object-cover"
          />
          {/* Gradient overlay — dark on left for text readability */}
          <div className="absolute inset-0 hero-overlay" />
        </div>
      ))}

      {/* Content */}
      <div className="relative h-full flex items-center">
        <div className="container mx-auto px-4 max-w-7xl">
          <div className="max-w-xl">
            {/* Badge */}
            <div
              key={`badge-${current}`}
              className="inline-block bg-orange-500 text-white text-xs font-bold px-3 py-1 rounded-full mb-4 animate-fade-in-up"
            >
              {slide.badge}
            </div>

            {/* Title */}
            <h1
              key={`title-${current}`}
              className="text-white text-3xl sm:text-4xl lg:text-5xl font-bold leading-tight mb-3 animate-fade-in-up"
              style={{ fontFamily: 'Space Grotesk, sans-serif', animationDelay: '50ms' }}
            >
              {slide.title}
            </h1>

            {/* Subtitle */}
            <p
              key={`sub-${current}`}
              className="text-white/85 text-base sm:text-lg mb-6 animate-fade-in-up"
              style={{ animationDelay: '100ms' }}
            >
              {slide.subtitle}
            </p>

            {/* CTA */}
            <button
              key={`cta-${current}`}
              onClick={() => onCtaClick(slide.id)}
              className="bg-orange-500 hover:bg-orange-600 text-white font-bold px-8 py-3 rounded-lg transition-all duration-200 hover:scale-105 active:scale-95 shadow-lg animate-fade-in-up"
              style={{ animationDelay: '150ms' }}
            >
              {slide.cta}
            </button>
          </div>
        </div>
      </div>

      {/* Navigation arrows */}
      <button
        onClick={prev}
        className="absolute left-4 top-1/2 -translate-y-1/2 w-10 h-10 bg-black/30 hover:bg-black/50 text-white rounded-full flex items-center justify-center transition-all backdrop-blur-sm"
      >
        <ChevronLeft className="w-5 h-5" />
      </button>
      <button
        onClick={next}
        className="absolute right-4 top-1/2 -translate-y-1/2 w-10 h-10 bg-black/30 hover:bg-black/50 text-white rounded-full flex items-center justify-center transition-all backdrop-blur-sm"
      >
        <ChevronRight className="w-5 h-5" />
      </button>

      {/* Dots */}
      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2">
        {bannerSlides.map((_, i) => (
          <button
            key={i}
            onClick={() => goTo(i)}
            className={`transition-all duration-300 rounded-full ${
              i === current
                ? 'w-8 h-2 bg-orange-500'
                : 'w-2 h-2 bg-white/50 hover:bg-white/80'
            }`}
          />
        ))}
      </div>
    </section>
  );
}
