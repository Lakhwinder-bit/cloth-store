import { Link } from 'react-router-dom';
import { Heart } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import ProductGrid from '../components/product/ProductGrid';
import Button from '../components/ui/Button';

export default function WishlistPage() {
  const { wishlist } = useStore();

  return (
    <div className="bg-white min-h-[75vh] pb-20">
      <div className="border-b border-[#E5E3DE] bg-[#F6F5F2]">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 py-8 sm:py-10">
          <p className="text-[10px] font-mono uppercase tracking-[0.2em] text-[#737373] mb-1">
            Saved Uniforms
          </p>
          <h1 className="font-display text-3xl sm:text-4xl font-bold uppercase">
            Wishlist ({wishlist.length})
          </h1>
        </div>
      </div>

      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 py-10">
        {wishlist.length === 0 ? (
          <div className="py-20 text-center border border-dashed border-[#E5E3DE] bg-[#F6F5F2]/50">
            <div className="inline-flex h-14 w-14 border border-[#E5E3DE] bg-white items-center justify-center mb-4">
              <Heart size={20} strokeWidth={1.5} className="text-[#737373]" />
            </div>
            <h2 className="font-display text-lg font-bold uppercase">Nothing Saved Yet</h2>
            <p className="text-sm text-[#737373] mt-1.5 max-w-sm mx-auto">
              Tap the heart icon on any piece to keep your wishlist ready for the next drop.
            </p>
            <Link to="/shop" className="inline-block mt-6">
              <Button variant="primary">Explore Drops</Button>
            </Link>
          </div>
        ) : (
          <ProductGrid products={wishlist} />
        )}
      </div>
    </div>
  );
}
