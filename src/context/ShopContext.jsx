import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';

const ShopContext = createContext(null);

const read = (key, fallback) => {
  try {
    const value = JSON.parse(localStorage.getItem(key));
    return value ?? fallback;
  } catch {
    return fallback;
  }
};

export function ShopProvider({ children }) {
  const [cart, setCart] = useState(() => read('kartly_cart', []));
  const [wishlist, setWishlist] = useState(() => read('kartly_wishlist', []));
  const [toasts, setToasts] = useState([]);

  // Persist to LocalStorage whenever data changes.
  useEffect(() => localStorage.setItem('kartly_cart', JSON.stringify(cart)), [cart]);
  useEffect(() => localStorage.setItem('kartly_wishlist', JSON.stringify(wishlist)), [wishlist]);

  const dismissToast = useCallback((id) => {
    setToasts((list) => list.filter((t) => t.id !== id));
  }, []);

  const showToast = useCallback(
    (message, type = 'success') => {
      const id = Date.now() + Math.random();
      setToasts((list) => [...list.slice(-2), { id, message, type }]);
      setTimeout(() => dismissToast(id), 2800);
    },
    [dismissToast]
  );

  const addToCart = (product, quantity = 1) => {
    setCart((items) => {
      const found = items.find((i) => i.id === product.id);
      if (found) {
        return items.map((i) => (i.id === product.id ? { ...i, quantity: i.quantity + quantity } : i));
      }
      return [...items, { ...product, quantity }];
    });
    showToast(`"${product.title.slice(0, 32)}…" added to cart`);
  };

  const updateQuantity = (id, quantity) => {
    if (quantity < 1) return;
    setCart((items) => items.map((i) => (i.id === id ? { ...i, quantity } : i)));
  };

  const removeFromCart = (id) => {
    setCart((items) => items.filter((i) => i.id !== id));
    showToast('Item removed from cart', 'info');
  };

  const clearCart = () => setCart([]);

  const isWishlisted = (id) => wishlist.some((p) => p.id === id);

  const toggleWishlist = (product) => {
    if (isWishlisted(product.id)) {
      setWishlist((list) => list.filter((p) => p.id !== product.id));
      showToast('Removed from wishlist', 'info');
    } else {
      setWishlist((list) => [...list, product]);
      showToast('Saved to wishlist');
    }
  };

  const placeOrder = (customer) => {
    const order = {
      id: `KTL-${Date.now().toString().slice(-8)}`,
      date: new Date().toISOString(),
      customer,
      items: cart,
      ...totals(cart),
    };
    const orders = read('kartly_orders', []);
    localStorage.setItem('kartly_orders', JSON.stringify([order, ...orders]));
    clearCart();
    return order;
  };

  const cartCount = cart.reduce((sum, i) => sum + i.quantity, 0);
  const summary = useMemo(() => totals(cart), [cart]);

  const value = {
    cart, wishlist, toasts, cartCount, summary,
    addToCart, updateQuantity, removeFromCart, clearCart,
    isWishlisted, toggleWishlist, placeOrder, showToast, dismissToast,
  };

  return <ShopContext.Provider value={value}>{children}</ShopContext.Provider>;
}

export const FREE_SHIPPING_AT = 100;

export function totals(items) {
  const subtotal = items.reduce((sum, i) => sum + i.price * i.quantity, 0);
  const shipping = subtotal === 0 || subtotal >= FREE_SHIPPING_AT ? 0 : 7.5;
  return { subtotal, shipping, total: subtotal + shipping };
}

export function useShop() {
  const ctx = useContext(ShopContext);
  if (!ctx) throw new Error('useShop must be used inside <ShopProvider>');
  return ctx;
}
