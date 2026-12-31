import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Minus, Plus, Trash2, Tag, Truck, ArrowRight, ShoppingBag, X } from 'lucide-react';
import { useStore, FREE_SHIPPING_THRESHOLD } from '../context/StoreContext';
import { formatPrice } from '../utils/formatters';
import Button from '../components/ui/Button';

export default function CartPage() {
  const {
    cart,
    updateCartQty,
    removeFromCart,
    subtotal,
    mrpTotal,
    discount,
    shipping,
    total,
    coupon,
    applyCoupon,
    removeCoupon,
  } = useStore();

  const [couponInput, setCouponInput] = useState('');
  const [couponError, setCouponError] = useState('');
  const [couponLoading, setCouponLoading] = useState(false);
  const navigate = useNavigate();

  const remaining = Math.max(0, FREE_SHIPPING_THRESHOLD - subtotal);
  const savings = mrpTotal - subtotal + discount;

  const handleApplyCoupon = async (e) => {
    e.preventDefault();
    if (!couponInput.trim()) return;
    setCouponLoading(true);
    setCouponError('');
    try {
      await applyCoupon(couponInput);
      setCouponInput('');
    } catch (err) {
      setCouponError(err.message);
    } finally {
      setCouponLoading(false);
    }
  };

  if (cart.length === 0) {
    return (
      <div className="max-w-lg mx-auto px-4 py-24 text-center">
        <div className="inline-flex h-16 w-16 border border-[#E5E3DE] items-center justify-center mb-5 bg-[#F6F5F2]">
          <ShoppingBag size={24} strokeWidth={1.4} className="text-[#737373]" />
        </div>
        <h1 className="font-display text-2xl sm:text-3xl font-bold uppercase">Your Bag Is Empty</h1>
        <p className="text-sm text-[#737373] mt-2">
          Add heavyweight hoodies, tees, or outerwear to start building your uniform.
        </p>
        <Link to="/shop" className="inline-block mt-7">
          <Button variant="primary" size="lg">
            Continue Shopping
          </Button>
        </Link>
      </div>
    );
  }

  return (
    <div className="bg-white min-h-[80vh] pb-28 lg:pb-16">
      <div className="border-b border-[#E5E3DE] bg-[#F6F5F2]">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 py-8">
          <p className="text-[10px] font-mono uppercase tracking-[0.2em] text-[#737373] mb-1">
            Review Selection
          </p>
          <h1 className="font-display text-3xl sm:text-4xl font-bold uppercase">
            Shopping Bag ({cart.reduce((s, i) => s + i.qty, 0)})
          </h1>
        </div>
      </div>

      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 py-8 lg:py-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
          {/* Items List */}
          <div className="lg:col-span-8 space-y-4">
            {/* Free shipping banner */}
            <div className="p-4 bg-[#F6F5F2] border border-[#E5E3DE]">
              <div className="flex items-center gap-2 text-xs font-medium mb-2">
                <Truck size={15} strokeWidth={1.6} />
                {remaining === 0 ? (
                  <span>Your order qualifies for <strong>Free Express Shipping</strong>.</span>
                ) : (
                  <span>
                    Add <strong>{formatPrice(remaining)}</strong> more to unlock Free Express Shipping.
                  </span>
                )}
              </div>
              <div className="w-full h-1 bg-[#E0DDD6]">
                <div
                  className="h-full bg-[#0E0E0E] transition-all duration-500"
                  style={{ width: `${Math.min(100, (subtotal / FREE_SHIPPING_THRESHOLD) * 100)}%` }}
                />
              </div>
            </div>

            <div className="border-t border-[#E5E3DE] divide-y divide-[#E5E3DE]">
              {cart.map((item) => (
                <div key={item.key} className="py-5 flex gap-4 sm:gap-5">
                  <Link
                    to={`/product/${item.slug}`}
                    className="w-24 sm:w-28 aspect-[3/4] bg-[#ECEAE6] shrink-0 overflow-hidden"
                  >
                    <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                  </Link>

                  <div className="flex-1 min-w-0 flex flex-col justify-between">
                    <div>
                      <div className="flex items-start justify-between gap-3">
                        <Link
                          to={`/product/${item.slug}`}
                          className="font-display text-sm sm:text-base font-bold uppercase tracking-[0.02em] hover:underline"
                        >
                          {item.name}
                        </Link>
                        <button
                          type="button"
                          onClick={() => removeFromCart(item.key)}
                          aria-label="Remove item"
                          className="text-[#8C8C8C] hover:text-[#0E0E0E] p-1"
                        >
                          <Trash2 size={16} strokeWidth={1.6} />
                        </button>
                      </div>

                      <div className="flex flex-wrap items-center gap-x-4 gap-y-1 mt-1.5 text-xs text-[#737373] uppercase tracking-[0.08em]">
                        <span className="flex items-center gap-1.5">
                          <span
                            className="h-2.5 w-2.5 rounded-full border border-black/15"
                            style={{ backgroundColor: item.colorHex }}
                          />
                          {item.color}
                        </span>
                        <span>Size {item.size}</span>
                      </div>
                    </div>

                    <div className="flex items-end justify-between gap-4 mt-4">
                      <div className="inline-flex items-center border border-[#E5E3DE]">
                        <button
                          type="button"
                          onClick={() => updateCartQty(item.key, -1)}
                          aria-label="Decrease quantity"
                          className="h-9 w-9 flex items-center justify-center hover:bg-[#F6F5F2]"
                        >
                          <Minus size={13} />
                        </button>
                        <span className="w-10 text-center text-xs font-mono">{item.qty}</span>
                        <button
                          type="button"
                          onClick={() => updateCartQty(item.key, 1)}
                          aria-label="Increase quantity"
                          className="h-9 w-9 flex items-center justify-center hover:bg-[#F6F5F2]"
                        >
                          <Plus size={13} />
                        </button>
                      </div>

                      <div className="text-right">
                        <p className="font-display text-base font-bold">
                          {formatPrice(item.price * item.qty)}
                        </p>
                        {item.mrp > item.price && (
                          <p className="text-xs text-[#8C8C8C] line-through">
                            {formatPrice(item.mrp * item.qty)}
                          </p>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Summary Sidebar */}
          <div className="lg:col-span-4">
            <div className="lg:sticky lg:top-[116px] border border-[#E5E3DE] bg-[#F6F5F2]/55 p-5 sm:p-6 space-y-5">
              <h2 className="font-display text-base font-bold uppercase tracking-[0.12em] pb-3 border-b border-[#E5E3DE]">
                Order Summary
              </h2>

              {/* Coupon box */}
              <div className="space-y-2">
                <p className="text-[10px] font-mono uppercase tracking-[0.16em] text-[#737373] flex items-center gap-1.5">
                  <Tag size={12} /> Promo Code
                </p>
                {coupon ? (
                  <div className="flex items-center justify-between px-3 py-2.5 bg-white border border-[#0E0E0E]">
                    <div>
                      <p className="font-mono text-xs font-bold">{coupon.code}</p>
                      <p className="text-[10px] text-[#3F4A3C]">{coupon.label}</p>
                    </div>
                    <button type="button" onClick={removeCoupon} className="p-1 hover:bg-[#F6F5F2]">
                      <X size={14} />
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleApplyCoupon} className="flex gap-2">
                    <input
                      type="text"
                      value={couponInput}
                      onChange={(e) => setCouponInput(e.target.value.toUpperCase())}
                      placeholder="ARKIV10 or FLAT500"
                      className="flex-1 h-10 px-3 bg-white border border-[#D4D1C9] focus:border-[#0E0E0E] text-xs font-mono uppercase focus:outline-none"
                    />
                    <Button type="submit" variant="outline" size="sm" loading={couponLoading} className="h-10">
                      Apply
                    </Button>
                  </form>
                )}
                {couponError && <p className="text-[11px] text-[#A64B2A]">{couponError}</p>}
              </div>

              {/* Calculation rows */}
              <div className="space-y-2.5 text-sm border-t border-[#E5E3DE] pt-4">
                <div className="flex justify-between">
                  <span className="text-[#525252]">Bag Subtotal</span>
                  <span className="font-medium">{formatPrice(subtotal)}</span>
                </div>
                {discount > 0 && (
                  <div className="flex justify-between text-[#3F4A3C]">
                    <span>Coupon ({coupon?.code})</span>
                    <span>-{formatPrice(discount)}</span>
                  </div>
                )}
                <div className="flex justify-between">
                  <span className="text-[#525252]">Express Shipping</span>
                  <span className={shipping === 0 ? 'text-[#3F4A3C] font-medium' : ''}>
                    {shipping === 0 ? 'FREE' : formatPrice(shipping)}
                  </span>
                </div>
                <div className="flex justify-between pt-3 border-t border-[#E5E3DE] font-display text-lg font-bold">
                  <span>Total</span>
                  <span>{formatPrice(total)}</span>
                </div>
                {savings > 0 && (
                  <p className="text-[11px] text-[#3F4A3C] font-medium">
                    You save {formatPrice(savings)} on this order.
                  </p>
                )}
              </div>

              <Button
                variant="primary"
                size="lg"
                fullWidth
                onClick={() => navigate('/checkout')}
              >
                Proceed To Checkout
                <ArrowRight size={15} />
              </Button>

              <p className="text-[10px] text-[#737373] text-center font-mono uppercase tracking-[0.08em]">
                14-day returns · Encrypted checkout · Pan-India delivery
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile Sticky Checkout Bar */}
      <div className="lg:hidden fixed bottom-0 inset-x-0 z-30 bg-white border-t border-[#E5E3DE] px-4 py-3 pb-safe-b flex items-center justify-between gap-3">
        <div>
          <p className="text-[10px] font-mono uppercase text-[#737373]">Total</p>
          <p className="font-display text-lg font-bold leading-none">{formatPrice(total)}</p>
        </div>
        <Button variant="primary" size="lg" className="flex-1" onClick={() => navigate('/checkout')}>
          Checkout <ArrowRight size={15} />
        </Button>
      </div>
    </div>
  );
}
