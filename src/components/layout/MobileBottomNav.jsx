import { Link, useLocation } from 'react-router-dom';
import { Home, LayoutGrid, Search, Heart, User } from 'lucide-react';
import { useStore } from '../../context/StoreContext';
import { cn } from '../../utils/formatters';

export default function MobileBottomNav() {
  const location = useLocation();
  const { setIsSearchOpen, wishlist, user } = useStore();

  // Hide on PDP and Checkout where sticky action bars live
  const hideBar =
    location.pathname.startsWith('/product/') ||
    location.pathname === '/checkout' ||
    location.pathname === '/cart';

  if (hideBar) return null;

  const isActive = (path) =>
    path === '/' ? location.pathname === '/' : location.pathname.startsWith(path);

  return (
    <nav
      aria-label="Mobile quick navigation"
      className="lg:hidden fixed bottom-0 inset-x-0 z-30 bg-white/95 backdrop-blur-md border-t border-[#E5E3DE] pb-safe-b"
    >
      <div className="grid grid-cols-5 h-14">
        <Link
          to="/"
          className={cn(
            'flex flex-col items-center justify-center gap-0.5 text-[9px] font-display uppercase tracking-[0.08em]',
            isActive('/') ? 'text-[#0E0E0E] font-bold' : 'text-[#737373]'
          )}
        >
          <Home size={18} strokeWidth={isActive('/') ? 2 : 1.5} />
          <span>Home</span>
        </Link>

        <Link
          to="/shop"
          className={cn(
            'flex flex-col items-center justify-center gap-0.5 text-[9px] font-display uppercase tracking-[0.08em]',
            isActive('/shop') ? 'text-[#0E0E0E] font-bold' : 'text-[#737373]'
          )}
        >
          <LayoutGrid size={18} strokeWidth={isActive('/shop') ? 2 : 1.5} />
          <span>Shop</span>
        </Link>

        <button
          type="button"
          onClick={() => setIsSearchOpen(true)}
          className="flex flex-col items-center justify-center gap-0.5 text-[9px] font-display uppercase tracking-[0.08em] text-[#737373]"
        >
          <Search size={18} strokeWidth={1.5} />
          <span>Search</span>
        </button>

        <Link
          to="/wishlist"
          className={cn(
            'relative flex flex-col items-center justify-center gap-0.5 text-[9px] font-display uppercase tracking-[0.08em]',
            isActive('/wishlist') ? 'text-[#0E0E0E] font-bold' : 'text-[#737373]'
          )}
        >
          <span className="relative">
            <Heart size={18} strokeWidth={isActive('/wishlist') ? 2 : 1.5} />
            {wishlist.length > 0 && (
              <span className="absolute -top-1 -right-2 h-3.5 min-w-[14px] px-0.5 bg-[#0E0E0E] text-white text-[8px] font-mono flex items-center justify-center">
                {wishlist.length}
              </span>
            )}
          </span>
          <span>Saved</span>
        </Link>

        <Link
          to={user ? '/account' : '/login'}
          className={cn(
            'flex flex-col items-center justify-center gap-0.5 text-[9px] font-display uppercase tracking-[0.08em]',
            isActive('/account') || isActive('/login')
              ? 'text-[#0E0E0E] font-bold'
              : 'text-[#737373]'
          )}
        >
          <User size={18} strokeWidth={isActive('/account') ? 2 : 1.5} />
          <span>Account</span>
        </Link>
      </div>
    </nav>
  );
}
