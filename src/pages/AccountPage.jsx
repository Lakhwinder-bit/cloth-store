import { Link, useNavigate } from 'react-router-dom';
import { Package, Heart, MapPin, LogOut, ChevronRight, User } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import Button from '../components/ui/Button';

export default function AccountPage() {
  const { user, logoutUser, wishlist } = useStore();
  const navigate = useNavigate();

  if (!user) {
    return (
      <div className="max-w-md mx-auto px-4 py-24 text-center">
        <div className="inline-flex h-14 w-14 border border-[#E5E3DE] bg-[#F6F5F2] items-center justify-center mb-4">
          <User size={22} strokeWidth={1.5} />
        </div>
        <h1 className="font-display text-2xl font-bold uppercase">Sign In Required</h1>
        <p className="text-sm text-[#737373] mt-2">
          Sign in to view your orders, saved addresses, and membership perks.
        </p>
        <Link to="/login" className="inline-block mt-6">
          <Button variant="primary" size="lg">Sign In / Register</Button>
        </Link>
      </div>
    );
  }

  return (
    <div className="bg-white min-h-[80vh] pb-20">
      <div className="border-b border-[#E5E3DE] bg-[#F6F5F2]">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 py-10 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <p className="text-[10px] font-mono uppercase tracking-[0.22em] text-[#A64B2A] mb-1.5">
              {user.tier} · Since {user.memberSince}
            </p>
            <h1 className="font-display text-3xl sm:text-4xl font-bold uppercase">
              {user.name}
            </h1>
            <p className="text-sm text-[#525252] mt-1">{user.email}</p>
          </div>
          <Button
            variant="outline"
            size="sm"
            onClick={() => {
              logoutUser();
              navigate('/');
            }}
          >
            <LogOut size={14} /> Sign Out
          </Button>
        </div>
      </div>

      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 py-10">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-5">
          <Link
            to="/orders"
            className="group p-6 border border-[#E5E3DE] hover:border-[#0E0E0E] bg-white transition-colors flex flex-col justify-between gap-8"
          >
            <div className="flex items-center justify-between">
              <Package size={22} strokeWidth={1.5} />
              <ChevronRight size={16} className="text-[#737373] group-hover:translate-x-1 transition-transform" />
            </div>
            <div>
              <h2 className="font-display text-lg font-bold uppercase">My Orders</h2>
              <p className="text-xs text-[#737373] mt-1">Track live shipments, invoices & exchanges.</p>
            </div>
          </Link>

          <Link
            to="/wishlist"
            className="group p-6 border border-[#E5E3DE] hover:border-[#0E0E0E] bg-white transition-colors flex flex-col justify-between gap-8"
          >
            <div className="flex items-center justify-between">
              <Heart size={22} strokeWidth={1.5} />
              <span className="font-mono text-xs text-[#737373]">{wishlist.length} saved</span>
            </div>
            <div>
              <h2 className="font-display text-lg font-bold uppercase">Wishlist</h2>
              <p className="text-xs text-[#737373] mt-1">Pieces saved for your next pickup.</p>
            </div>
          </Link>

          <div className="p-6 border border-[#E5E3DE] bg-[#F6F5F2]/60 flex flex-col justify-between gap-6">
            <MapPin size={22} strokeWidth={1.5} />
            <div>
              <h2 className="font-display text-lg font-bold uppercase">Default Address</h2>
              {user.addresses?.[0] ? (
                <p className="text-xs text-[#525252] mt-1.5 leading-relaxed">
                  {user.addresses[0].line1}, {user.addresses[0].city} — {user.addresses[0].pincode}
                </p>
              ) : (
                <p className="text-xs text-[#737373] mt-1">Added automatically at checkout.</p>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
