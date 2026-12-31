import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, CheckCircle2, Circle, MapPin, Truck } from 'lucide-react';
import { orderService } from '../services/orderService';
import { formatDate, formatPrice } from '../utils/formatters';
import Button from '../components/ui/Button';

export default function OrderDetailPage() {
  const { id } = useParams();
  const [order, setOrder] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    orderService
      .getOrderById(id)
      .then((res) => setOrder(res))
      .catch(() => setOrder(null))
      .finally(() => setLoading(false));
  }, [id]);

  if (loading) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-12 space-y-4">
        <div className="h-8 w-48 skeleton-shimmer" />
        <div className="h-64 skeleton-shimmer" />
      </div>
    );
  }

  if (!order) {
    return (
      <div className="max-w-md mx-auto px-4 py-24 text-center">
        <h1 className="font-display text-2xl font-bold uppercase">Order Not Found</h1>
        <Link to="/orders" className="inline-block mt-6">
          <Button variant="primary">Back To Orders</Button>
        </Link>
      </div>
    );
  }

  return (
    <div className="bg-white min-h-[80vh] pb-20">
      <div className="border-b border-[#E5E3DE] bg-[#F6F5F2]">
        <div className="max-w-[1040px] mx-auto px-4 sm:px-6 lg:px-10 py-8">
          <Link
            to="/orders"
            className="inline-flex items-center gap-1.5 text-[10px] font-mono uppercase tracking-[0.16em] text-[#737373] hover:text-[#0E0E0E] mb-3"
          >
            <ArrowLeft size={12} /> All Orders
          </Link>
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <h1 className="font-display text-2xl sm:text-3xl font-bold uppercase font-mono">
                {order.id}
              </h1>
              <p className="text-xs text-[#525252] mt-1">
                Placed on {formatDate(order.date)} · {order.status}
              </p>
            </div>
            <div className="flex items-center gap-2 text-xs font-mono text-[#525252]">
              <Truck size={14} /> AWB: {order.trackingNumber}
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-[1040px] mx-auto px-4 sm:px-6 lg:px-10 py-10 grid grid-cols-1 lg:grid-cols-12 gap-8">
        <div className="lg:col-span-7 space-y-8">
          {/* Tracking Timeline */}
          <section className="border border-[#E5E3DE] p-5 sm:p-6">
            <h2 className="font-display text-sm font-bold uppercase tracking-[0.14em] mb-5">
              Shipment Timeline
            </h2>
            <div className="space-y-5">
              {order.timeline.map((step, idx) => (
                <div key={idx} className="flex items-start gap-3.5">
                  {step.done ? (
                    <CheckCircle2 size={18} className="text-[#0E0E0E] shrink-0 mt-0.5" />
                  ) : (
                    <Circle size={18} className="text-[#C9C5BD] shrink-0 mt-0.5" />
                  )}
                  <div>
                    <p className={`text-sm font-semibold ${step.done ? 'text-[#0E0E0E]' : 'text-[#8C8C8C]'}`}>
                      {step.step}
                    </p>
                    <p className="text-[11px] font-mono text-[#737373] mt-0.5">{step.date}</p>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Items */}
          <section className="border border-[#E5E3DE] p-5 sm:p-6">
            <h2 className="font-display text-sm font-bold uppercase tracking-[0.14em] mb-4">
              Items ({order.items.length})
            </h2>
            <div className="divide-y divide-[#ECEAE6]">
              {order.items.map((item, idx) => (
                <div key={idx} className="py-4 flex gap-4">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-16 aspect-[3/4] object-cover bg-[#ECEAE6]"
                  />
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-semibold">{item.name}</p>
                    <p className="text-xs text-[#737373] mt-0.5">
                      {item.color} / Size {item.size} / Qty {item.qty}
                    </p>
                  </div>
                  <p className="text-sm font-semibold">{formatPrice(item.price * item.qty)}</p>
                </div>
              ))}
            </div>
          </section>
        </div>

        {/* Right Info */}
        <div className="lg:col-span-5 space-y-5">
          <div className="border border-[#E5E3DE] bg-[#F6F5F2]/60 p-5 sm:p-6 space-y-3 text-sm">
            <h2 className="font-display text-sm font-bold uppercase tracking-[0.14em] pb-2 border-b border-[#E5E3DE]">
              Payment Summary
            </h2>
            <div className="flex justify-between">
              <span className="text-[#525252]">Subtotal</span>
              <span>{formatPrice(order.subtotal)}</span>
            </div>
            {order.discount > 0 && (
              <div className="flex justify-between text-[#3F4A3C]">
                <span>Discount</span>
                <span>-{formatPrice(order.discount)}</span>
              </div>
            )}
            <div className="flex justify-between">
              <span className="text-[#525252]">Shipping</span>
              <span>{order.shipping === 0 ? 'FREE' : formatPrice(order.shipping)}</span>
            </div>
            <div className="flex justify-between pt-3 border-t border-[#E5E3DE] font-display text-base font-bold">
              <span>Total</span>
              <span>{formatPrice(order.total)}</span>
            </div>
            <p className="text-[11px] font-mono text-[#737373] pt-1">
              Paid via {order.paymentMethod}
            </p>
          </div>

          <div className="border border-[#E5E3DE] p-5 sm:p-6 space-y-2 text-xs text-[#525252]">
            <h2 className="font-display text-sm font-bold uppercase tracking-[0.14em] text-[#0E0E0E] flex items-center gap-2 mb-3">
              <MapPin size={14} /> Shipping Address
            </h2>
            <p className="font-semibold text-[#0E0E0E]">{order.address.name}</p>
            <p>{order.address.line1}</p>
            <p>
              {order.address.city}, {order.address.state} — {order.address.pincode}
            </p>
            <p className="pt-1 font-mono">{order.address.phone}</p>
          </div>
        </div>
      </div>
    </div>
  );
}
