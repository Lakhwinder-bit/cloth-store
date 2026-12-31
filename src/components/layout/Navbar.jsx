import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { Menu, Search, User, Heart, ShoppingBag, X, ChevronRight } from 'lucide-react';
import { ANNOUNCEMENTS, CATEGORIES } from '../../data/mockData';
import { useStore } from '../../context/StoreContext';
import { cn } from '../../utils/formatters';

const NAV_LINKS = [
  { label: 'NEW DROPS', to: '/shop?filter=new' },
  { label: 'SHOP ALL', to: '/shop' },
  { label: 'HOODIES', to: '/shop?category=hoodies' },
  { label: 'TEES', to: '/shop?category=oversized-tees' },
  { label: 'OUTERWEAR', to: '/shop?category=outerwear' },
  { label: 'BOTTOMS', to: '/shop?category=bottoms' },
  { label: 'ABOUT', to: '/about' },
];

export default function Navbar() {
  const { cartCount, wishlist, setIsCartOpen, setIsSearchOpen, user } = useStore();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 24);
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setMobileMenuOpen(false);
  }, [location.pathname, location.search]);

  useEffect(() => {
    document.body.style.overflow = mobileMenuOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileMenuOpen]);

  return (
    <>
      <header className="sticky top-0 z-40 w-full">
        {/* Announcement Marquee Bar */}
        <div className="bg-[#0E0E0E] text-white h-8 overflow-hidden flex items-center border-b border-white/10">
          <div className="flex whitespace-nowrap animate-marquee hover:[animation-play-state:paused]">
            {[...ANNOUNCEMENTS, ...ANNOUNCEMENTS].map((text, idx) => (
              <span
                key={idx}
                className="text-[10px] font-display uppercase tracking-[0.2em] px-8 flex items-center gap-8"
              >
                {text}
                <span className="h-1 w-1 rounded-full bg-[#C2B59F]" />
              </span>
            ))}
          </div>
        </div>

        {/* Main Navigation Bar */}
        <div
          className={cn(
            'w-full transition-colors duration-200 border-b',
            scrolled
              ? 'bg-white/95 backdrop-blur-md border-[#E5E3DE]'
              : 'bg-white border-[#ECEAE6]'
          )}
        >
          <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 h-14 sm:h-16 flex items-center justify-between gap-4">
            {/* Left: Hamburger (mobile) + Logo */}
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => setMobileMenuOpen(true)}
                aria-label="Open menu"
                className="lg:hidden -ml-1.5 p-2 text-[#0E0E0E] hover:bg-[#F6F5F2] transition-colors"
              >
                <Menu size={21} strokeWidth={1.7} />
              </button>

              <Link
                to="/"
                className="font-display font-bold text-[19px] sm:text-[22px] tracking-[0.18em] text-[#0E0E0E] uppercase flex items-baseline"
              >
                ARKIV<span className="text-[#A64B2A] ml-[1px]">.</span>
              </Link>
            </div>

            {/* Center: Desktop Navigation */}
            <nav className="hidden lg:flex items-center gap-7" aria-label="Primary navigation">
              {NAV_LINKS.map((link) => {
                const isActive =
                  location.pathname + location.search === link.to ||
                  (link.to === '/shop' && location.pathname === '/shop' && !location.search);
                return (
                  <Link
                    key={link.label}
                    to={link.to}
                    className={cn(
                      'relative text-[11px] font-display font-semibold uppercase tracking-[0.16em] py-1 transition-colors',
                      isActive ? 'text-[#0E0E0E]' : 'text-[#525252] hover:text-[#0E0E0E]'
                    )}
                  >
                    {link.label}
                    {isActive && (
                      <span className="absolute left-0 right-0 -bottom-[2px] h-[1.5px] bg-[#0E0E0E]" />
                    )}
                  </Link>
                );
              })}
            </nav>

            {/* Right: Action Icons */}
            <div className="flex items-center gap-0.5 sm:gap-1.5">
              <button
                type="button"
                onClick={() => setIsSearchOpen(true)}
                aria-label="Search products"
                className="h-10 w-10 flex items-center justify-center text-[#0E0E0E] hover:bg-[#F6F5F2] transition-colors"
              >
                <Search size={19} strokeWidth={1.65} />
              </button>

              <Link
                to="/wishlist"
                aria-label="Wishlist"
                className="relative hidden sm:flex h-10 w-10 items-center justify-center text-[#0E0E0E] hover:bg-[#F6F5F2] transition-colors"
              >
                <Heart size={19} strokeWidth={1.65} />
                {wishlist.length > 0 && (
                  <span className="absolute top-1.5 right-1.5 h-4 min-w-[16px] px-1 bg-[#0E0E0E] text-white text-[9px] font-mono flex items-center justify-center">
                    {wishlist.length}
                  </span>
                )}
              </Link>

              <Link
                to={user ? '/account' : '/login'}
                aria-label="Account"
                className="hidden sm:flex h-10 w-10 items-center justify-center text-[#0E0E0E] hover:bg-[#F6F5F2] transition-colors"
              >
                <User size={19} strokeWidth={1.65} />
              </Link>

              <button
                type="button"
                onClick={() => setIsCartOpen(true)}
                aria-label="Open shopping bag"
                className="relative h-10 w-10 flex items-center justify-center text-[#0E0E0E] hover:bg-[#F6F5F2] transition-colors"
              >
                <ShoppingBag size={19} strokeWidth={1.65} />
                {cartCount > 0 && (
                  <span className="absolute top-1.5 right-1.5 h-4 min-w-[16px] px-1 bg-[#0E0E0E] text-white text-[9px] font-mono flex items-center justify-center">
                    {cartCount}
                  </span>
                )}
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <div className="fixed inset-0 z-50 lg:hidden">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={() => setMobileMenuOpen(false)}
              className="absolute inset-0 bg-black/55 backdrop-blur-[2px]"
            />
            <motion.aside
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
              className="relative z-10 w-[86vw] max-w-[360px] h-full bg-white flex flex-col border-r border-[#E5E3DE]"
            >
              {/* Drawer Header */}
              <div className="flex items-center justify-between px-5 h-16 border-b border-[#E5E3DE]">
                <span className="font-display font-bold text-lg tracking-[0.18em] uppercase">
                  ARKIV<span className="text-[#A64B2A]">.</span>
                </span>
                <button
                  type="button"
                  onClick={() => setMobileMenuOpen(false)}
                  aria-label="Close menu"
                  className="p-2 -mr-2 text-[#0E0E0E]"
                >
                  <X size={20} strokeWidth={1.7} />
                </button>
              </div>

              {/* Drawer Scrollable Links */}
              <div className="flex-1 overflow-y-auto px-5 py-6 space-y-8">
                <div className="space-y-1">
                  <p className="text-[10px] font-mono uppercase tracking-[0.2em] text-[#737373] mb-3">
                    Menu
                  </p>
                  {NAV_LINKS.map((link) => (
                    <Link
                      key={link.label}
                      to={link.to}
                      className="flex items-center justify-between py-3 border-b border-[#F0EEEA] font-display text-[15px] font-semibold uppercase tracking-[0.1em] text-[#0E0E0E]"
                    >
                      <span>{link.label}</span>
                      <ChevronRight size={16} strokeWidth={1.5} className="text-[#737373]" />
                    </Link>
                  ))}
                </div>

                {/* Quick Categories */}
                <div>
                  <p className="text-[10px] font-mono uppercase tracking-[0.2em] text-[#737373] mb-3">
                    Categories
                  </p>
                  <div className="grid grid-cols-2 gap-2.5">
                    {CATEGORIES.map((cat) => (
                      <Link
                        key={cat.id}
                        to={`/shop?category=${cat.slug}`}
                        className="flex items-center gap-2.5 p-2 border border-[#E5E3DE] bg-[#F6F5F2]/60"
                      >
                        <img
                          src={cat.image}
                          alt={cat.name}
                          className="h-11 w-9 object-cover bg-[#ECEAE6] shrink-0"
                        />
                        <span className="text-[11px] font-display font-semibold uppercase tracking-[0.06em] leading-tight">
                          {cat.name}
                        </span>
                      </Link>
                    ))}
                  </div>
                </div>

                <div className="space-y-2.5 pt-2">
                  <Link
                    to="/contact"
                    className="block text-xs uppercase tracking-[0.14em] text-[#525252] py-1"
                  >
                    Contact & Support
                  </Link>
                  <Link
                    to="/orders"
                    className="block text-xs uppercase tracking-[0.14em] text-[#525252] py-1"
                  >
                    Track Order
                  </Link>
                </div>
              </div>

              {/* Drawer Footer */}
              <div className="p-5 border-t border-[#E5E3DE] bg-[#F6F5F2] flex gap-2.5">
                <Link
                  to={user ? '/account' : '/login'}
                  className="flex-1 h-11 bg-[#0E0E0E] text-white text-[11px] font-display font-semibold uppercase tracking-[0.14em] flex items-center justify-center"
                >
                  {user ? 'My Account' : 'Sign In'}
                </Link>
                <Link
                  to="/wishlist"
                  className="h-11 px-4 border border-[#0E0E0E] bg-white text-[#0E0E0E] text-[11px] font-display font-semibold uppercase tracking-[0.14em] flex items-center justify-center gap-1.5"
                >
                  <Heart size={14} />
                  {wishlist.length}
                </Link>
              </div>
            </motion.aside>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
