import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { PRODUCTS } from '../data/catalog';

const StoreContext = createContext(null);

const STORAGE_KEYS = {
  cart: 'vogue3d_cart_v1',
  wishlist: 'vogue3d_wishlist_v1',
};

function readStorage(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

export function StoreProvider({ children }) {
  const [cart, setCart] = useState(() => readStorage(STORAGE_KEYS.cart, []));
  const [wishlist, setWishlist] = useState(() => readStorage(STORAGE_KEYS.wishlist, []));
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [quickViewProduct, setQuickViewProduct] = useState(null);
  const [toast, setToast] = useState(null);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.cart, JSON.stringify(cart));
    } catch {
      // ignore storage quota errors
    }
  }, [cart]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.wishlist, JSON.stringify(wishlist));
    } catch {
      // ignore storage quota errors
    }
  }, [wishlist]);

  const showToast = (message, tone = 'gold') => {
    setToast({ id: Date.now(), message, tone });
    window.clearTimeout(window.__vogue3dToastTimer);
    window.__vogue3dToastTimer = window.setTimeout(() => {
      setToast(null);
    }, 3000);
  };

  const addToCart = (product, { size, color, qty = 1 } = {}) => {
    const chosenSize = size || product.sizes?.[0] || 'M';
    const chosenColor = color || product.colors?.[0]?.name || 'Obsidian Black';
    const key = `${product.id}__${chosenSize}__${chosenColor}`;
    const unitPrice = product.discountPrice ?? product.price;

    setCart((prev) => {
      const existing = prev.find((item) => item.key === key);
      if (existing) {
        return prev.map((item) =>
          item.key === key ? { ...item, qty: Math.min(item.qty + qty, 10) } : item,
        );
      }
      return [
        ...prev,
        {
          key,
          productId: product.id,
          slug: product.slug,
          name: product.name,
          image: product.image,
          categoryLabel: product.categoryLabel,
          unitPrice,
          originalPrice: product.price,
          size: chosenSize,
          color: chosenColor,
          qty,
        },
      ];
    });

    showToast(`Added "${product.name}" to your bag`);
    setIsCartOpen(true);
  };

  const updateCartQty = (key, delta) => {
    setCart((prev) =>
      prev
        .map((item) => (item.key === key ? { ...item, qty: item.qty + delta } : item))
        .filter((item) => item.qty > 0),
    );
  };

  const removeFromCart = (key) => {
    setCart((prev) => prev.filter((item) => item.key !== key));
  };

  const clearCart = () => setCart([]);

  const toggleWishlist = (product) => {
    const exists = wishlist.includes(product.id);
    setWishlist((prev) =>
      exists ? prev.filter((id) => id !== product.id) : [...prev, product.id],
    );
    showToast(
      exists ? `Removed from wishlist` : `Saved "${product.name}" to wishlist`,
      exists ? 'silver' : 'gold',
    );
  };

  const isWishlisted = (productId) => wishlist.includes(productId);

  const wishlistProducts = useMemo(
    () => PRODUCTS.filter((p) => wishlist.includes(p.id)),
    [wishlist],
  );

  const cartCount = useMemo(
    () => cart.reduce((sum, item) => sum + item.qty, 0),
    [cart],
  );

  const cartSubtotal = useMemo(
    () => cart.reduce((sum, item) => sum + item.unitPrice * item.qty, 0),
    [cart],
  );

  const value = {
    cart,
    cartCount,
    cartSubtotal,
    wishlist,
    wishlistProducts,
    isCartOpen,
    setIsCartOpen,
    isSearchOpen,
    setIsSearchOpen,
    quickViewProduct,
    setQuickViewProduct,
    toast,
    showToast,
    addToCart,
    updateCartQty,
    removeFromCart,
    clearCart,
    toggleWishlist,
    isWishlisted,
  };

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>;
}

export function useStore() {
  const ctx = useContext(StoreContext);
  if (!ctx) throw new Error('useStore must be used within StoreProvider');
  return ctx;
}
