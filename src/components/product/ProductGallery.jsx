import { useState, useRef, useEffect } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { cn } from '../../utils/formatters';

export default function ProductGallery({ images = [], productName = 'Product' }) {
  const [activeIdx, setActiveIdx] = useState(0);
  const scrollerRef = useRef(null);

  // Reset active image when color variant changes images array
  useEffect(() => {
    setActiveIdx(0);
    if (scrollerRef.current) {
      scrollerRef.current.scrollTo({ left: 0, behavior: 'auto' });
    }
  }, [images]);

  const handleScroll = () => {
    const el = scrollerRef.current;
    if (!el) return;
    const width = el.clientWidth;
    if (width > 0) {
      const idx = Math.round(el.scrollLeft / width);
      if (idx !== activeIdx) setActiveIdx(idx);
    }
  };

  const goToIndex = (idx) => {
    const bounded = Math.max(0, Math.min(images.length - 1, idx));
    setActiveIdx(bounded);
    if (scrollerRef.current) {
      scrollerRef.current.scrollTo({
        left: bounded * scrollerRef.current.clientWidth,
        behavior: 'smooth',
      });
    }
  };

  return (
    <div className="flex flex-col-reverse lg:flex-row gap-3 lg:gap-4">
      {/* Desktop Vertical Thumbnails */}
      {images.length > 1 && (
        <div className="hidden lg:flex flex-col gap-3 w-[84px] shrink-0">
          {images.map((img, idx) => (
            <button
              key={`${img}-${idx}`}
              type="button"
              onClick={() => setActiveIdx(idx)}
              aria-label={`View image ${idx + 1}`}
              className={cn(
                'relative aspect-[3/4] w-full overflow-hidden bg-[#ECEAE6] border transition-all',
                activeIdx === idx ? 'border-[#0E0E0E] opacity-100' : 'border-transparent opacity-60 hover:opacity-100'
              )}
            >
              <img src={img} alt={`${productName} thumb ${idx + 1}`} className="w-full h-full object-cover" />
            </button>
          ))}
        </div>
      )}

      {/* Main Viewer — Swipeable Carousel on Mobile / Crisp Stage on Desktop */}
      <div className="relative flex-1 bg-[#ECEAE6] overflow-hidden">
        {/* Mobile swipe track */}
        <div
          ref={scrollerRef}
          onScroll={handleScroll}
          className="lg:hidden flex overflow-x-auto snap-x-mandatory no-scrollbar w-full"
        >
          {images.map((img, idx) => (
            <div key={`m-${img}-${idx}`} className="w-full shrink-0 snap-center aspect-[3/4] bg-[#ECEAE6]">
              <img
                src={img}
                alt={`${productName} view ${idx + 1}`}
                className="w-full h-full object-cover object-center"
              />
            </div>
          ))}
        </div>

        {/* Desktop stage */}
        <div className="hidden lg:block relative aspect-[3/4] w-full overflow-hidden group">
          <img
            key={images[activeIdx]}
            src={images[activeIdx]}
            alt={`${productName} view ${activeIdx + 1}`}
            className="w-full h-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.03]"
          />
          {images.length > 1 && (
            <>
              <button
                type="button"
                onClick={() => goToIndex((activeIdx - 1 + images.length) % images.length)}
                aria-label="Previous image"
                className="absolute left-3 top-1/2 -translate-y-1/2 h-10 w-10 bg-white/90 hover:bg-white border border-black/10 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
              >
                <ChevronLeft size={18} strokeWidth={1.6} />
              </button>
              <button
                type="button"
                onClick={() => goToIndex((activeIdx + 1) % images.length)}
                aria-label="Next image"
                className="absolute right-3 top-1/2 -translate-y-1/2 h-10 w-10 bg-white/90 hover:bg-white border border-black/10 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
              >
                <ChevronRight size={18} strokeWidth={1.6} />
              </button>
            </>
          )}
        </div>

        {/* Counter badge */}
        {images.length > 1 && (
          <div className="absolute top-3 right-3 bg-white/90 border border-[#E5E3DE] px-2 py-1 text-[10px] font-mono text-[#0E0E0E]">
            {String(activeIdx + 1).padStart(2, '0')} / {String(images.length).padStart(2, '0')}
          </div>
        )}

        {/* Mobile dots indicator */}
        {images.length > 1 && (
          <div className="lg:hidden absolute bottom-3 left-1/2 -translate-x-1/2 flex items-center gap-1.5 bg-black/25 backdrop-blur-sm px-2.5 py-1.5">
            {images.map((_, idx) => (
              <button
                key={idx}
                type="button"
                aria-label={`Go to slide ${idx + 1}`}
                onClick={() => goToIndex(idx)}
                className={cn(
                  'h-1.5 transition-all duration-200',
                  activeIdx === idx ? 'w-5 bg-white' : 'w-1.5 bg-white/55'
                )}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
