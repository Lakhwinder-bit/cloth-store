import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { Leaf, Feather, Shirt } from "lucide-react";
import {
  ArrowRight,
  Truck,
  RefreshCw,
  ShieldCheck,
  Layers,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import {
  HERO_SLIDES,
  CATEGORIES,
  PRODUCTS,
  COLLECTIONS,
  BRAND_IMAGES,
} from "../data/mockData";
import ProductGrid from "../components/product/ProductGrid";
import CategoryCard from "../components/product/CategoryCard";
import Button from "../components/ui/Button";
import { useStore } from "../context/StoreContext";
import { formatPrice } from "../utils/formatters";

function SectionHeader({ eyebrow, title, linkTo, linkLabel = "View All" }) {
  return (
    <div className="flex items-end justify-between gap-4 mb-6 sm:mb-8">
      <div>
        {eyebrow && (
          <p className="text-[10px] font-mono uppercase tracking-[0.22em] text-[#737373] mb-1.5">
            {eyebrow}
          </p>
        )}
        <h2 className="font-display text-2xl sm:text-3xl lg:text-[34px] font-bold uppercase tracking-[-0.01em] leading-none text-[#0E0E0E]">
          {title}
        </h2>
      </div>
      {linkTo && (
        <Link
          to={linkTo}
          className="inline-flex items-center gap-1.5 text-[11px] font-display font-semibold uppercase tracking-[0.14em] text-[#0E0E0E] border-b border-[#0E0E0E] pb-0.5 hover:opacity-65 transition-opacity shrink-0"
        >
          {linkLabel}
          <ArrowRight size={13} strokeWidth={2} />
        </Link>
      )}
    </div>
  );
}

const fadeUp = {
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.15 },
  transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] },
};

export default function HomePage() {
  const [heroIdx, setHeroIdx] = useState(0);
  const [newsletterEmail, setNewsletterEmail] = useState("");
  const { showToast, addToCart } = useStore();

  useEffect(() => {
    const timer = setInterval(() => {
      setHeroIdx((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 6500);
    return () => clearInterval(timer);
  }, []);

  const currentHero = HERO_SLIDES[heroIdx];
  const newArrivals = PRODUCTS.filter((p) => p.isNew).slice(0, 4);
  const trending = PRODUCTS.filter((p) => p.isTrending).slice(0, 4);
  const bestSellers = PRODUCTS.filter((p) => p.isBestSeller).slice(0, 4);
  const spotlightProduct = PRODUCTS[0];

  const handleNewsletter = (e) => {
    e.preventDefault();
    if (!newsletterEmail.includes("@")) {
      showToast("Enter a valid email address");
      return;
    }
    showToast("Subscribed! Code ARKIV10 unlocked for 10% off.");
    setNewsletterEmail("");
  };

  return (
    <div className="bg-white">
      {/* 1. HERO CAMPAIGN BANNER */}
      <section className="relative w-full h-[78svh] min-h-[520px] max-h-[820px] bg-[#141414] overflow-hidden">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentHero.id}
            initial={{ opacity: 0.2, scale: 1.04 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0.2 }}
            transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
            className="absolute inset-0"
          >
            <img
              src={currentHero.image}
              alt={currentHero.title}
              className="hidden sm:block w-full h-full object-cover object-center"
            />
            <img
              src={currentHero.mobileImage}
              alt={currentHero.title}
              className="sm:hidden w-full h-full object-cover object-top"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/35 to-black/15" />
            <div className="hidden sm:block absolute inset-0 bg-gradient-to-r from-black/65 via-black/20 to-transparent" />
          </motion.div>
        </AnimatePresence>

        {/* Hero Copy */}
        <div className="relative z-10 h-full max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 flex flex-col justify-end pb-12 sm:pb-16 lg:pb-20">
          <motion.div
            key={`copy-${currentHero.id}`}
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="max-w-xl"
          >
            <p className="inline-flex items-center gap-2 text-[10px] sm:text-[11px] font-mono uppercase tracking-[0.24em] text-white/85 mb-3">
              <span className="h-[1px] w-6 bg-[#C2B59F]" />
              {currentHero.eyebrow}
            </p>
            <h1 className="font-display text-[42px] sm:text-[62px] lg:text-[78px] font-bold uppercase text-white leading-[0.94] tracking-[-0.03em] whitespace-pre-line">
              {currentHero.title}
            </h1>
            <p className="text-[13px] sm:text-[15px] text-white/80 mt-4 leading-relaxed max-w-md">
              {currentHero.subtitle}
            </p>
            <div className="flex flex-wrap items-center gap-3 mt-6 sm:mt-8">
              <Link to={currentHero.primaryCta.to}>
                <Button variant="secondary" size="lg">
                  {currentHero.primaryCta.label}
                  <ArrowRight size={15} />
                </Button>
              </Link>
              <Link to={currentHero.secondaryCta.to}>
                <Button variant="outlineLight" size="lg">
                  {currentHero.secondaryCta.label}
                </Button>
              </Link>
            </div>
          </motion.div>

          {/* Slider Controls */}
          <div className="absolute hidden right-4 sm:right-6 lg:right-10 bottom-12 sm:bottom-16 lg:bottom-20 sm:flex items-center gap-2">
            <span className="hidden sm:inline text-[11px] font-mono text-white/75 mr-2">
              0{heroIdx + 1} / 0{HERO_SLIDES.length}
            </span>
            <button
              type="button"
              onClick={() =>
                setHeroIdx(
                  (p) => (p - 1 + HERO_SLIDES.length) % HERO_SLIDES.length,
                )
              }
              aria-label="Previous slide"
              className="h-9 w-9 border border-white/40 bg-black/25 backdrop-blur-sm text-white flex items-center justify-center hover:bg-white hover:text-[#0E0E0E] transition-colors"
            >
              <ChevronLeft size={16} />
            </button>
            <button
              type="button"
              onClick={() => setHeroIdx((p) => (p + 1) % HERO_SLIDES.length)}
              aria-label="Next slide"
              className="h-9 w-9 border border-white/40 bg-black/25 backdrop-blur-sm text-white flex items-center justify-center hover:bg-white hover:text-[#0E0E0E] transition-colors"
            >
              <ChevronRight size={16} />
            </button>
          </div>
        </div>
      </section>
      {/* 2. BRAND VALUES STRIP */}
      {/* <section className="border-b border-[#E5E3DE] bg-[#F6F5F2]">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 py-5">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
            {[
              {
                icon: Layers,
                title: "280–440GSM Heavyweight",
                desc: "Custom-milled combed cotton",
              },
              {
                icon: Truck,
                title: "Free Express Shipping",
                desc: "On all orders above ₹1,999",
              },
              {
                icon: RefreshCw,
                title: "14-Day Easy Exchange",
                desc: "Instant doorstep size swap",
              },
              {
                icon: ShieldCheck,
                title: "Verified Quality Check",
                desc: "Pre-shrunk & enzyme washed",
              },
            ].map(({ icon: Icon, title, desc }) => (
              <div key={title} className="flex items-start gap-3">
                <Icon
                  size={18}
                  strokeWidth={1.6}
                  className="text-[#0E0E0E] shrink-0 mt-0.5"
                />
                <div>
                  <p className="font-display text-[11px] font-bold uppercase tracking-[0.08em] text-[#0E0E0E]">
                    {title}
                  </p>
                  <p className="text-[11px] text-[#737373] mt-0.5">{desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section> */}
      {/* 3. SHOP BY CATEGORY */}
      <motion.section
        {...fadeUp}
        className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 py-14 sm:py-16 lg:py-20"
      >
        <SectionHeader
          eyebrow="Browse Uniforms"
          title="Shop By Category"
          linkTo="/shop"
          linkLabel="Explore All"
        />
        {/* Horizontal scroll on mobile / 6-col grid on desktop */}
        <div className="flex lg:grid lg:grid-cols-6 gap-3 sm:gap-4 overflow-x-auto lg:overflow-visible no-scrollbar -mx-4 px-4 lg:mx-0 lg:px-0 pb-1">
          {CATEGORIES.map((cat) => (
            <CategoryCard key={cat.id} category={cat} compact />
          ))}
        </div>
      </motion.section>
      {/* 4. NEW ARRIVALS */}
      <motion.section
        {...fadeUp}
        className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 pb-14 sm:pb-20"
      >
        <SectionHeader
          eyebrow="Drop 04 — Just Landed"
          title="New Arrivals"
          linkTo="/shop?filter=new"
          linkLabel="Shop New"
        />
        <ProductGrid products={newArrivals} />
      </motion.section>
      {/* 5. PROMOTIONAL COLLECTION BANNERS */}
      <section className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 pb-14 sm:pb-20">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-5">
          {COLLECTIONS.slice(0, 2).map((col) => (
            <Link
              key={col.id}
              to={col.link}
              className="group relative block aspect-[4/5] sm:aspect-[5/4] overflow-hidden bg-[#161616]"
            >
              <img
                src={col.image}
                alt={col.name}
                loading="lazy"
                className="w-full h-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/25 to-transparent" />
              <div className="absolute inset-0 p-6 sm:p-8 flex flex-col justify-between text-white">
                <span className="self-start text-[10px] font-mono uppercase tracking-[0.2em] border border-white/45 px-2.5 py-1 bg-black/25 backdrop-blur-sm">
                  {col.tag}
                </span>
                <div>
                  <p className="text-[11px] font-mono uppercase tracking-[0.16em] text-white/75 mb-1.5">
                    {col.subtitle}
                  </p>
                  <h3 className="font-display text-3xl sm:text-4xl font-bold uppercase tracking-[-0.01em] leading-none">
                    {col.name}
                  </h3>
                  <p className="text-xs sm:text-sm text-white/80 mt-2.5 max-w-sm">
                    {col.description}
                  </p>
                  <span className="inline-flex items-center gap-2 mt-5 text-[11px] font-display font-semibold uppercase tracking-[0.16em] border-b border-white pb-1 group-hover:gap-3 transition-all">
                    Explore Drop <ArrowRight size={14} />
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>
      {/* 6. TRENDING NOW */}
      <motion.section
        {...fadeUp}
        className="bg-[#F6F5F2] border-y border-[#E5E3DE] py-14 sm:py-20"
      >
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10">
          <SectionHeader
            eyebrow="Most Wanted This Week"
            title="Trending Now"
            linkTo="/shop?filter=trending"
            linkLabel="See Trending"
          />
          <ProductGrid products={trending} />
        </div>
      </motion.section>
      {/* 7. FEATURED COLLECTION SPOTLIGHT */}
      <motion.section
        {...fadeUp}
        className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 py-14 sm:py-20"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 border border-[#E5E3DE] bg-white overflow-hidden">
          {/* LEFT - MODEL IMAGE */}
          <div className="lg:col-span-5 aspect-[4/5] lg:aspect-auto lg:min-h-[600px] bg-[#ECEAE6] overflow-hidden">
            <img
              src="public/images/bycollection.png"
              alt="ARKIV Essential Cotton T-Shirt"
              loading="lazy"
              className="w-full h-full object-cover object-center"
            />
          </div>

          {/* RIGHT - STATIC CONTENT */}
          <div className="lg:col-span-7 p-6 sm:p-10 lg:p-14 flex flex-col justify-center">
            <p className="text-[10px] font-mono uppercase tracking-[0.24em] text-[#A64B2A] mb-4">
              THE ARKIV ESSENTIAL
            </p>

            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold uppercase tracking-tight leading-[1.05]">
              Essential Cotton T-Shirt
            </h2>

            <p className="text-base sm:text-lg font-medium text-[#333] mt-4">
              Comfort, Fit and Durability — Made for Everyday Wear.
            </p>

            <p className="text-sm text-[#737373] mt-4 leading-7 max-w-xl">
              Discover everyday comfort with our premium cotton T-shirts. Soft,
              breathable and lightweight fabric meets a clean, structured fit
              designed to keep you comfortable throughout the day.
            </p>

            {/* PRODUCT FEATURES */}
            <div className="grid grid-cols-3 gap-3 sm:gap-5 mt-8 mb-8">
              <div className="text-center px-1">
                <div className="w-12 h-12 mx-auto flex items-center justify-center bg-[#F5F5F3] rounded-lg">
                  <Leaf size={23} strokeWidth={1.5} />
                </div>

                <h3 className="text-xs sm:text-sm font-bold mt-3">
                  Premium Cotton
                </h3>

                <p className="text-[10px] sm:text-xs text-[#777] mt-2 leading-relaxed">
                  Soft, breathable and skin-friendly
                </p>
              </div>

              <div className="text-center px-1 border-x border-[#E5E3DE]">
                <div className="w-12 h-12 mx-auto flex items-center justify-center bg-[#F5F5F3] rounded-lg">
                  <Feather size={23} strokeWidth={1.5} />
                </div>

                <h3 className="text-xs sm:text-sm font-bold mt-3">
                  Lightweight
                </h3>

                <p className="text-[10px] sm:text-xs text-[#777] mt-2 leading-relaxed">
                  Easy and comfortable all day
                </p>
              </div>

              <div className="text-center px-1">
                <div className="w-12 h-12 mx-auto flex items-center justify-center bg-[#F5F5F3] rounded-lg">
                  <Shirt size={23} strokeWidth={1.5} />
                </div>

                <h3 className="text-xs sm:text-sm font-bold mt-3">
                  Ribbed Crew Neck
                </h3>

                <p className="text-[10px] sm:text-xs text-[#777] mt-2 leading-relaxed">
                  Structured neckline that holds shape
                </p>
              </div>
            </div>

            {/* STATIC BUTTONS */}
            <div className="flex flex-wrap gap-3 mt-7">
              <Link to="/shop">
                <Button variant="primary" size="lg">
                  SHOP NOW →
                </Button>
              </Link>

              <Link to="/about">
                <Button variant="outline" size="lg">
                  DISCOVER ARKIV
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </motion.section>

      {/* 8. BEST SELLERS */}
      <motion.section
        {...fadeUp}
        className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 pb-16 sm:pb-20"
      >
        <SectionHeader
          eyebrow="Community Favorites"
          title="Best Sellers"
          linkTo="/shop?filter=bestsellers"
          linkLabel="Shop All"
        />
        <ProductGrid products={bestSellers} />
      </motion.section>
      {/* 9. BRAND STORY SECTION */}
      <section className="bg-[#0E0E0E] text-white">
        <div className="max-w-[1440px] mx-auto grid grid-cols-1 lg:grid-cols-12">
          <div className="lg:col-span-6 p-8 sm:p-12 lg:p-20 flex flex-col justify-center">
            <p className="text-[10px] font-mono uppercase tracking-[0.26em] text-[#C2B59F] mb-4">
              THE ARKIV PHILOSOPHY
            </p>
            <h2 className="font-display text-3xl sm:text-5xl font-bold uppercase leading-[0.98] tracking-[-0.02em]">
              SIMPLE STYLE.
              <br />
              EVERYDAY COMFORT.
            </h2>
            <p className="text-sm sm:text-[15px] text-white/70 mt-6 leading-relaxed max-w-md">
              We believe great everyday fashion doesn't need to be complicated
              or expensive. ARKIV brings together comfortable fabrics, timeless
              designs and effortless everyday style.
            </p>
            <div className="grid grid-cols-3 gap-6 mt-8 pt-8 border-t border-white/15 max-w-md">
              <div>
                <p className="font-display text-2xl sm:text-3xl font-bold">
                  440
                </p>
                <p className="text-[10px] font-mono uppercase tracking-[0.14em] text-white/55 mt-1">
                  Peak GSM
                </p>
              </div>
              <div>
                <p className="font-display text-2xl sm:text-3xl font-bold">
                  150
                </p>
                <p className="text-[10px] font-mono uppercase tracking-[0.14em] text-white/55 mt-1">
                  Small Batches
                </p>
              </div>
              <div>
                <p className="font-display text-2xl sm:text-3xl font-bold">
                  4.8
                </p>
                <p className="text-[10px] font-mono uppercase tracking-[0.14em] text-white/55 mt-1">
                  Avg Rating
                </p>
              </div>
            </div>
            <div className="mt-8">
              <Link to="/about">
                <Button variant="outlineLight" size="lg">
                  Read Our Story
                  <ArrowRight size={15} />
                </Button>
              </Link>
            </div>
          </div>
          <div className="lg:col-span-6 aspect-[4/3] lg:aspect-auto lg:min-h-[560px] overflow-hidden bg-[#1A1A1A]">
            <img
              src="public/images/storyImage.png"
              alt="ARKIV studio streetwear campaign"
              loading="lazy"
              className="w-full h-full object-cover object-center opacity-95"
            />
          </div>
        </div>
      </section>
      {/* 10. NEWSLETTER SUBSCRIPTION */}
      <section className="bg-[#F6F5F2] border-b border-[#E5E3DE] py-16 sm:py-20">
        <div className="max-w-2xl mx-auto px-4 sm:px-6 text-center">
          <p className="text-[10px] font-mono uppercase tracking-[0.26em] text-[#737373] mb-3">
            Archive Dispatch
          </p>
          <h2 className="font-display text-2xl sm:text-4xl font-bold uppercase tracking-[-0.01em]">
            Early Access To Every Drop
          </h2>
          <p className="text-sm text-[#525252] mt-3 max-w-md mx-auto">
            Join 18,000+ members receiving private restock alerts, numbered
            capsule drops, and 10% off your first order.
          </p>
          <form
            onSubmit={handleNewsletter}
            className="mt-7 flex flex-col sm:flex-row gap-2.5 max-w-md mx-auto"
          >
            <input
              type="email"
              value={newsletterEmail}
              onChange={(e) => setNewsletterEmail(e.target.value)}
              placeholder="YOUR EMAIL ADDRESS"
              className="flex-1 h-12 px-4 bg-white border border-[#D4D1C9] focus:border-[#0E0E0E] text-[12px] font-mono tracking-[0.06em] placeholder:text-[#9A9A96] focus:outline-none transition-colors"
            />
            <Button type="submit" variant="primary" size="lg">
              Unlock 10% Off
            </Button>
          </form>
          <p className="text-[10px] font-mono uppercase tracking-[0.12em] text-[#8C8C8C] mt-3">
            No spam. Unsubscribe anytime. Code: ARKIV10
          </p>
        </div>
      </section>
    </div>
  );
}
