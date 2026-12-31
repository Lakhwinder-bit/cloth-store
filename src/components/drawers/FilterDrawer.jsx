import { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { X } from 'lucide-react';
import { CATEGORIES, COLLECTIONS } from '../../data/mockData';
import { cn } from '../../utils/formatters';
import Button from '../ui/Button';

const SIZES = ['XS', 'S', 'M', 'L', 'XL', 'XXL', '28', '30', '32', '34'];
const PRICE_RANGES = [
  { label: 'All Prices', min: 0, max: 15000 },
  { label: 'Under ₹1,500', min: 0, max: 1500 },
  { label: '₹1,500 – ₹3,500', min: 1500, max: 3500 },
  { label: 'Above ₹3,500', min: 3500, max: 15000 },
];

export function FilterPanelContent({ filters, onUpdate, onClear }) {
  const toggleSize = (sz) => {
    const next = filters.sizes.includes(sz)
      ? filters.sizes.filter((s) => s !== sz)
      : [...filters.sizes, sz];
    onUpdate({ sizes: next });
  };

  return (
    <div className="space-y-7">
      {/* Category */}
      <div>
        <h4 className="font-display text-[11px] font-bold uppercase tracking-[0.16em] text-[#0E0E0E] mb-3">
          Category
        </h4>
        <div className="space-y-1.5">
          <button
            type="button"
            onClick={() => onUpdate({ category: 'all' })}
            className={cn(
              'w-full text-left py-1.5 text-[13px] transition-colors flex items-center justify-between',
              filters.category === 'all' ? 'font-semibold text-[#0E0E0E]' : 'text-[#525252] hover:text-[#0E0E0E]'
            )}
          >
            <span>All Products</span>
            {filters.category === 'all' && <span className="h-1.5 w-1.5 bg-[#0E0E0E]" />}
          </button>
          {CATEGORIES.map((cat) => (
            <button
              key={cat.id}
              type="button"
              onClick={() => onUpdate({ category: cat.slug })}
              className={cn(
                'w-full text-left py-1.5 text-[13px] transition-colors flex items-center justify-between',
                filters.category === cat.slug ? 'font-semibold text-[#0E0E0E]' : 'text-[#525252] hover:text-[#0E0E0E]'
              )}
            >
              <span>{cat.name}</span>
              <span className="text-[11px] font-mono text-[#8C8C8C]">{cat.count}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Collection */}
      <div className="pt-5 border-t border-[#ECEAE6]">
        <h4 className="font-display text-[11px] font-bold uppercase tracking-[0.16em] text-[#0E0E0E] mb-3">
          Collection
        </h4>
        <div className="flex flex-wrap gap-1.5">
          {[{ id: 'all', name: 'All' }, ...COLLECTIONS].map((col) => {
            const active = filters.collection === col.id;
            return (
              <button
                key={col.id}
                type="button"
                onClick={() => onUpdate({ collection: col.id })}
                className={cn(
                  'px-3 py-1.5 border text-[10px] font-display font-semibold uppercase tracking-[0.1em] transition-colors',
                  active
                    ? 'bg-[#0E0E0E] text-white border-[#0E0E0E]'
                    : 'bg-white text-[#525252] border-[#E5E3DE] hover:border-[#0E0E0E]'
                )}
              >
                {col.name.replace(' 04', '')}
              </button>
            );
          })}
        </div>
      </div>

      {/* Size */}
      <div className="pt-5 border-t border-[#ECEAE6]">
        <h4 className="font-display text-[11px] font-bold uppercase tracking-[0.16em] text-[#0E0E0E] mb-3">
          Size
        </h4>
        <div className="grid grid-cols-5 gap-1.5">
          {SIZES.map((sz) => {
            const active = filters.sizes.includes(sz);
            return (
              <button
                key={sz}
                type="button"
                onClick={() => toggleSize(sz)}
                className={cn(
                  'h-9 border text-[11px] font-display font-semibold uppercase transition-colors',
                  active
                    ? 'bg-[#0E0E0E] text-white border-[#0E0E0E]'
                    : 'bg-white text-[#0E0E0E] border-[#E5E3DE] hover:border-[#0E0E0E]'
                )}
              >
                {sz}
              </button>
            );
          })}
        </div>
      </div>

      {/* Price */}
      <div className="pt-5 border-t border-[#ECEAE6]">
        <h4 className="font-display text-[11px] font-bold uppercase tracking-[0.16em] text-[#0E0E0E] mb-3">
          Price Range
        </h4>
        <div className="space-y-1.5">
          {PRICE_RANGES.map((range) => {
            const active = filters.minPrice === range.min && filters.maxPrice === range.max;
            return (
              <button
                key={range.label}
                type="button"
                onClick={() => onUpdate({ minPrice: range.min, maxPrice: range.max })}
                className={cn(
                  'w-full text-left py-1.5 text-[13px] flex items-center justify-between transition-colors',
                  active ? 'font-semibold text-[#0E0E0E]' : 'text-[#525252] hover:text-[#0E0E0E]'
                )}
              >
                <span>{range.label}</span>
                {active && <span className="h-1.5 w-1.5 bg-[#0E0E0E]" />}
              </button>
            );
          })}
        </div>
      </div>

      <button
        type="button"
        onClick={onClear}
        className="w-full py-2.5 border border-[#E5E3DE] text-[11px] font-display uppercase tracking-[0.14em] text-[#525252] hover:border-[#0E0E0E] hover:text-[#0E0E0E] transition-colors"
      >
        Reset Filters
      </button>
    </div>
  );
}

export default function FilterDrawer({ isOpen, onClose, filters, onUpdate, onClear, totalCount }) {
  useEffect(() => {
    if (!isOpen) return;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpen]);

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex items-end">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-black/55 backdrop-blur-[2px]"
          />
          <motion.div
            initial={{ y: '100%' }}
            animate={{ y: 0 }}
            exit={{ y: '100%' }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 w-full bg-white max-h-[85vh] flex flex-col border-t border-[#E5E3DE]"
          >
            <div className="flex items-center justify-between px-5 h-14 border-b border-[#E5E3DE]">
              <h3 className="font-display text-sm font-bold uppercase tracking-[0.14em]">
                Filter & Refine
              </h3>
              <button type="button" onClick={onClose} aria-label="Close filters" className="p-2 -mr-2">
                <X size={19} strokeWidth={1.7} />
              </button>
            </div>
            <div className="flex-1 overflow-y-auto px-5 py-5">
              <FilterPanelContent filters={filters} onUpdate={onUpdate} onClear={onClear} />
            </div>
            <div className="p-4 border-t border-[#E5E3DE] bg-white">
              <Button variant="primary" fullWidth size="lg" onClick={onClose}>
                Show {totalCount} Pieces
              </Button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
