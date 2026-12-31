import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Instagram, Youtube, Mail, MapPin } from 'lucide-react';
import { useStore } from '../../context/StoreContext';

export default function Footer() {
  const [email, setEmail] = useState('');
  const { showToast } = useStore();

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (!email.includes('@')) {
      showToast('Please enter a valid email address');
      return;
    }
    showToast('Welcome to the Archive. Check your inbox for 10% off.');
    setEmail('');
  };

  return (
    <footer className="bg-[#0E0E0E] text-white pt-14 sm:pt-16 pb-24 lg:pb-10 border-t border-white/10">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10">
        {/* Top grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 pb-12 border-b border-white/10">
          {/* Brand + Newsletter */}
          <div className="lg:col-span-5 space-y-5">
            <Link
              to="/"
              className="inline-block font-display font-bold text-2xl tracking-[0.2em] uppercase"
            >
              ARKIV<span className="text-[#C2B59F]">.</span>
            </Link>
            <p className="text-sm text-white/65 max-w-sm leading-relaxed">
              Independent architectural streetwear crafted in small batches from custom-milled heavyweight cotton. Designed in Bengaluru, shipped pan-India.
            </p>

            <form onSubmit={handleSubscribe} className="pt-2 max-w-sm">
              <p className="text-[10px] font-mono uppercase tracking-[0.2em] text-white/50 mb-2">
                Join Drop List — Get Early Access & 10% Off
              </p>
              <div className="flex border border-white/25 focus-within:border-white transition-colors">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="ENTER EMAIL ADDRESS"
                  className="flex-1 bg-transparent px-3.5 h-11 text-[11px] font-mono tracking-[0.08em] text-white placeholder:text-white/40 focus:outline-none"
                />
                <button
                  type="submit"
                  aria-label="Subscribe"
                  className="px-4 h-11 bg-white text-[#0E0E0E] hover:bg-[#ECEAE6] transition-colors flex items-center justify-center"
                >
                  <ArrowRight size={16} strokeWidth={2} />
                </button>
              </div>
            </form>

            <div className="flex items-center gap-3 pt-1">
              <a
                href="#instagram"
                onClick={(e) => e.preventDefault()}
                aria-label="Instagram"
                className="h-9 w-9 border border-white/20 flex items-center justify-center text-white/75 hover:border-white hover:text-white transition-colors"
              >
                <Instagram size={16} strokeWidth={1.6} />
              </a>
              <a
                href="#youtube"
                onClick={(e) => e.preventDefault()}
                aria-label="YouTube"
                className="h-9 w-9 border border-white/20 flex items-center justify-center text-white/75 hover:border-white hover:text-white transition-colors"
              >
                <Youtube size={16} strokeWidth={1.6} />
              </a>
              <a
                href="mailto:support@arkivstudio.in"
                aria-label="Email"
                className="h-9 w-9 border border-white/20 flex items-center justify-center text-white/75 hover:border-white hover:text-white transition-colors"
              >
                <Mail size={16} strokeWidth={1.6} />
              </a>
            </div>
          </div>

          {/* Link columns */}
          <div className="lg:col-span-7 grid grid-cols-2 sm:grid-cols-3 gap-8">
            <div>
              <h4 className="font-display text-[11px] font-bold uppercase tracking-[0.18em] text-white mb-4">
                Shop
              </h4>
              <ul className="space-y-2.5 text-[13px] text-white/60">
                <li><Link to="/shop" className="hover:text-white transition-colors">All Releases</Link></li>
                <li><Link to="/shop?filter=new" className="hover:text-white transition-colors">New Arrivals</Link></li>
                <li><Link to="/shop?category=hoodies" className="hover:text-white transition-colors">440GSM Hoodies</Link></li>
                <li><Link to="/shop?category=oversized-tees" className="hover:text-white transition-colors">Oversized Tees</Link></li>
                <li><Link to="/shop?category=outerwear" className="hover:text-white transition-colors">Outerwear</Link></li>
                <li><Link to="/shop?category=bottoms" className="hover:text-white transition-colors">Denim & Cargos</Link></li>
              </ul>
            </div>

            <div>
              <h4 className="font-display text-[11px] font-bold uppercase tracking-[0.18em] text-white mb-4">
                Client Care
              </h4>
              <ul className="space-y-2.5 text-[13px] text-white/60">
                <li><Link to="/orders" className="hover:text-white transition-colors">Track Your Order</Link></li>
                <li><Link to="/contact" className="hover:text-white transition-colors">Returns & Exchanges</Link></li>
                <li><Link to="/contact" className="hover:text-white transition-colors">Shipping Policy</Link></li>
                <li><Link to="/shop" className="hover:text-white transition-colors">Size Guide</Link></li>
                <li><Link to="/contact" className="hover:text-white transition-colors">Contact Us</Link></li>
              </ul>
            </div>

            <div className="col-span-2 sm:col-span-1">
              <h4 className="font-display text-[11px] font-bold uppercase tracking-[0.18em] text-white mb-4">
                Studio
              </h4>
              <ul className="space-y-2.5 text-[13px] text-white/60">
                <li><Link to="/about" className="hover:text-white transition-colors">Our Philosophy</Link></li>
                <li><Link to="/account" className="hover:text-white transition-colors">My Account</Link></li>
                <li><Link to="/wishlist" className="hover:text-white transition-colors">Wishlist</Link></li>
                <li className="pt-2 flex items-start gap-2 text-xs text-white/45">
                  <MapPin size={14} className="shrink-0 mt-0.5" />
                  <span>12th Main Indiranagar, Bengaluru 560038</span>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Bottom strip */}
        <div className="pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-[11px] text-white/45 font-mono uppercase tracking-[0.08em]">
          <p>© {new Date().getFullYear()} ARKIV STUDIO. ALL RIGHTS RESERVED.</p>
          <div className="flex flex-wrap items-center gap-2">
            {['UPI', 'VISA', 'MASTERCARD', 'RUPAY', 'COD'].map((method) => (
              <span
                key={method}
                className="px-2 py-0.5 border border-white/15 text-[9px] text-white/65"
              >
                {method}
              </span>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
