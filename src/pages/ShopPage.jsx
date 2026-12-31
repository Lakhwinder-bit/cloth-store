import { useState, useEffect, useMemo } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { SlidersHorizontal, X, ChevronRight } from 'lucide-react';
import { CATEGORIES, COLLECTIONS } from '../data/mockData';
import { productService } from '../services/productService';
import ProductGrid from '../components/product/ProductGrid';
import FilterDrawer, { FilterPanelContent } from '../components/drawers/FilterDrawer';

const SORT_OPTIONS = [
  { value: 'featured', label: 'Featured' },
  { value: 'newest', label: 'Newest Drops' },
  { value: 'price-asc', label: 'Price: Low to High' },
  { value: 'price-desc', label: 'Price: High to Low' },
  { value: 'rating', label: 'Top Rated' },
];

export default function ShopPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [mobileFilterOpen, setMobileFilterOpen] = useState(false);

  const [filters, setFilters] = useState({
    category: searchParams.get('category') || 'all',
    collection: searchParams.get('collection') || 'all',
    filter: searchParams.get('filter') || '',
    sizes: [],
    minPrice: 0,
    maxPrice: 15000,
    sort: 'featured',
  });

  // Sync URL query params into filter state
  useEffect(() => {
    setFilters((prev) => ({
      ...prev,
      category: searchParams.get('category') || 'all',
      collection: searchParams.get('collection') || 'all',
      filter: searchParams.get('filter') || '',
    }));
  }, [searchParams]);

  useEffect(() => {
    let active = true;
    setLoading(true);
    productService
      .getProducts(filters)
      .then((res) => {
        if (active) setProducts(res.items);
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [filters]);

  const updateFilters = (patch) => {
    setFilters((prev) => {
      const next = { ...prev, ...patch };
      const nextParams = new URLSearchParams();
      if (next.category && next.category !== 'all') nextParams.set('category', next.category);
      if (next.collection && next.collection !== 'all') nextParams.set('collection', next.collection);
      if (next.filter) nextParams.set('filter', next.filter);
      setSearchParams(nextParams, { replace: true });
      return next;
    });
  };

  const clearFilters = () => {
    setFilters({
      category: 'all',
      collection: 'all',
      filter: '',
      sizes: [],
      minPrice: 0,
      maxPrice: 15000,
      sort: 'featured',
    });
    setSearchParams({}, { replace: true });
  };

  const pageMeta = useMemo(() => {
    if (filters.category !== 'all') {
      const cat = CATEGORIES.find((c) => c.slug === filters.category);
      return {
        title: cat?.name || filters.category,
        desc: cat?.description || 'Explore our signature architectural silhouettes.',
      };
    }
    if (filters.collection !== 'all') {
      const col = COLLECTIONS.find((c) => c.id === filters.collection);
      return {
        title: col?.name || filters.collection,
        desc: col?.description || 'Limited seasonal archive capsule.',
      };
    }
    if (filters.filter === 'new') {
      return { title: 'New Arrivals', desc: 'Freshly released heavyweight pieces from Drop 04.' };
    }
    if (filters.filter === 'trending') {
      return { title: 'Trending Now', desc: 'Our fastest-moving streetwear essentials this week.' };
    }
    if (filters.filter === 'bestsellers') {
      return { title: 'Best Sellers', desc: 'Permanent archive icons rated highest by our community.' };
    }
    return {
      title: 'Shop All',
      desc: 'Architectural heavyweight streetwear engineered from 240–440GSM combed cotton.',
    };
  }, [filters.category, filters.collection, filters.filter]);

  const activeChips = useMemo(() => {
    const chips = [];
    if (filters.category !== 'all') {
      chips.push({ label: filters.category, clear: () => updateFilters({ category: 'all' }) });
    }
    if (filters.collection !== 'all') {
      chips.push({ label: filters.collection, clear: () => updateFilters({ collection: 'all' }) });
    }
    if (filters.filter) {
      chips.push({ label: filters.filter, clear: () => updateFilters({ filter: '' }) });
    }
    filters.sizes.forEach((sz) => {
      chips.push({
        label: `Size ${sz}`,
        clear: () => updateFilters({ sizes: filters.sizes.filter((s) => s !== sz) }),
      });
    });
    if (filters.minPrice > 0 || filters.maxPrice < 15000) {
      chips.push({
        label: `₹${filters.minPrice}–₹${filters.maxPrice}`,
        clear: () => updateFilters({ minPrice: 0, maxPrice: 15000 }),
      });
    }
    return chips;
  }, [filters]);

  return (
    <div className="bg-white min-h-[80vh]">
      {/* Page Header */}
      <div className="border-b border-[#E5E3DE] bg-[#F6F5F2]">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 py-8 sm:py-12">
          <nav className="flex items-center gap-1.5 text-[10px] font-mono uppercase tracking-[0.16em] text-[#737373] mb-3">
            <Link to="/" className="hover:text-[#0E0E0E]">Home</Link>
            <ChevronRight size={11} />
            <span className="text-[#0E0E0E]">{pageMeta.title}</span>
          </nav>
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <h1 className="font-display text-3xl sm:text-4xl lg:text-[42px] font-bold uppercase tracking-[-0.02em] leading-none">
                {pageMeta.title}
              </h1>
              <p className="text-sm text-[#525252] mt-2.5 max-w-xl">{pageMeta.desc}</p>
            </div>
            <p className="text-[11px] font-mono uppercase tracking-[0.16em] text-[#737373] shrink-0">
              {loading ? 'Loading...' : `${products.length} Pieces`}
            </p>
          </div>
        </div>
      </div>

      {/* Category Pills Bar (Mobile-first quick switch) */}
      <div className="border-b border-[#E5E3DE] sticky top-[88px] sm:top-[96px] z-20 bg-white/95 backdrop-blur-md">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 h-12 flex items-center justify-between gap-3">
          <div className="flex items-center gap-2 overflow-x-auto no-scrollbar">
            <button
              type="button"
              onClick={() => updateFilters({ category: 'all', filter: '', collection: 'all' })}
              className={`px-3 py-1 text-[10px] font-display font-semibold uppercase tracking-[0.12em] border shrink-0 transition-colors ${
                filters.category === 'all' && !filters.filter && filters.collection === 'all'
                  ? 'bg-[#0E0E0E] text-white border-[#0E0E0E]'
                  : 'bg-white text-[#525252] border-[#E5E3DE]'
              }`}
            >
              All
            </button>
            {CATEGORIES.map((cat) => (
              <button
                key={cat.id}
                type="button"
                onClick={() => updateFilters({ category: cat.slug, filter: '' })}
                className={`px-3 py-1 text-[10px] font-display font-semibold uppercase tracking-[0.12em] border shrink-0 transition-colors ${
                  filters.category === cat.slug
                    ? 'bg-[#0E0E0E] text-white border-[#0E0E0E]'
                    : 'bg-white text-[#525252] border-[#E5E3DE] hover:border-[#0E0E0E]'
                }`}
              >
                {cat.name}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => setMobileFilterOpen(true)}
              className="lg:hidden inline-flex items-center gap-1.5 h-8 px-3 border border-[#0E0E0E] text-[10px] font-display font-semibold uppercase tracking-[0.12em]"
            >
              <SlidersHorizontal size={13} />
              Filter
              {activeChips.length > 0 && (
                <span className="h-4 min-w-[16px] bg-[#0E0E0E] text-white text-[9px] font-mono flex items-center justify-center px-1">
                  {activeChips.length}
                </span>
              )}
            </button>

            <select
              value={filters.sort}
              onChange={(e) => updateFilters({ sort: e.target.value })}
              aria-label="Sort products"
              className="h-8 px-2.5 border border-[#E5E3DE] bg-white text-[11px] font-display uppercase tracking-[0.08em] text-[#0E0E0E] focus:outline-none focus:border-[#0E0E0E]"
            >
              {SORT_OPTIONS.map((opt) => (
                <option key={opt.value} value={opt.value}>
                  {opt.label}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 py-8 lg:py-10">
        <div className="flex gap-10">
          {/* Desktop Sidebar */}
          <aside className="hidden lg:block w-[240px] shrink-0">
            <div className="sticky top-[168px]">
              <FilterPanelContent
                filters={filters}
                onUpdate={updateFilters}
                onClear={clearFilters}
              />
            </div>
          </aside>

          {/* Product Area */}
          <div className="flex-1 min-w-0">
            {activeChips.length > 0 && (
              <div className="flex flex-wrap items-center gap-2 mb-6">
                {activeChips.map((chip) => (
                  <button
                    key={chip.label}
                    type="button"
                    onClick={chip.clear}
                    className="inline-flex items-center gap-1.5 px-2.5 py-1 bg-[#F6F5F2] border border-[#E5E3DE] text-[10px] font-display uppercase tracking-[0.1em] hover:border-[#0E0E0E]"
                  >
                    {chip.label}
                    <X size={11} />
                  </button>
                ))}
                <button
                  type="button"
                  onClick={clearFilters}
                  className="text-[10px] font-mono uppercase tracking-[0.12em] underline text-[#737373] hover:text-[#0E0E0E] ml-1"
                >
                  Clear all
                </button>
              </div>
            )}

            <ProductGrid
              products={products}
              loading={loading}
              onClearFilters={clearFilters}
            />
          </div>
        </div>
      </div>

      <FilterDrawer
        isOpen={mobileFilterOpen}
        onClose={() => setMobileFilterOpen(false)}
        filters={filters}
        onUpdate={updateFilters}
        onClear={clearFilters}
        totalCount={products.length}
      />
    </div>
  );
}
