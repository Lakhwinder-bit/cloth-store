import { createContext, useContext, useState, useEffect, useCallback, useMemo } from 'react';
import { cartService } from '../services/cartService';

const StoreContext = createContext(null);

const loadJSON = (key, fallback) => {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
};

export const FREE_SHIPPING_THRESHOLD = 1999;
export const STANDARD_SHIPPING_FEE = 149;

export function StoreProvider({ children }) {
  const [cart, setCart] = useState(() => loadJSON('arkiv_cart_v1', []));
  const [wishlist, setWishlist] = useState(() => loadJSON('arkiv_wishlist_v1', []));
  const [user, setUser] = useState(() => loadJSON('arkiv_user_v1', null));
  const [coupon, setCoupon] = useState(() => loadJSON('arkiv_coupon_v1', null));
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [toasts, setToasts] = useState([]);

  useEffect(() => {
    localStorage.setItem('arkiv_cart_v1', JSON.stringify(cart));
  }, [cart]);

  useEffect(() => {
    localStorage.setItem('arkiv_wishlist_v1', JSON.stringify(wishlist));
  }, [wishlist]);

  useEffect(() => {
    if (user) {
      localStorage.setItem('arkiv_user_v1', JSON.stringify(user));
    } else {
      localStorage.removeItem('arkiv_user_v1');
    }
  }, [user]);

  useEffect(() => {
    if (coupon) {
      localStorage.setItem('arkiv_coupon_v1', JSON.stringify(coupon));
    } else {
      localStorage.removeItem('arkiv_coupon_v1');
    }
  }, [coupon]);

  const showToast = useCallback((message, type = 'default') => {
    const id = Date.now() + Math.random();
    setToasts((prev) => [...prev.slice(-2), { id, message, type }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 2800);
  }, []);

  const addToCart = useCallback(
    (product, { color, size, qty = 1, openDrawer = true } = {}) => {
      const selectedColor = color || product.colors[0];
      const selectedSize = size || product.sizes[Math.min(2, product.sizes.length - 1)] || product.sizes[0];
      const key = `${product.id}__${selectedColor.name}__${selectedSize}`;

      setCart((prev) => {
        const existing = prev.find((item) => item.key === key);
        if (existing) {
          return prev.map((item) =>
            item.key === key ? { ...item, qty: Math.min(10, item.qty + qty) } : item
          );
        }
        return [
          ...prev,
          {
            key,
            productId: product.id,
            slug: product.slug,
            name: product.name,
            price: product.price,
            mrp: product.mrp,
            color: selectedColor.name,
            colorHex: selectedColor.hex,
            size: selectedSize,
            qty,
            image: selectedColor.images?.[0] || product.colors[0]?.images?.[0],
          },
        ];
      });

      showToast(`Added ${product.name} (${selectedSize}) to bag`);
      if (openDrawer) setIsCartOpen(true);
    },
    [showToast]
  );

  const updateCartQty = useCallback((key, delta) => {
    setCart((prev) =>
      prev
        .map((item) => (item.key === key ? { ...item, qty: item.qty + delta } : item))
        .filter((item) => item.qty > 0)
    );
  }, []);

  const removeFromCart = useCallback(
    (key) => {
      setCart((prev) => prev.filter((item) => item.key !== key));
      showToast('Removed item from bag');
    },
    [showToast]
  );

  const clearCart = useCallback(() => {
    setCart([]);
    setCoupon(null);
  }, []);

  const toggleWishlist = useCallback(
    (product) => {
      setWishlist((prev) => {
        const exists = prev.some((item) => item.id === product.id);
        if (exists) {
          showToast('Removed from wishlist');
          return prev.filter((item) => item.id !== product.id);
        }
        showToast('Saved to wishlist');
        return [
          ...prev,
          {
            id: product.id,
            slug: product.slug,
            name: product.name,
            price: product.price,
            mrp: product.mrp,
            badge: product.badge,
            category: product.category,
            colors: product.colors,
            sizes: product.sizes,
            fit: product.fit,
            gsm: product.gsm,
          },
        ];
      });
    },
    [showToast]
  );

  const isInWishlist = useCallback(
    (productId) => wishlist.some((item) => item.id === productId),
    [wishlist]
  );

  const loginUser = useCallback((userData, token) => {
    setUser(userData);
    if (token) localStorage.setItem('arkiv_token', token);
    showToast(`Welcome back, ${userData.name.split(' ')[0]}`);
  }, [showToast]);

  const logoutUser = useCallback(() => {
    setUser(null);
    localStorage.removeItem('arkiv_token');
    showToast('Signed out');
  }, [showToast]);

  const subtotal = useMemo(
    () => cart.reduce((sum, item) => sum + item.price * item.qty, 0),
    [cart]
  );

  const mrpTotal = useMemo(
    () => cart.reduce((sum, item) => sum + (item.mrp || item.price) * item.qty, 0),
    [cart]
  );

  const cartCount = useMemo(
    () => cart.reduce((sum, item) => sum + item.qty, 0),
    [cart]
  );

  const discount = useMemo(() => {
    if (!coupon || subtotal < (coupon.minOrder || 0)) return 0;
    if (coupon.type === 'percent') return Math.round((subtotal * coupon.value) / 100);
    if (coupon.type === 'flat') return coupon.value;
    return 0;
  }, [coupon, subtotal]);

  const shipping = useMemo(() => {
    if (cart.length === 0) return 0;
    if (coupon?.type === 'shipping') return 0;
    return subtotal >= FREE_SHIPPING_THRESHOLD ? 0 : STANDARD_SHIPPING_FEE;
  }, [cart.length, coupon, subtotal]);

  const total = useMemo(
    () => Math.max(0, subtotal - discount + shipping),
    [subtotal, discount, shipping]
  );

  const applyCoupon = useCallback(
    async (code) => {
      const result = await cartService.validateCoupon(code, subtotal);
      setCoupon(result);
      showToast(`Coupon ${result.code} applied`);
      return result;
    },
    [subtotal, showToast]
  );

  const removeCoupon = useCallback(() => {
    setCoupon(null);
    showToast('Coupon removed');
  }, [showToast]);

  const value = {
    cart,
    wishlist,
    user,
    coupon,
    isCartOpen,
    setIsCartOpen,
    isSearchOpen,
    setIsSearchOpen,
    toasts,
    showToast,
    addToCart,
    updateCartQty,
    removeFromCart,
    clearCart,
    toggleWishlist,
    isInWishlist,
    loginUser,
    logoutUser,
    subtotal,
    mrpTotal,
    cartCount,
    discount,
    shipping,
    total,
    applyCoupon,
    removeCoupon,
  };

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>;
}

export function useStore() {
  const ctx = useContext(StoreContext);
  if (!ctx) throw new Error('useStore must be used inside StoreProvider');
  return ctx;
}
