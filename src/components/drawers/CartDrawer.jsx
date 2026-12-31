import { useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { X, Minus, Plus, Trash2, ShoppingBag, Truck, ArrowRight } from 'lucide-react';
import { useStore, FREE_SHIPPING_THRESHOLD } from '../../context/StoreContext';
import { formatPrice } from '../../utils/formatters';
import Button from '../ui/Button';

export default function CartDrawer() {
  const {
    cart,
    isCartOpen,
    setIsCartOpen,
    updateCartQty,
    removeFromCart,
    subtotal,
    cartCount,
  } = useStore();
  const navigate = useNavigate();

  useEffect(() => {
    if (!isCartOpen) return;
    document.body.style.overflow = 'hidden';
    const onKey = (e) => {
      if (e.key === 'Escape') setIsCartOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [isCartOpen, setIsCartOpen]);

  const remaining = Math.max(0, FREE_SHIPPING_THRESHOLD - subtotal);
  const progress = Math.min(100, (subtotal / FREE_SHIPPING_THRESHOLD) * 100);

  return (
    <AnimatePresence>
      {isCartOpen && (
        <div className="fixed inset-0 z-50 flex justify-end">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={() => setIsCartOpen(false)}
            className="absolute inset-0 bg-black/55 backdrop-blur-[2px]"
          />
          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 w-full max-w-[420px] h-full bg-white flex flex-col border-l border-[#E5E3DE]"
          >
            {/* Header */}
            <div className="flex items-center justify-between px-5 h-16 border-b border-[#E5E3DE]">
              <div className="flex items-center gap-2">
                <h2 className="font-display text-sm font-bold uppercase tracking-[0.14em]">
                  Your Bag
                </h2>
                <span className="text-[11px] font-mono text-[#737373]">({cartCount})</span>
              </div>
              <button
                type="button"
                onClick={() => setIsCartOpen(false)}
                aria-label="Close bag"
                className="p-2 -mr-2 hover:bg-[#F6F5F2] transition-colors"
              >
                <X size={19} strokeWidth={1.7} />
              </button>
            </div>

            {/* Free shipping meter */}
            {cart.length > 0 && (
              <div className="px-5 py-3 bg-[#F6F5F2] border-b border-[#E5E3DE]">
                <div className="flex items-center gap-2 text-[11px] font-medium text-[#0E0E0E] mb-2">
                  <Truck size={14} strokeWidth={1.6} />
                  {remaining === 0 ? (
                    <span>You unlocked <strong>Free Express Shipping</strong></span>
                  ) : (
                    <span>
                      Add <strong>{formatPrice(remaining)}</strong> more for free express shipping
                    </span>
                  )}
                </div>
                <div className="w-full h-1 bg-[#E0DDD6] overflow-hidden">
                  <div
                    className="h-full bg-[#0E0E0E] transition-all duration-500"
                    style={{ width: `${progress}%` }}
                  />
                </div>
              </div>
            )}

            {/* Items */}
            <div className="flex-1 overflow-y-auto px-5 py-4">
              {cart.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-center py-12">
                  <div className="h-14 w-14 border border-[#E5E3DE] flex items-center justify-center mb-4">
                    <ShoppingBag size={22} strokeWidth={1.4} className="text-[#737373]" />
                  </div>
                  <p className="font-display text-sm font-bold uppercase tracking-[0.1em]">
                    Your bag is empty
                  </p>
                  <p className="text-xs text-[#737373] mt-1.5 max-w-[220px]">
                    Explore our latest heavyweight drops and add pieces to your bag.
                  </p>
                  <Button
                    variant="primary"
                    size="sm"
                    className="mt-6"
                    onClick={() => {
                      setIsCartOpen(false);
                      navigate('/shop');
                    }}
                  >
                    Shop Collection
                  </Button>
                </div>
              ) : (
                <div className="divide-y divide-[#ECEAE6]">
                  {cart.map((item) => (
                    <div key={item.key} className="py-4 flex gap-3.5">
                      <Link
                        to={`/product/${item.slug}`}
                        onClick={() => setIsCartOpen(false)}
                        className="w-[76px] aspect-[3/4] bg-[#ECEAE6] shrink-0 overflow-hidden"
                      >
                        <img
                          src={item.image}
                          alt={item.name}
                          className="w-full h-full object-cover"
                        />
                      </Link>
                      <div className="flex-1 min-w-0 flex flex-col justify-between">
                        <div>
                          <div className="flex items-start justify-between gap-2">
                            <Link
                              to={`/product/${item.slug}`}
                              onClick={() => setIsCartOpen(false)}
                              className="text-[13px] font-medium text-[#0E0E0E] leading-snug line-clamp-1 hover:underline"
                            >
                              {item.name}
                            </Link>
                            <button
                              type="button"
                              onClick={() => removeFromCart(item.key)}
                              aria-label="Remove item"
                              className="text-[#8C8C8C] hover:text-[#0E0E0E] p-0.5 shrink-0"
                            >
                              <Trash2 size={14} strokeWidth={1.6} />
                            </button>
                          </div>
                          <p className="text-[11px] text-[#737373] uppercase tracking-[0.08em] mt-1">
                            {item.color} / Size {item.size}
                          </p>
                        </div>

                        <div className="flex items-center justify-between mt-3">
                          <div className="inline-flex items-center border border-[#E5E3DE]">
                            <button
                              type="button"
                              onClick={() => updateCartQty(item.key, -1)}
                              aria-label="Decrease quantity"
                              className="h-7 w-7 flex items-center justify-center hover:bg-[#F6F5F2]"
                            >
                              <Minus size={12} />
                            </button>
                            <span className="w-8 text-center text-[11px] font-mono">
                              {item.qty}
                            </span>
                            <button
                              type="button"
                              onClick={() => updateCartQty(item.key, 1)}
                              aria-label="Increase quantity"
                              className="h-7 w-7 flex items-center justify-center hover:bg-[#F6F5F2]"
                            >
                              <Plus size={12} />
                            </button>
                          </div>

                          <div className="text-right">
                            <p className="text-[13px] font-semibold text-[#0E0E0E]">
                              {formatPrice(item.price * item.qty)}
                            </p>
                            {item.mrp > item.price && (
                              <p className="text-[10px] text-[#8C8C8C] line-through">
                                {formatPrice(item.mrp * item.qty)}
                              </p>
                            )}
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Footer */}
            {cart.length > 0 && (
              <div className="p-5 border-t border-[#E5E3DE] bg-white space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-xs uppercase tracking-[0.14em] text-[#737373]">
                    Subtotal
                  </span>
                  <span className="font-display text-base font-bold">
                    {formatPrice(subtotal)}
                  </span>
                </div>
                <p className="text-[11px] text-[#737373]">
                  Taxes included. Promo codes & shipping calculated at checkout.
                </p>
                <div className="grid grid-cols-1 gap-2 pt-1">
                  <Button
                    variant="primary"
                    fullWidth
                    size="lg"
                    onClick={() => {
                      setIsCartOpen(false);
                      navigate('/checkout');
                    }}
                  >
                    Checkout Now
                    <ArrowRight size={15} />
                  </Button>
                  <Button
                    variant="outline"
                    fullWidth
                    size="sm"
                    onClick={() => {
                      setIsCartOpen(false);
                      navigate('/cart');
                    }}
                  >
                    View Full Bag
                  </Button>
                </div>
              </div>
            )}
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
}
