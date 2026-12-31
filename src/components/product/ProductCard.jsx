import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Heart, Plus } from 'lucide-react';
import { useStore } from '../../context/StoreContext';
import { calcDiscountPercent, cn, formatPrice } from '../../utils/formatters';

export default function ProductCard({ product }) {
  const { addToCart, toggleWishlist, isInWishlist } = useStore();
  const [activeColorIdx, setActiveColorIdx] = useState(0);
  const [isHovered, setIsHovered] = useState(false);

  const activeColor = product.colors[activeColorIdx] || product.colors[0];
  const primaryImage = activeColor?.images?.[0];
  const secondaryImage = activeColor?.images?.[1] || primaryImage;
  const discount = calcDiscountPercent(product.price, product.mrp);
  const wishlisted = isInWishlist(product.id);

  const handleQuickAdd = (e, size) => {
    e.preventDefault();
    e.stopPropagation();
    addToCart(product, { color: activeColor, size, qty: 1, openDrawer: true });
  };

  return (
    <article
      className="group flex flex-col"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Image Frame */}
      <div className="relative aspect-[3/4] w-full overflow-hidden bg-[#ECEAE6]">
        <Link to={`/product/${product.slug}`} className="block w-full h-full">
          <img
            src={primaryImage}
            alt={`${product.name} - ${activeColor?.name}`}
            loading="lazy"
            className={cn(
              'w-full h-full object-cover object-center transition-all duration-700 ease-out',
              isHovered && secondaryImage !== primaryImage
                ? 'opacity-0 scale-105'
                : 'opacity-100 group-hover:scale-105'
            )}
          />
          {secondaryImage && secondaryImage !== primaryImage && (
            <img
              src={secondaryImage}
              alt={`${product.name} alternate view`}
              loading="lazy"
              className={cn(
                'absolute inset-0 w-full h-full object-cover object-center transition-all duration-700 ease-out',
                isHovered ? 'opacity-100 scale-105' : 'opacity-0 scale-100'
              )}
            />
          )}
        </Link>

        {/* Top Badges */}
        <div className="absolute top-2.5 left-2.5 flex flex-col gap-1 pointer-events-none">
          {product.badge && (
            <span className="bg-[#0E0E0E] text-white text-[9px] sm:text-[10px] font-display font-semibold uppercase tracking-[0.14em] px-2 py-1">
              {product.badge}
            </span>
          )}
          {discount > 0 && (
            <span className="bg-white/95 text-[#A64B2A] text-[9px] sm:text-[10px] font-display font-semibold uppercase tracking-[0.12em] px-2 py-0.5 border border-[#E5E3DE]">
              -{discount}%
            </span>
          )}
        </div>

        {/* Wishlist Trigger */}
        <button
          type="button"
          onClick={(e) => {
            e.preventDefault();
            e.stopPropagation();
            toggleWishlist(product);
          }}
          aria-label={wishlisted ? 'Remove from wishlist' : 'Add to wishlist'}
          className="absolute top-2.5 right-2.5 h-8 w-8 sm:h-9 sm:w-9 flex items-center justify-center bg-white/90 hover:bg-white text-[#0E0E0E] border border-black/5 transition-all active:scale-90"
        >
          <Heart
            size={15}
            strokeWidth={1.75}
            className={cn(wishlisted ? 'fill-[#0E0E0E] text-[#0E0E0E]' : 'text-[#0E0E0E]')}
          />
        </button>

        {/* Desktop Hover Quick-Add Sizes */}
        <div
          className={cn(
            'hidden lg:block absolute inset-x-0 bottom-0 bg-white/95 backdrop-blur-[2px] border-t border-[#E5E3DE] p-2.5 transition-all duration-300',
            isHovered ? 'translate-y-0 opacity-100' : 'translate-y-full opacity-0'
          )}
        >
          <div className="flex items-center justify-between mb-1.5 px-0.5">
            <span className="text-[9px] font-display uppercase tracking-[0.16em] text-[#737373]">
              Quick Add
            </span>
            <span className="text-[9px] font-mono text-[#737373]">{product.gsm}</span>
          </div>
          <div className="flex items-center gap-1">
            {product.sizes.slice(0, 6).map((sz) => (
              <button
                key={sz}
                type="button"
                onClick={(e) => handleQuickAdd(e, sz)}
                className="flex-1 h-8 border border-[#E5E3DE] bg-white hover:bg-[#0E0E0E] hover:text-white hover:border-[#0E0E0E] text-[10px] font-display font-semibold uppercase tracking-[0.06em] transition-colors"
              >
                {sz === 'ONE SIZE' ? 'OS' : sz}
              </button>
            ))}
          </div>
        </div>

        {/* Mobile Quick-Add Floating Icon */}
        <button
          type="button"
          onClick={(e) => handleQuickAdd(e, product.sizes[Math.min(2, product.sizes.length - 1)])}
          aria-label={`Quick add ${product.name}`}
          className="lg:hidden absolute bottom-2.5 right-2.5 h-8 w-8 bg-[#0E0E0E]/90 text-white flex items-center justify-center active:scale-90 transition-transform"
        >
          <Plus size={15} strokeWidth={2} />
        </button>
      </div>

      {/* Product Meta */}
      <div className="pt-3 flex flex-col gap-1.5">
        <div className="flex items-start justify-between gap-2">
          <Link
            to={`/product/${product.slug}`}
            className="text-[12px] sm:text-[13px] font-medium text-[#0E0E0E] leading-snug line-clamp-1 hover:underline underline-offset-4"
          >
            {product.name}
          </Link>
        </div>

        <p className="text-[10px] sm:text-[11px] text-[#737373] uppercase tracking-[0.08em] line-clamp-1">
          {product.fit} · {product.gsm}
        </p>

        {/* Price row */}
        <div className="flex items-center gap-2">
          <span className="text-[12px] sm:text-[13px] font-semibold text-[#0E0E0E]">
            {formatPrice(product.price)}
          </span>
          {product.mrp > product.price && (
            <span className="text-[11px] text-[#8C8C8C] line-through">
              {formatPrice(product.mrp)}
            </span>
          )}
        </div>

        {/* Color Swatches */}
        {product.colors?.length > 1 && (
          <div className="flex items-center gap-1.5 pt-0.5">
            {product.colors.map((color, idx) => (
              <button
                key={color.name}
                type="button"
                onClick={(e) => {
                  e.preventDefault();
                  e.stopPropagation();
                  setActiveColorIdx(idx);
                }}
                aria-label={`Preview ${color.name}`}
                title={color.name}
                className={cn(
                  'h-4 w-4 p-[2px] border rounded-full transition-all',
                  idx === activeColorIdx ? 'border-[#0E0E0E]' : 'border-transparent hover:border-[#C9C5BD]'
                )}
              >
                <span
                  className="block w-full h-full rounded-full border border-black/15"
                  style={{ backgroundColor: color.hex }}
                />
              </button>
            ))}
            <span className="text-[10px] text-[#737373] ml-0.5">
              {product.colors.length} colors
            </span>
          </div>
        )}
      </div>
    </article>
  );
}
