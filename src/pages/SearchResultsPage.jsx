import { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Search } from 'lucide-react';
import { productService } from '../services/productService';
import ProductGrid from '../components/product/ProductGrid';

export default function SearchResultsPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialQuery = searchParams.get('q') || '';
  const [query, setQuery] = useState(initialQuery);
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setQuery(searchParams.get('q') || '');
  }, [searchParams]);

  useEffect(() => {
    let active = true;
    setLoading(true);
    productService
      .getProducts({ search: searchParams.get('q') || '' })
      .then((res) => {
        if (active) setProducts(res.items);
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [searchParams]);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSearchParams(query.trim() ? { q: query.trim() } : {});
  };

  const activeQuery = searchParams.get('q') || '';

  return (
    <div className="bg-white min-h-[80vh] pb-20">
      <div className="border-b border-[#E5E3DE] bg-[#F6F5F2]">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 py-8 sm:py-10 space-y-5">
          <h1 className="font-display text-3xl sm:text-4xl font-bold uppercase">
            {activeQuery ? `Results for "${activeQuery}"` : 'Search Archive'}
          </h1>
          <form onSubmit={handleSubmit} className="max-w-lg flex border border-[#0E0E0E] bg-white">
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search hoodies, tees, denim, olive..."
              className="flex-1 h-12 px-4 text-sm focus:outline-none"
            />
            <button
              type="submit"
              aria-label="Search"
              className="px-5 h-12 bg-[#0E0E0E] text-white flex items-center justify-center"
            >
              <Search size={18} />
            </button>
          </form>
        </div>
      </div>

      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 py-10">
        <p className="text-[11px] font-mono uppercase tracking-[0.16em] text-[#737373] mb-6">
          {loading ? 'Searching...' : `${products.length} Matching Pieces`}
        </p>
        <ProductGrid
          products={products}
          loading={loading}
          emptyTitle="No matching silhouettes"
          emptyDescription="Try searching for hoodies, boxy tee, jacket, denim, or cap."
        />
      </div>
    </div>
  );
}
