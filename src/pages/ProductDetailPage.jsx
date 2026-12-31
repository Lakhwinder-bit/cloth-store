import { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import {
  ChevronRight,
  ChevronDown,
  Heart,
  Star,
  Truck,
  RefreshCw,
  ShieldCheck,
  Minus,
  Plus,
  MapPin,
  Check,
  AlertCircle,
} from 'lucide-react';
import { productService } from '../services/productService';
import { useStore } from '../context/StoreContext';
import ProductGallery from '../components/product/ProductGallery';
import ColorSelector from '../components/product/ColorSelector';
import SizeSelector from '../components/product/SizeSelector';
import ProductGrid from '../components/product/ProductGrid';
import Button from '../components/ui/Button';
import Modal from '../components/ui/Modal';
import { ProductDetailSkeleton } from '../components/ui/LoadingSkeleton';
import { calcDiscountPercent, cn, formatDate, formatPrice } from '../utils/formatters';

const SIZE_CHART_IN = [
  { size: 'XS', chest: '42', length: '26.5', shoulder: '20.5' },
  { size: 'S', chest: '44', length: '27.5', shoulder: '21.5' },
  { size: 'M', chest: '46', length: '28.5', shoulder: '22.5' },
  { size: 'L', chest: '48', length: '29.5', shoulder: '23.5' },
  { size: 'XL', chest: '50', length: '30.5', shoulder: '24.5' },
  { size: 'XXL', chest: '52', length: '31.0', shoulder: '25.5' },
];

export default function ProductDetailPage() {
  const { slug } = useParams();
  const navigate = useNavigate();
  const { addToCart, toggleWishlist, isInWishlist } = useStore();

  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const [selectedColor, setSelectedColor] = useState(null);
  const [selectedSize, setSelectedSize] = useState('');
  const [sizeError, setSizeError] = useState(false);
  const [qty, setQty] = useState(1);
  const [sizeGuideOpen, setSizeGuideOpen] = useState(false);
  const [unit, setUnit] = useState('IN');
  const [openAccordion, setOpenAccordion] = useState('details');

  // PIN code delivery check
  const [pincode, setPincode] = useState('');
  const [pinLoading, setPinLoading] = useState(false);
  const [pinResult, setPinResult] = useState(null);

  useEffect(() => {
    let active = true;
    setLoading(true);
    setError('');
    setSelectedSize('');
    setSizeError(false);
    setQty(1);
    setPinResult(null);

    productService
      .getProductBySlug(slug)
      .then((res) => {
        if (!active) return;
        setData(res);
        setSelectedColor(res.product.colors[0]);
        if (res.product.sizes.length === 1) {
          setSelectedSize(res.product.sizes[0]);
        }
      })
      .catch((err) => {
        if (active) setError(err.message || 'Product not found');
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, [slug]);

  if (loading) return <ProductDetailSkeleton />;

  if (error || !data?.product) {
    return (
      <div className="max-w-lg mx-auto px-4 py-24 text-center">
        <h1 className="font-display text-2xl font-bold uppercase">Piece Not Found</h1>
        <p className="text-sm text-[#737373] mt-2">This drop may have sold out or moved.</p>
        <Link to="/shop" className="inline-block mt-6">
          <Button variant="primary">Back To Shop</Button>
        </Link>
      </div>
    );
  }

  const { product, related, reviews } = data;
  const activeColor = selectedColor || product.colors[0];
  const discount = calcDiscountPercent(product.price, product.mrp);
  const wishlisted = isInWishlist(product.id);
  const selectedStock = selectedSize ? product.stockBySize?.[selectedSize] ?? 10 : null;

  const ensureSelection = () => {
    if (!selectedSize) {
      setSizeError(true);
      return false;
    }
    setSizeError(false);
    return true;
  };

  const handleAddToCart = () => {
    if (!ensureSelection()) return;
    addToCart(product, { color: activeColor, size: selectedSize, qty, openDrawer: true });
  };

  const handleBuyNow = () => {
    if (!ensureSelection()) return;
    addToCart(product, { color: activeColor, size: selectedSize, qty, openDrawer: false });
    navigate('/checkout');
  };

  const handlePinCheck = async (e) => {
    e.preventDefault();
    setPinLoading(true);
    try {
      const res = await productService.checkPincode(pincode);
      setPinResult(res);
    } finally {
      setPinLoading(false);
    }
  };

  const formatMeasure = (val) =>
    unit === 'IN' ? `${val}"` : `${Math.round(parseFloat(val) * 2.54)} cm`;

  return (
    <div className="bg-white pb-24 lg:pb-16">
      {/* Breadcrumb */}
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 py-3.5 border-b border-[#F0EEEA]">
        <nav className="flex items-center gap-1.5 text-[10px] font-mono uppercase tracking-[0.14em] text-[#737373] overflow-x-auto no-scrollbar">
          <Link to="/" className="hover:text-[#0E0E0E] shrink-0">Home</Link>
          <ChevronRight size={11} className="shrink-0" />
          <Link to={`/shop?category=${product.category}`} className="hover:text-[#0E0E0E] shrink-0">
            {product.category.replace('-', ' ')}
          </Link>
          <ChevronRight size={11} className="shrink-0" />
          <span className="text-[#0E0E0E] truncate">{product.name}</span>
        </nav>
      </div>

      {/* Main PDP Grid */}
      <section className="max-w-[1440px] mx-auto px-0 sm:px-6 lg:px-10 pt-0 sm:pt-6 lg:pt-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12">
          {/* Gallery */}
          <div className="lg:col-span-7">
            <ProductGallery images={activeColor.images} productName={product.name} />
          </div>

          {/* Info Column */}
          <div className="lg:col-span-5 px-4 sm:px-0">
            <div className="lg:sticky lg:top-[116px] space-y-6">
              {/* Header */}
              <div className="space-y-2.5 border-b border-[#ECEAE6] pb-5">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[10px] font-mono uppercase tracking-[0.2em] text-[#737373]">
                    {product.collection} / {product.gsm} / {product.fit}
                  </span>
                  <div className="flex items-center gap-1 text-[11px] font-medium">
                    <Star size={12} className="fill-[#0E0E0E] text-[#0E0E0E]" />
                    <span>{product.rating}</span>
                    <span className="text-[#737373]">({product.reviewCount})</span>
                  </div>
                </div>

                <h1 className="font-display text-2xl sm:text-3xl font-bold uppercase tracking-[-0.01em] leading-tight">
                  {product.name}
                </h1>

                <div className="flex items-baseline gap-3 pt-1">
                  <span className="font-display text-2xl font-bold text-[#0E0E0E]">
                    {formatPrice(product.price)}
                  </span>
                  {product.mrp > product.price && (
                    <>
                      <span className="text-base text-[#8C8C8C] line-through">
                        {formatPrice(product.mrp)}
                      </span>
                      <span className="text-[11px] font-display font-bold uppercase tracking-[0.1em] text-[#A64B2A]">
                        {discount}% OFF
                      </span>
                    </>
                  )}
                </div>
                <p className="text-[11px] text-[#737373]">Inclusive of all taxes</p>
              </div>

              {/* Color Swatches */}
              <ColorSelector
                colors={product.colors}
                selectedColor={activeColor}
                onSelect={(color) => setSelectedColor(color)}
              />

              {/* Size Selector */}
              <SizeSelector
                sizes={product.sizes}
                stockBySize={product.stockBySize}
                selectedSize={selectedSize}
                onSelect={(sz) => {
                  setSelectedSize(sz);
                  setSizeError(false);
                }}
                onOpenSizeGuide={() => setSizeGuideOpen(true)}
                showError={sizeError}
              />

              {/* Stock availability note */}
              {selectedSize && (
                <p
                  className={cn(
                    'text-[11px] font-medium flex items-center gap-1.5 -mt-3',
                    selectedStock <= 3 ? 'text-[#A64B2A]' : 'text-[#3F4A3C]'
                  )}
                >
                  <span
                    className={cn(
                      'h-1.5 w-1.5 rounded-full',
                      selectedStock <= 3 ? 'bg-[#A64B2A]' : 'bg-[#3F4A3C]'
                    )}
                  />
                  {selectedStock <= 3
                    ? `Only ${selectedStock} left in size ${selectedSize} — order soon`
                    : `In stock — ships within 24 hours`}
                </p>
              )}

              {/* Quantity + Actions */}
              <div className="space-y-3 pt-1">
                <div className="flex items-center gap-3">
                  <div className="inline-flex items-center border border-[#E5E3DE] h-[50px]">
                    <button
                      type="button"
                      onClick={() => setQty((q) => Math.max(1, q - 1))}
                      aria-label="Decrease quantity"
                      className="w-11 h-full flex items-center justify-center hover:bg-[#F6F5F2]"
                    >
                      <Minus size={14} />
                    </button>
                    <span className="w-10 text-center text-sm font-mono">{qty}</span>
                    <button
                      type="button"
                      onClick={() => setQty((q) => Math.min(10, q + 1))}
                      aria-label="Increase quantity"
                      className="w-11 h-full flex items-center justify-center hover:bg-[#F6F5F2]"
                    >
                      <Plus size={14} />
                    </button>
                  </div>

                  <Button variant="primary" size="lg" fullWidth onClick={handleAddToCart}>
                    Add To Bag
                  </Button>

                  <button
                    type="button"
                    onClick={() => toggleWishlist(product)}
                    aria-label="Wishlist"
                    className="h-[50px] w-[50px] shrink-0 border border-[#E5E3DE] hover:border-[#0E0E0E] flex items-center justify-center transition-colors"
                  >
                    <Heart
                      size={18}
                      strokeWidth={1.65}
                      className={cn(wishlisted && 'fill-[#0E0E0E]')}
                    />
                  </button>
                </div>

                <Button variant="outline" size="lg" fullWidth onClick={handleBuyNow}>
                  Buy Now
                </Button>
              </div>

              {/* Delivery PIN Code Checker */}
              <div className="p-4 bg-[#F6F5F2] border border-[#E5E3DE] space-y-3">
                <div className="flex items-center gap-2 text-[11px] font-display font-bold uppercase tracking-[0.14em]">
                  <MapPin size={14} strokeWidth={1.7} />
                  Check Delivery Estimate
                </div>
                <form onSubmit={handlePinCheck} className="flex gap-2">
                  <input
                    type="text"
                    inputMode="numeric"
                    maxLength={6}
                    value={pincode}
                    onChange={(e) => setPincode(e.target.value.replace(/\D/g, ''))}
                    placeholder="Enter 6-digit PIN code"
                    className="flex-1 h-10 px-3 bg-white border border-[#D4D1C9] focus:border-[#0E0E0E] text-xs font-mono focus:outline-none"
                  />
                  <Button type="submit" variant="primary" size="sm" loading={pinLoading} className="h-10">
                    Check
                  </Button>
                </form>
                {pinResult && (
                  <p
                    className={cn(
                      'text-xs flex items-start gap-2',
                      pinResult.serviceable ? 'text-[#3F4A3C]' : 'text-[#A64B2A]'
                    )}
                  >
                    {pinResult.serviceable ? (
                      <Check size={14} className="shrink-0 mt-0.5" />
                    ) : (
                      <AlertCircle size={14} className="shrink-0 mt-0.5" />
                    )}
                    <span>{pinResult.message}</span>
                  </p>
                )}
              </div>

              {/* Trust Badges */}
              <div className="grid grid-cols-3 gap-2 py-2 text-center">
                {[
                  { icon: Truck, label: 'Free Express\nAbove ₹1,999' },
                  { icon: RefreshCw, label: '14-Day Easy\nExchange' },
                  { icon: ShieldCheck, label: 'COD & Secure\nPayments' },
                ].map(({ icon: Icon, label }) => (
                  <div key={label} className="py-2.5 border border-[#ECEAE6] flex flex-col items-center gap-1.5">
                    <Icon size={16} strokeWidth={1.5} />
                    <span className="text-[10px] leading-tight text-[#525252] whitespace-pre-line">
                      {label}
                    </span>
                  </div>
                ))}
              </div>

              {/* Accordion Sections */}
              <div className="border-t border-[#E5E3DE] divide-y divide-[#E5E3DE]">
                {[
                  {
                    id: 'details',
                    title: 'Description & Fabric Details',
                    content: (
                      <div className="space-y-3 text-sm text-[#525252] leading-relaxed">
                        <p>{product.description}</p>
                        <ul className="space-y-1.5 list-disc pl-4 text-[13px]">
                          {product.details.map((d) => (
                            <li key={d}>{d}</li>
                          ))}
                        </ul>
                      </div>
                    ),
                  },
                  {
                    id: 'care',
                    title: 'Wash & Care Instructions',
                    content: (
                      <ul className="space-y-1.5 text-[13px] text-[#525252] list-disc pl-4">
                        <li>Machine wash cold inside out with similar colors.</li>
                        <li>Use mild liquid detergent. Do not bleach.</li>
                        <li>Dry flat in shade to preserve boxy structure.</li>
                        <li>Do not iron directly on prints or ribbed collars.</li>
                      </ul>
                    ),
                  },
                  {
                    id: 'shipping',
                    title: 'Shipping & Returns',
                    content: (
                      <p className="text-[13px] text-[#525252] leading-relaxed">
                        Dispatched from our Bengaluru studio within 24 business hours. Free express shipping on orders above ₹1,999. Returns & size exchanges accepted within 14 days of delivery with original tags attached.
                      </p>
                    ),
                  },
                ].map((section) => {
                  const open = openAccordion === section.id;
                  return (
                    <div key={section.id}>
                      <button
                        type="button"
                        onClick={() => setOpenAccordion(open ? '' : section.id)}
                        className="w-full py-4 flex items-center justify-between text-left"
                      >
                        <span className="font-display text-xs font-bold uppercase tracking-[0.14em]">
                          {section.title}
                        </span>
                        <ChevronDown
                          size={16}
                          className={cn('transition-transform duration-200', open && 'rotate-180')}
                        />
                      </button>
                      {open && <div className="pb-5">{section.content}</div>}
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Customer Reviews */}
      <section className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 mt-16 sm:mt-24 pt-12 border-t border-[#E5E3DE]">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <div>
            <p className="text-[10px] font-mono uppercase tracking-[0.22em] text-[#737373] mb-1">
              Verified Buyers
            </p>
            <h2 className="font-display text-2xl sm:text-3xl font-bold uppercase">
              Customer Reviews
            </h2>
          </div>
          <div className="flex items-center gap-3">
            <span className="font-display text-3xl font-bold">{product.rating}</span>
            <div>
              <div className="flex items-center gap-0.5">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} size={13} className="fill-[#0E0E0E] text-[#0E0E0E]" />
                ))}
              </div>
              <p className="text-[11px] text-[#737373] mt-0.5">
                Based on {product.reviewCount} reviews
              </p>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-5">
          {reviews.map((rev) => (
            <div key={rev.id} className="border border-[#E5E3DE] p-5 bg-[#F6F5F2]/40 flex flex-col justify-between gap-4">
              <div>
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-0.5">
                    {Array.from({ length: rev.rating }).map((_, i) => (
                      <Star key={i} size={12} className="fill-[#0E0E0E] text-[#0E0E0E]" />
                    ))}
                  </div>
                  <span className="text-[10px] font-mono text-[#737373]">
                    {formatDate(rev.date)}
                  </span>
                </div>
                <h4 className="font-display text-sm font-bold">{rev.title}</h4>
                <p className="text-[13px] text-[#525252] mt-1.5 leading-relaxed">{rev.comment}</p>
              </div>
              <div className="flex items-center justify-between text-[11px] text-[#737373] pt-3 border-t border-[#ECEAE6]">
                <span className="font-medium text-[#0E0E0E]">
                  {rev.author}, {rev.city}
                </span>
                <span className="font-mono">Size {rev.sizePurchased}</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Related Products */}
      <section className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 mt-16 sm:mt-20">
        <h2 className="font-display text-2xl sm:text-3xl font-bold uppercase mb-6">
          Complete The Fit
        </h2>
        <ProductGrid products={related} />
      </section>

      {/* Mobile Sticky Add-To-Bag Bar */}
      <div className="lg:hidden fixed bottom-0 inset-x-0 z-30 bg-white/95 backdrop-blur-md border-t border-[#E5E3DE] px-4 py-3 pb-safe-b flex items-center gap-3">
        <div className="min-w-0">
          <p className="text-[10px] font-mono uppercase text-[#737373] truncate">
            {selectedSize ? `Size ${selectedSize}` : 'Pick Size'}
          </p>
          <p className="font-display text-base font-bold leading-none mt-0.5">
            {formatPrice(product.price)}
          </p>
        </div>
        <Button variant="primary" size="lg" className="flex-1" onClick={handleAddToCart}>
          Add To Bag
        </Button>
      </div>

      {/* Size Guide Modal */}
      <Modal
        isOpen={sizeGuideOpen}
        onClose={() => setSizeGuideOpen(false)}
        title="Size & Fit Guide"
        subtitle="Boxy oversized cut. Size down for a closer regular fit."
      >
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <span className="text-xs text-[#737373]">Garment measurements</span>
            <div className="inline-flex border border-[#E5E3DE]">
              {['IN', 'CM'].map((u) => (
                <button
                  key={u}
                  type="button"
                  onClick={() => setUnit(u)}
                  className={cn(
                    'px-3 py-1 text-[10px] font-mono uppercase',
                    unit === u ? 'bg-[#0E0E0E] text-white' : 'bg-white text-[#525252]'
                  )}
                >
                  {u}
                </button>
              ))}
            </div>
          </div>

          <div className="overflow-x-auto border border-[#E5E3DE]">
            <table className="w-full text-left text-xs">
              <thead className="bg-[#F6F5F2] border-b border-[#E5E3DE] font-mono uppercase text-[10px] tracking-[0.12em]">
                <tr>
                  <th className="py-2.5 px-3">Size</th>
                  <th className="py-2.5 px-3">Chest</th>
                  <th className="py-2.5 px-3">Length</th>
                  <th className="py-2.5 px-3">Shoulder</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#ECEAE6]">
                {SIZE_CHART_IN.map((row) => (
                  <tr key={row.size}>
                    <td className="py-2.5 px-3 font-display font-bold">{row.size}</td>
                    <td className="py-2.5 px-3 font-mono">{formatMeasure(row.chest)}</td>
                    <td className="py-2.5 px-3 font-mono">{formatMeasure(row.length)}</td>
                    <td className="py-2.5 px-3 font-mono">{formatMeasure(row.shoulder)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-[11px] text-[#737373]">
            Measurements may vary by ±0.5" due to enzyme washing.
          </p>
        </div>
      </Modal>
    </div>
  );
}
