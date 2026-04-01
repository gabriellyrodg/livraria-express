// ============================================================
// LIVRARIA EXPRESS — Cart Drawer
// Slide-in cart panel with item management and checkout
// ============================================================

import { X, ShoppingCart, Trash2, Plus, Minus, Package } from 'lucide-react';
import { useCart } from '@/contexts/CartContext';
import { toast } from 'sonner';

export default function CartDrawer() {
  const { items, isOpen, closeCart, removeFromCart, updateQuantity, totalPrice, totalItems, clearCart } = useCart();

  const handleCheckout = () => {
    toast.success('Pedido realizado com sucesso! 🎉', {
      description: 'Em breve você receberá um e-mail de confirmação.',
      duration: 4000,
    });
    clearCart();
    closeCart();
  };

  return (
    <>
      {/* Overlay */}
      <div
        className={`overlay ${isOpen ? 'active' : ''}`}
        onClick={closeCart}
      />

      {/* Drawer */}
      <div className={`cart-drawer ${isOpen ? 'open' : ''} flex flex-col`}>
        {/* Header */}
        <div className="flex items-center justify-between px-5 py-4 border-b border-gray-100 bg-[#0F2A4A]">
          <div className="flex items-center gap-2 text-white">
            <ShoppingCart className="w-5 h-5" />
            <h2 className="font-bold text-lg" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
              Carrinho
            </h2>
            {totalItems > 0 && (
              <span className="bg-orange-500 text-white text-xs font-bold px-2 py-0.5 rounded-full">
                {totalItems}
              </span>
            )}
          </div>
          <button
            onClick={closeCart}
            className="text-white/70 hover:text-white transition-colors p-1 rounded-lg hover:bg-white/10"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Items */}
        <div className="flex-1 overflow-y-auto px-4 py-3">
          {items.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full text-center py-12">
              <div className="w-20 h-20 bg-gray-100 rounded-full flex items-center justify-center mb-4">
                <ShoppingCart className="w-8 h-8 text-gray-400" />
              </div>
              <h3 className="font-semibold text-gray-700 mb-1">Seu carrinho está vazio</h3>
              <p className="text-sm text-gray-400 mb-5">Adicione livros para continuar</p>
              <button
                onClick={closeCart}
                className="bg-[#0F2A4A] text-white px-6 py-2.5 rounded-lg text-sm font-semibold hover:bg-[#1a3a5c] transition-colors"
              >
                Explorar Livros
              </button>
            </div>
          ) : (
            <div className="space-y-3">
              {items.map(item => (
                <div
                  key={item.book.id}
                  className="flex gap-3 p-3 bg-gray-50 rounded-xl border border-gray-100 animate-fade-in-up"
                >
                  {/* Cover */}
                  <img
                    src={item.book.cover}
                    alt={item.book.title}
                    className="w-14 h-20 object-cover rounded-lg shrink-0"
                  />

                  {/* Info */}
                  <div className="flex-1 min-w-0">
                    <h4 className="font-semibold text-sm text-gray-800 line-clamp-2 leading-tight mb-1">
                      {item.book.title}
                    </h4>
                    <p className="text-xs text-gray-500 mb-2">{item.book.author}</p>

                    <div className="flex items-center justify-between">
                      {/* Quantity controls */}
                      <div className="flex items-center gap-1 bg-white border border-gray-200 rounded-lg">
                        <button
                          onClick={() => updateQuantity(item.book.id, item.quantity - 1)}
                          className="w-7 h-7 flex items-center justify-center text-gray-600 hover:text-[#0F2A4A] hover:bg-gray-50 rounded-l-lg transition-colors"
                        >
                          <Minus className="w-3 h-3" />
                        </button>
                        <span className="w-7 text-center text-sm font-semibold text-gray-800">
                          {item.quantity}
                        </span>
                        <button
                          onClick={() => updateQuantity(item.book.id, item.quantity + 1)}
                          className="w-7 h-7 flex items-center justify-center text-gray-600 hover:text-[#0F2A4A] hover:bg-gray-50 rounded-r-lg transition-colors"
                        >
                          <Plus className="w-3 h-3" />
                        </button>
                      </div>

                      <div className="text-right">
                        <div className="text-sm font-bold text-[#0F2A4A]">
                          R$ {(item.book.price * item.quantity).toFixed(2).replace('.', ',')}
                        </div>
                        {item.quantity > 1 && (
                          <div className="text-xs text-gray-400">
                            R$ {item.book.price.toFixed(2).replace('.', ',')} cada
                          </div>
                        )}
                      </div>
                    </div>
                  </div>

                  {/* Remove */}
                  <button
                    onClick={() => removeFromCart(item.book.id)}
                    className="shrink-0 text-gray-300 hover:text-red-400 transition-colors p-1"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Footer */}
        {items.length > 0 && (
          <div className="border-t border-gray-100 px-5 py-4 bg-white">
            {/* Shipping info */}
            <div className="flex items-center gap-2 bg-green-50 border border-green-100 rounded-lg px-3 py-2 mb-4">
              <Package className="w-4 h-4 text-green-600 shrink-0" />
              <span className="text-xs text-green-700 font-medium">
                {totalPrice >= 99
                  ? '✓ Frete grátis aplicado!'
                  : `Faltam R$ ${(99 - totalPrice).toFixed(2).replace('.', ',')} para frete grátis`}
              </span>
            </div>

            {/* Totals */}
            <div className="space-y-1.5 mb-4">
              <div className="flex justify-between text-sm text-gray-600">
                <span>Subtotal ({totalItems} {totalItems === 1 ? 'item' : 'itens'})</span>
                <span>R$ {totalPrice.toFixed(2).replace('.', ',')}</span>
              </div>
              <div className="flex justify-between text-sm text-gray-600">
                <span>Frete</span>
                <span className={totalPrice >= 99 ? 'text-green-600 font-semibold' : ''}>
                  {totalPrice >= 99 ? 'Grátis' : 'R$ 12,90'}
                </span>
              </div>
              <div className="border-t border-gray-100 pt-2 flex justify-between font-bold text-base text-gray-900">
                <span>Total</span>
                <span>
                  R$ {(totalPrice + (totalPrice >= 99 ? 0 : 12.90)).toFixed(2).replace('.', ',')}
                </span>
              </div>
            </div>

            {/* CTA */}
            <button
              onClick={handleCheckout}
              className="w-full bg-orange-500 hover:bg-orange-600 text-white font-bold py-3.5 rounded-xl transition-all duration-200 hover:scale-[1.02] active:scale-[0.98] shadow-md"
            >
              Finalizar Compra
            </button>

            <button
              onClick={clearCart}
              className="w-full text-gray-400 hover:text-gray-600 text-xs mt-2 py-1 transition-colors"
            >
              Limpar carrinho
            </button>
          </div>
        )}
      </div>
    </>
  );
}
