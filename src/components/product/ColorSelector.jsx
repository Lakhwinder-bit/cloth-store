import { cn } from '../../utils/formatters';

export default function ColorSelector({
  colors = [],
  selectedColor,
  onSelect,
  size = 'md',
  showLabel = true,
}) {
  const dim = size === 'sm' ? 'h-3.5 w-3.5' : 'h-7 w-7';

  return (
    <div className="space-y-2.5">
      {showLabel && (
        <div className="flex items-center gap-2 text-[11px] uppercase tracking-[0.14em]">
          <span className="text-[#737373] font-medium">Color</span>
          <span className="text-[#0E0E0E] font-display font-semibold">
            {selectedColor?.name || colors[0]?.name}
          </span>
        </div>
      )}
      <div className="flex items-center gap-2.5 flex-wrap">
        {colors.map((color) => {
          const active = selectedColor?.name === color.name;
          return (
            <button
              key={color.name}
              type="button"
              onClick={(e) => {
                e.preventDefault();
                e.stopPropagation();
                onSelect(color);
              }}
              aria-label={`Select color ${color.name}`}
              title={color.name}
              className={cn(
                'relative flex items-center justify-center transition-all duration-150',
                size === 'sm' ? 'p-[2px] border rounded-full' : 'p-[3px] border rounded-none',
                active ? 'border-[#0E0E0E]' : 'border-transparent hover:border-[#C9C5BD]'
              )}
            >
              <span
                className={cn(
                  'block border border-black/15',
                  size === 'sm' ? 'rounded-full' : 'rounded-none',
                  dim
                )}
                style={{ backgroundColor: color.hex }}
              />
            </button>
          );
        })}
      </div>
    </div>
  );
}
