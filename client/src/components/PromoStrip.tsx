// ============================================================
// LIVRARIA EXPRESS — Promo Strip
// Stats bar between hero and categories
// ============================================================

const stats = [
  { icon: '📚', value: '10.000+', label: 'Títulos disponíveis' },
  { icon: '🚚', value: '2-3 dias', label: 'Entrega rápida' },
  { icon: '⭐', value: '4.8/5', label: 'Avaliação média' },
  { icon: '🔒', value: '100%', label: 'Compra segura' },
];

export default function PromoStrip() {
  return (
    <div className="bg-white border-b border-gray-100 shadow-sm">
      <div className="container mx-auto px-4 max-w-7xl">
        <div className="grid grid-cols-2 md:grid-cols-4 divide-x divide-gray-100">
          {stats.map((stat, i) => (
            <div
              key={i}
              className="flex items-center gap-3 py-4 px-4 hover:bg-gray-50 transition-colors"
            >
              <span className="text-2xl shrink-0">{stat.icon}</span>
              <div>
                <div className="font-bold text-[#0F2A4A] text-sm" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
                  {stat.value}
                </div>
                <div className="text-xs text-gray-500">{stat.label}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
