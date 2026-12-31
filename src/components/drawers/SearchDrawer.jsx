import { useState, useEffect, useRef } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { Search, X, ArrowUpRight } from 'lucide-react';
import { useStore } from '../../context/StoreContext';
import { PRODUCTS } from '../../data/mockData';
import { formatPrice } from '../../utils/formatters';

const TRENDING_TERMS = ['Hoodie', 'Boxy Tee', 'Olive Jacket', 'Wide Denim', '440GSM', 'Cap'];

export default function SearchDrawer() {
  const { isSearchOpen, setIsSearchOpen } = useStore();
  const [query, setQuery] = useState('');
  const inputRef = useRef(null);
  const navigate = useNavigate();

  useEffect(() => {
    if (!isSearchOpen) return;
    document.body.style.overflow = 'hidden';
    const timer = setTimeout(() => inputRef.current?.focus(), 120);
    const onKey = (e) => {
      if (e.key === 'Escape') setIsSearchOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => {
      clearTimeout(timer);
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [isSearchOpen, setIsSearchOpen]);

  const trimmed = query.trim().toLowerCase();
  const matches = trimmed
    ? PRODUCTS.filter(
        (p) =>
          p.name.toLowerCase().includes(trimmed) ||
          p.category.toLowerCase().includes(trimmed) ||
          p.gsm.toLowerCase().includes(trimmed) ||
          p.collection.toLowerCase().includes(trimmed) ||
          p.colors.some((c) => c.name.toLowerCase().includes(trimmed))
      ).slice(0, 6)
    : PRODUCTS.filter((p) => p.isTrending).slice(0, 4);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!query.trim()) return;
    setIsSearchOpen(false);
    navigate(`/search?q=${encodeURIComponent(query.trim())}`);
  };

  return (
    <AnimatePresence>
      {isSearchOpen && (
        <div className="fixed inset-0 z-50 flex flex-col">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={() => setIsSearchOpen(false)}
            className="absolute inset-0 bg-black/55 backdrop-blur-[2px]"
          />
          <motion.div
            initial={{ y: '-100%' }}
            animate={{ y: 0 }}
            exit={{ y: '-100%' }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 w-full bg-white border-b border-[#E5E3DE] max-h-[85vh] flex flex-col"
          >
            <div className="max-w-[1440px] w-full mx-auto px-4 sm:px-6 lg:px-10 py-5">
              {/* Input Row */}
              <form onSubmit={handleSubmit} className="flex items-center gap-3 border-b-2 border-[#0E0E0E] pb-3">
                <Search size={20} strokeWidth={1.7} className="text-[#0E0E0E] shrink-0" />
                <input
                  ref={inputRef}
                  type="text"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search hoodies, 280GSM tees, cargos, olive..."
                  className="flex-1 bg-transparent text-base sm:text-xl font-display text-[#0E0E0E] placeholder:text-[#9A9A96] focus:outline-none"
                />
                {query && (
                  <button
                    type="button"
                    onClick={() => setQuery('')}
                    className="text-[11px] font-mono uppercase tracking-[0.12em] text-[#737373] hover:text-[#0E0E0E]"
                  >
                    Clear
                  </button>
                )}
                <button
                  type="button"
                  onClick={() => setIsSearchOpen(false)}
                  aria-label="Close search"
                  className="p-1.5 hover:bg-[#F6F5F2] transition-colors"
                >
                  <X size={20} strokeWidth={1.7} />
                </button>
              </form>

              {/* Popular Chips */}
              <div className="flex items-center gap-2 overflow-x-auto no-scrollbar py-4">
                <span className="text-[10px] font-mono uppercase tracking-[0.16em] text-[#737373] shrink-0 mr-1">
                  Trending:
                </span>
                {TRENDING_TERMS.map((term) => (
                  <button
                    key={term}
                    type="button"
                    onClick={() => {
                      setIsSearchOpen(false);
                      navigate(`/search?q=${encodeURIComponent(term)}`);
                    }}
                    className="px-3 py-1.5 border border-[#E5E3DE] hover:border-[#0E0E0E] bg-[#F6F5F2] text-[11px] font-display uppercase tracking-[0.08em] shrink-0 transition-colors"
                  >
                    {term}
                  </button>
                ))}
              </div>

              {/* Instant results */}
              <div className="pt-2 pb-4 max-h-[55vh] overflow-y-auto">
                <div className="flex items-center justify-between mb-3">
                  <p className="text-[10px] font-mono uppercase tracking-[0.18em] text-[#737373]">
                    {trimmed ? `Results for "${query}" (${matches.length})` : 'Trending Now'}
                  </p>
                  {trimmed && matches.length > 0 && (
                    <button
                      type="button"
                      onClick={handleSubmit}
                      className="inline-flex items-center gap-1 text-[11px] font-display uppercase tracking-[0.12em] font-semibold underline underline-offset-4"
                    >
                      View All <ArrowUpRight size={13} />
                    </button>
                  )}
                </div>

                {matches.length === 0 ? (
                  <p className="py-10 text-center text-sm text-[#737373]">
                    No products matched "{query}". Try searching for hoodies, tees, or denim.
                  </p>
                ) : (
                  <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-5">
                    {matches.map((item) => (
                      <Link
                        key={item.id}
                        to={`/product/${item.slug}`}
                        onClick={() => setIsSearchOpen(false)}
                        className="group flex flex-col"
                      >
                        <div className="aspect-[3/4] bg-[#ECEAE6] overflow-hidden">
                          <img
                            src={item.colors[0]?.images?.[0]}
                            alt={item.name}
                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                          />
                        </div>
                        <p className="text-[12px] font-medium mt-2 line-clamp-1 group-hover:underline">
                          {item.name}
                        </p>
                        <p className="text-[12px] font-semibold text-[#0E0E0E]">
                          {formatPrice(item.price)}
                        </p>
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
