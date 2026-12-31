import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';

export default function CategoryCard({ category, compact = false }) {
  return (
    <Link
      to={`/shop?category=${category.slug}`}
      className="group relative block overflow-hidden bg-[#ECEAE6] shrink-0"
    >
      <div className={compact ? 'aspect-[3/4] w-[160px] sm:w-[200px] lg:w-full' : 'aspect-[3/4] w-full'}>
        <img
          src={category.image}
          alt={category.name}
          loading="lazy"
          className="w-full h-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105"
        />
      </div>
      <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/15 to-transparent" />
      <div className="absolute inset-x-0 bottom-0 p-3.5 sm:p-4 flex items-end justify-between text-white">
        <div>
          <p className="font-display text-[13px] sm:text-[15px] font-bold uppercase tracking-[0.08em] leading-none">
            {category.name}
          </p>
          <p className="text-[10px] text-white/75 mt-1 font-mono">
            {category.count} PIECES
          </p>
        </div>
        <span className="h-7 w-7 border border-white/40 flex items-center justify-center transition-colors duration-200 group-hover:bg-white group-hover:text-[#0E0E0E]">
          <ArrowUpRight size={14} strokeWidth={1.8} />
        </span>
      </div>
    </Link>
  );
}
