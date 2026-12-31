import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ShieldCheck, Truck, CreditCard, Smartphone, Banknote, CheckCircle2, Lock } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { orderService } from '../services/orderService';
import { cn, formatPrice } from '../utils/formatters';
import Button from '../components/ui/Button';

const SHIPPING_METHODS = [
  { id: 'express', label: 'Express Air Shipping', desc: '2–3 business days (BlueDart Air)', fee: 0 },
  { id: 'priority', label: 'Priority Next-Day Dispatch', desc: '1–2 business days (Metro cities)', fee: 199 },
];

const PAYMENT_METHODS = [
  { id: 'upi', label: 'UPI / GPay / PhonePe', desc: 'Instant zero-fee payment', icon: Smartphone },
  { id: 'card', label: 'Credit / Debit Card', desc: 'Visa, Mastercard, RuPay', icon: CreditCard },
  { id: 'cod', label: 'Cash on Delivery', desc: 'Pay in cash or UPI on arrival', icon: Banknote },
];

export default function CheckoutPage() {
  const { cart, subtotal, discount, shipping, total, clearCart, user } = useStore();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    email: user?.email || '',
    phone: user?.phone?.replace('+91 ', '') || '',
    firstName: user?.name?.split(' ')[0] || '',
    lastName: user?.name?.split(' ')[1] || '',
    line1: user?.addresses?.[0]?.line1 || '',
    city: user?.addresses?.[0]?.city || '',
    state: user?.addresses?.[0]?.state || '',
    pincode: user?.addresses?.[0]?.pincode || '',
  });
  const [shipMethod, setShipMethod] = useState('express');
  const [paymentMethod, setPaymentMethod] = useState('upi');
  const [placing, setPlacing] = useState(false);
  const [error, setError] = useState('');
  const [confirmedOrder, setConfirmedOrder] = useState(null);

  const shipFee = shipMethod === 'priority' ? 199 : shipping;
  const finalTotal = Math.max(0, total - shipping + shipFee);

  const updateField = (k, v) => setForm((prev) => ({ ...prev, [k]: v }));

  const handlePlaceOrder = async (e) => {
    e.preventDefault();
    setError('');
    if (!form.email || !form.phone || !form.firstName || !form.line1 || !form.city || !form.pincode) {
      setError('Please complete all required shipping details.');
      return;
    }

    setPlacing(true);
    try {
      const paymentObj = PAYMENT_METHODS.find((p) => p.id === paymentMethod);
      const order = await orderService.createOrder({
        address: {
          name: `${form.firstName} ${form.lastName}`.trim(),
          phone: form.phone,
          line1: form.line1,
          city: form.city,
          state: form.state || 'India',
          pincode: form.pincode,
        },
        items: cart,
        subtotal,
        discount,
        shipping: shipFee,
        total: finalTotal,
        paymentMethodLabel: paymentObj?.label || 'UPI',
      });
      setConfirmedOrder(order);
      clearCart();
    } catch (err) {
      setError(err.message || 'Could not place order. Please try again.');
    } finally {
      setPlacing(false);
    }
  };

  if (confirmedOrder) {
    return (
      <div className="max-w-xl mx-auto px-4 py-16 sm:py-24 text-center">
        <div className="inline-flex h-16 w-16 bg-[#0E0E0E] text-white items-center justify-center mb-6">
          <CheckCircle2 size={28} strokeWidth={1.6} />
        </div>
        <p className="text-[10px] font-mono uppercase tracking-[0.22em] text-[#3F4A3C] mb-2">
          Order Confirmed
        </p>
        <h1 className="font-display text-3xl sm:text-4xl font-bold uppercase">
          Thank You For Your Drop
        </h1>
        <p className="text-sm text-[#525252] mt-3">
          Order <span className="font-mono font-bold text-[#0E0E0E]">{confirmedOrder.id}</span> has been placed and will ship from our Bengaluru studio within 24 hours.
        </p>
        <div className="mt-8 border border-[#E5E3DE] bg-[#F6F5F2] p-5 text-left text-xs space-y-2">
          <div className="flex justify-between">
            <span className="text-[#737373] uppercase font-mono">Total Paid</span>
            <span className="font-display font-bold text-sm">{formatPrice(confirmedOrder.total)}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-[#737373] uppercase font-mono">Payment</span>
            <span>{confirmedOrder.paymentMethod}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-[#737373] uppercase font-mono">Tracking ID</span>
            <span className="font-mono">{confirmedOrder.trackingNumber}</span>
          </div>
        </div>
        <div className="flex flex-col sm:flex-row gap-3 justify-center mt-8">
          <Link to={`/orders/${confirmedOrder.id}`}>
            <Button variant="primary" size="lg">Track Order</Button>
          </Link>
          <Link to="/shop">
            <Button variant="outline" size="lg">Continue Shopping</Button>
          </Link>
        </div>
      </div>
    );
  }

  if (cart.length === 0) {
    return (
      <div className="max-w-md mx-auto px-4 py-24 text-center">
        <h1 className="font-display text-2xl font-bold uppercase">No Items To Checkout</h1>
        <p className="text-sm text-[#737373] mt-2">Your bag is currently empty.</p>
        <Button variant="primary" className="mt-6" onClick={() => navigate('/shop')}>
          Explore Drops
        </Button>
      </div>
    );
  }

  const inputCls =
    'w-full h-11 px-3.5 bg-white border border-[#D4D1C9] focus:border-[#0E0E0E] text-sm placeholder:text-[#9A9A96] focus:outline-none transition-colors';

  return (
    <div className="bg-white min-h-[85vh] pb-20">
      <div className="border-b border-[#E5E3DE] bg-[#F6F5F2]">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 py-6 flex items-center justify-between">
          <div>
            <p className="text-[10px] font-mono uppercase tracking-[0.2em] text-[#737373]">
              Encrypted Checkout
            </p>
            <h1 className="font-display text-2xl sm:text-3xl font-bold uppercase">Checkout</h1>
          </div>
          <div className="hidden sm:flex items-center gap-1.5 text-[11px] font-mono uppercase text-[#525252]">
            <Lock size={13} /> 256-Bit SSL Secured
          </div>
        </div>
      </div>

      <form
        onSubmit={handlePlaceOrder}
        className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 py-8 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12"
      >
        {/* Left Form Steps */}
        <div className="lg:col-span-7 space-y-8">
          {/* 1. Contact */}
          <section className="space-y-4">
            <h2 className="font-display text-sm font-bold uppercase tracking-[0.14em] flex items-center gap-2 border-b border-[#E5E3DE] pb-2.5">
              <span className="h-5 w-5 bg-[#0E0E0E] text-white text-[10px] font-mono flex items-center justify-center">
                1
              </span>
              Contact Information
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              <input
                type="email"
                required
                value={form.email}
                onChange={(e) => updateField('email', e.target.value)}
                placeholder="Email address *"
                className={inputCls}
              />
              <input
                type="tel"
                required
                value={form.phone}
                onChange={(e) => updateField('phone', e.target.value)}
                placeholder="Mobile number (+91) *"
                className={inputCls}
              />
            </div>
          </section>

          {/* 2. Delivery Address */}
          <section className="space-y-4">
            <h2 className="font-display text-sm font-bold uppercase tracking-[0.14em] flex items-center gap-2 border-b border-[#E5E3DE] pb-2.5">
              <span className="h-5 w-5 bg-[#0E0E0E] text-white text-[10px] font-mono flex items-center justify-center">
                2
              </span>
              Delivery Address
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              <input
                type="text"
                required
                value={form.firstName}
                onChange={(e) => updateField('firstName', e.target.value)}
                placeholder="First name *"
                className={inputCls}
              />
              <input
                type="text"
                value={form.lastName}
                onChange={(e) => updateField('lastName', e.target.value)}
                placeholder="Last name"
                className={inputCls}
              />
              <input
                type="text"
                required
                value={form.line1}
                onChange={(e) => updateField('line1', e.target.value)}
                placeholder="Flat / House No., Street, Landmark *"
                className={cn(inputCls, 'sm:col-span-2')}
              />
              <input
                type="text"
                required
                value={form.city}
                onChange={(e) => updateField('city', e.target.value)}
                placeholder="City *"
                className={inputCls}
              />
              <div className="grid grid-cols-2 gap-3">
                <input
                  type="text"
                  value={form.state}
                  onChange={(e) => updateField('state', e.target.value)}
                  placeholder="State"
                  className={inputCls}
                />
                <input
                  type="text"
                  required
                  maxLength={6}
                  inputMode="numeric"
                  value={form.pincode}
                  onChange={(e) => updateField('pincode', e.target.value.replace(/\D/g, ''))}
                  placeholder="PIN Code *"
                  className={inputCls}
                />
              </div>
            </div>
          </section>

          {/* 3. Shipping Method */}
          <section className="space-y-4">
            <h2 className="font-display text-sm font-bold uppercase tracking-[0.14em] flex items-center gap-2 border-b border-[#E5E3DE] pb-2.5">
              <span className="h-5 w-5 bg-[#0E0E0E] text-white text-[10px] font-mono flex items-center justify-center">
                3
              </span>
              Shipping Method
            </h2>
            <div className="space-y-2.5">
              {SHIPPING_METHODS.map((m) => (
                <button
                  key={m.id}
                  type="button"
                  onClick={() => setShipMethod(m.id)}
                  className={cn(
                    'w-full p-4 border text-left flex items-center justify-between gap-4 transition-colors',
                    shipMethod === m.id
                      ? 'border-[#0E0E0E] bg-[#F6F5F2]'
                      : 'border-[#E5E3DE] hover:border-[#0E0E0E]/50'
                  )}
                >
                  <div className="flex items-start gap-3">
                    <Truck size={18} strokeWidth={1.5} className="mt-0.5 shrink-0" />
                    <div>
                      <p className="text-sm font-semibold">{m.label}</p>
                      <p className="text-xs text-[#737373]">{m.desc}</p>
                    </div>
                  </div>
                  <span className="font-display text-xs font-bold uppercase">
                    {m.fee === 0 ? (shipping === 0 ? 'FREE' : formatPrice(shipping)) : formatPrice(m.fee)}
                  </span>
                </button>
              ))}
            </div>
          </section>

          {/* 4. Payment Method */}
          <section className="space-y-4">
            <h2 className="font-display text-sm font-bold uppercase tracking-[0.14em] flex items-center gap-2 border-b border-[#E5E3DE] pb-2.5">
              <span className="h-5 w-5 bg-[#0E0E0E] text-white text-[10px] font-mono flex items-center justify-center">
                4
              </span>
              Payment Method
            </h2>
            <div className="space-y-2.5">
              {PAYMENT_METHODS.map(({ id, label, desc, icon: Icon }) => (
                <button
                  key={id}
                  type="button"
                  onClick={() => setPaymentMethod(id)}
                  className={cn(
                    'w-full p-4 border text-left flex items-center justify-between transition-colors',
                    paymentMethod === id
                      ? 'border-[#0E0E0E] bg-[#F6F5F2]'
                      : 'border-[#E5E3DE] hover:border-[#0E0E0E]/50'
                  )}
                >
                  <div className="flex items-center gap-3">
                    <Icon size={18} strokeWidth={1.6} />
                    <div>
                      <p className="text-sm font-semibold">{label}</p>
                      <p className="text-xs text-[#737373]">{desc}</p>
                    </div>
                  </div>
                  <span
                    className={cn(
                      'h-4 w-4 rounded-full border flex items-center justify-center',
                      paymentMethod === id ? 'border-[#0E0E0E]' : 'border-[#C9C5BD]'
                    )}
                  >
                    {paymentMethod === id && <span className="h-2 w-2 rounded-full bg-[#0E0E0E]" />}
                  </span>
                </button>
              ))}
            </div>
          </section>

          {error && (
            <p className="p-3 bg-[#A64B2A]/10 border border-[#A64B2A]/30 text-xs text-[#A64B2A]">
              {error}
            </p>
          )}
        </div>

        {/* Right Summary */}
        <div className="lg:col-span-5">
          <div className="lg:sticky lg:top-[116px] border border-[#E5E3DE] bg-[#F6F5F2]/60 p-5 sm:p-6 space-y-5">
            <h2 className="font-display text-sm font-bold uppercase tracking-[0.14em] border-b border-[#E5E3DE] pb-3">
              Order Summary ({cart.length})
            </h2>

            <div className="max-h-72 overflow-y-auto divide-y divide-[#E5E3DE] pr-1">
              {cart.map((item) => (
                <div key={item.key} className="py-3 flex gap-3">
                  <div className="relative w-14 aspect-[3/4] bg-[#ECEAE6] shrink-0">
                    <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                    <span className="absolute -top-1.5 -right-1.5 h-5 min-w-[20px] px-1 bg-[#0E0E0E] text-white text-[10px] font-mono flex items-center justify-center">
                      {item.qty}
                    </span>
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-xs font-semibold truncate">{item.name}</p>
                    <p className="text-[11px] text-[#737373] mt-0.5">
                      {item.color} / {item.size}
                    </p>
                  </div>
                  <p className="text-xs font-semibold">{formatPrice(item.price * item.qty)}</p>
                </div>
              ))}
            </div>

            <div className="space-y-2 text-sm border-t border-[#E5E3DE] pt-4">
              <div className="flex justify-between">
                <span className="text-[#525252]">Subtotal</span>
                <span>{formatPrice(subtotal)}</span>
              </div>
              {discount > 0 && (
                <div className="flex justify-between text-[#3F4A3C]">
                  <span>Discount</span>
                  <span>-{formatPrice(discount)}</span>
                </div>
              )}
              <div className="flex justify-between">
                <span className="text-[#525252]">Shipping</span>
                <span>{shipFee === 0 ? 'FREE' : formatPrice(shipFee)}</span>
              </div>
              <div className="flex justify-between pt-3 border-t border-[#E5E3DE] font-display text-lg font-bold">
                <span>Payable</span>
                <span>{formatPrice(finalTotal)}</span>
              </div>
            </div>

            <Button type="submit" variant="primary" size="lg" fullWidth loading={placing}>
              Place Order · {formatPrice(finalTotal)}
            </Button>

            <div className="flex items-center justify-center gap-2 text-[11px] text-[#737373]">
              <ShieldCheck size={14} />
              <span>100% Authentic · Easy 14-day exchanges</span>
            </div>
          </div>
        </div>
      </form>
    </div>
  );
}
