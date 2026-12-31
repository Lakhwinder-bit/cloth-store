import { Ruler } from 'lucide-react';
import { cn } from '../../utils/formatters';

export default function SizeSelector({
  sizes = [],
  stockBySize = {},
  selectedSize,
  onSelect,
  onOpenSizeGuide,
  showError = false,
}) {
  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2 text-[11px] uppercase tracking-[0.14em]">
          <span className={cn('font-medium', showError ? 'text-[#A64B2A]' : 'text-[#737373]')}>
            Select Size
          </span>
          {selectedSize && (
            <span className="font-display font-semibold text-[#0E0E0E]">{selectedSize}</span>
          )}
        </div>
        {onOpenSizeGuide && (
          <button
            type="button"
            onClick={onOpenSizeGuide}
            className="inline-flex items-center gap-1.5 text-[11px] uppercase tracking-[0.12em] font-medium text-[#0E0E0E] underline underline-offset-4 hover:text-[#525252] transition-colors"
          >
            <Ruler size={13} strokeWidth={1.6} />
            Size Guide
          </button>
        )}
      </div>

      <div className="grid grid-cols-3 sm:grid-cols-6 gap-2">
        {sizes.map((size) => {
          const stock = stockBySize[size] ?? 10;
          const outOfStock = stock <= 0;
          const lowStock = stock > 0 && stock <= 3;
          const active = selectedSize === size;

          return (
            <button
              key={size}
              type="button"
              disabled={outOfStock}
              onClick={() => onSelect(size)}
              className={cn(
                'relative h-12 px-2 border text-[12px] font-display font-semibold uppercase tracking-[0.1em] transition-all duration-150',
                active
                  ? 'bg-[#0E0E0E] text-white border-[#0E0E0E]'
                  : 'bg-white text-[#0E0E0E] border-[#E5E3DE] hover:border-[#0E0E0E]',
                outOfStock && 'opacity-35 line-through cursor-not-allowed bg-[#F6F5F2]'
              )}
            >
              {size}
              {lowStock && !active && (
                <span className="absolute bottom-0.5 left-1/2 -translate-x-1/2 w-1 h-1 bg-[#A64B2A] rounded-full" />
              )}
            </button>
          );
        })}
      </div>

      {showError && (
        <p className="text-[11px] text-[#A64B2A] font-medium">
          Please select a size to continue.
        </p>
      )}
    </div>
  );
}
