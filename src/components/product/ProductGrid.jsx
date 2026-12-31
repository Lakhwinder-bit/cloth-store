import { ShoppingBag } from 'lucide-react';
import ProductCard from './ProductCard';
import { ProductGridSkeleton } from '../ui/LoadingSkeleton';
import Button from '../ui/Button';

export default function ProductGrid({
  products = [],
  loading = false,
  skeletonCount = 8,
  emptyTitle = 'No pieces match your filters',
  emptyDescription = 'Try clearing a filter or explore our full streetwear archive.',
  onClearFilters,
}) {
  if (loading) {
    return <ProductGridSkeleton count={skeletonCount} />;
  }

  if (!products.length) {
    return (
      <div className="py-20 px-6 text-center border border-dashed border-[#E5E3DE] bg-[#F6F5F2]/50">
        <div className="inline-flex h-12 w-12 items-center justify-center border border-[#E5E3DE] bg-white mb-4">
          <ShoppingBag size={20} strokeWidth={1.5} className="text-[#737373]" />
        </div>
        <h3 className="font-display text-base sm:text-lg font-bold uppercase tracking-[0.06em]">
          {emptyTitle}
        </h3>
        <p className="text-sm text-[#737373] mt-1.5 max-w-md mx-auto">
          {emptyDescription}
        </p>
        {onClearFilters && (
          <Button variant="outline" size="sm" onClick={onClearFilters} className="mt-6">
            Clear All Filters
          </Button>
        )}
      </div>
    );
  }

  return (
    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-x-3 gap-y-8 sm:gap-x-5 sm:gap-y-10">
      {products.map((product) => (
        <ProductCard key={product.id} product={product} />
      ))}
    </div>
  );
}
