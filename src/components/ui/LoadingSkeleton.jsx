export function ProductCardSkeleton() {
  return (
    <div className="flex flex-col">
      <div className="aspect-[3/4] w-full skeleton-shimmer" />
      <div className="pt-3 space-y-2">
        <div className="h-3 w-3/4 skeleton-shimmer" />
        <div className="h-3 w-1/3 skeleton-shimmer" />
        <div className="flex gap-1.5 pt-1">
          <div className="h-3 w-3 rounded-full skeleton-shimmer" />
          <div className="h-3 w-3 rounded-full skeleton-shimmer" />
        </div>
      </div>
    </div>
  );
}

export function ProductGridSkeleton({ count = 8 }) {
  return (
    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-x-3 gap-y-8 sm:gap-x-5 sm:gap-y-10">
      {Array.from({ length: count }).map((_, idx) => (
        <ProductCardSkeleton key={idx} />
      ))}
    </div>
  );
}

export function ProductDetailSkeleton() {
  return (
    <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 py-6 lg:py-10">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
        <div className="lg:col-span-7">
          <div className="aspect-[3/4] w-full skeleton-shimmer" />
        </div>
        <div className="lg:col-span-5 space-y-5">
          <div className="h-4 w-24 skeleton-shimmer" />
          <div className="h-8 w-3/4 skeleton-shimmer" />
          <div className="h-6 w-32 skeleton-shimmer" />
          <div className="h-20 w-full skeleton-shimmer" />
          <div className="flex gap-2">
            {Array.from({ length: 5 }).map((_, i) => (
              <div key={i} className="h-11 w-12 skeleton-shimmer" />
            ))}
          </div>
          <div className="h-12 w-full skeleton-shimmer" />
          <div className="h-12 w-full skeleton-shimmer" />
        </div>
      </div>
    </div>
  );
}
