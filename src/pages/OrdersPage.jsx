import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ChevronRight, Package } from 'lucide-react';
import { orderService } from '../services/orderService';
import { cn, formatDate, formatPrice } from '../utils/formatters';
import Button from '../components/ui/Button';

const STATUS_STYLE = {
  Delivered: 'bg-[#3F4A3C]/10 text-[#3F4A3C] border-[#3F4A3C]/25',
  'In Transit': 'bg-[#495A68]/10 text-[#495A68] border-[#495A68]/25',
  Confirmed: 'bg-[#0E0E0E] text-white border-[#0E0E0E]',
};

export default function OrdersPage() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    orderService
      .getOrders()
      .then((res) => setOrders(res))
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="bg-white min-h-[80vh] pb-20">
      <div className="border-b border-[#E5E3DE] bg-[#F6F5F2]">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 py-8">
          <p className="text-[10px] font-mono uppercase tracking-[0.2em] text-[#737373] mb-1">
            Order History
          </p>
          <h1 className="font-display text-3xl sm:text-4xl font-bold uppercase">My Orders</h1>
        </div>
      </div>

      <div className="max-w-[1040px] mx-auto px-4 sm:px-6 lg:px-10 py-10">
        {loading ? (
          <div className="space-y-4">
            {[1, 2].map((i) => (
              <div key={i} className="h-36 skeleton-shimmer" />
            ))}
          </div>
        ) : orders.length === 0 ? (
          <div className="py-20 text-center border border-dashed border-[#E5E3DE]">
            <Package size={24} className="mx-auto text-[#737373] mb-3" />
            <p className="font-display text-lg font-bold uppercase">No Orders Yet</p>
            <Link to="/shop" className="inline-block mt-5">
              <Button variant="primary">Shop Latest Drop</Button>
            </Link>
          </div>
        ) : (
          <div className="space-y-4">
            {orders.map((order) => (
              <Link
                key={order.id}
                to={`/orders/${order.id}`}
                className="block border border-[#E5E3DE] hover:border-[#0E0E0E] bg-white p-5 transition-colors"
              >
                <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-[#ECEAE6]">
                  <div className="space-y-0.5">
                    <p className="font-mono text-xs font-bold text-[#0E0E0E]">{order.id}</p>
                    <p className="text-[11px] text-[#737373]">Placed on {formatDate(order.date)}</p>
                  </div>
                  <div className="flex items-center gap-3">
                    <span
                      className={cn(
                        'px-2.5 py-1 border text-[10px] font-display font-bold uppercase tracking-[0.12em]',
                        STATUS_STYLE[order.status] || STATUS_STYLE.Confirmed
                      )}
                    >
                      {order.status}
                    </span>
                    <ChevronRight size={16} className="text-[#737373]" />
                  </div>
                </div>

                <div className="pt-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div className="flex items-center gap-2.5 overflow-x-auto no-scrollbar">
                    {order.items.map((item, idx) => (
                      <img
                        key={idx}
                        src={item.image}
                        alt={item.name}
                        className="w-14 aspect-[3/4] object-cover bg-[#ECEAE6] shrink-0"
                      />
                    ))}
                    <div className="ml-1 min-w-0">
                      <p className="text-sm font-medium truncate">
                        {order.items[0]?.name}
                        {order.items.length > 1 ? ` + ${order.items.length - 1} more` : ''}
                      </p>
                      <p className="text-xs text-[#737373]">{order.paymentMethod}</p>
                    </div>
                  </div>

                  <p className="font-display text-lg font-bold shrink-0">
                    {formatPrice(order.total)}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
