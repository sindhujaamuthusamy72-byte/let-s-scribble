import { createContext, useCallback, useEffect, useMemo, useState } from 'react';
import { getProductBySlugOrId } from '@/data/productsCatalog';
import { useAuth } from '@/hooks/useAuth';
import './ShopContext.css';

export const ShopContext = createContext(null);

export const GIFT_WRAP_FEE = 49;
const STORAGE_KEY = 'lets_scribble_shop_state_v1';

function buildCartItemKey(productId, variantColor, variantSize) {
  return `${productId}::${variantColor || 'default'}::${variantSize || 'standard'}`;
}

function readPersistedState() {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

export function ShopProvider({ children }) {
  const {
    user,
    birthdayInfo,
    isAuthenticated,
    pendingAction,
    clearPendingAction,
    openSignInModal,
  } = useAuth();

  const initial = useMemo(() => readPersistedState(), []);
  const [cart, setCart] = useState(() => initial?.cart || []);
  const [wishlist, setWishlist] = useState(() => initial?.wishlist || []);
  const [giftWrap, setGiftWrap] = useState(() => Boolean(initial?.giftWrap));
  const [giftNote, setGiftNote] = useState(() => initial?.giftNote || '');
  const [birthdayClaimedByEmail, setBirthdayClaimedByEmail] = useState(
    () => initial?.birthdayClaimedByEmail || {}
  );
  const [toastMessage, setToastMessage] = useState('');

  useEffect(() => {
    try {
      window.localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({ cart, wishlist, giftWrap, giftNote, birthdayClaimedByEmail })
      );
    } catch {
      // Ignore storage errors
    }
  }, [cart, wishlist, giftWrap, giftNote, birthdayClaimedByEmail]);

  useEffect(() => {
    if (!toastMessage) return undefined;
    const timer = window.setTimeout(() => setToastMessage(''), 3400);
    return () => window.clearTimeout(timer);
  }, [toastMessage]);

  const applyAddToCart = useCallback((product, options = {}) => {
    if (product.stock <= 0) return;
    const color = options.color || product.colors?.[0] || 'Default';
    const size = options.size || product.sizes?.[0] || 'Standard';
    const requestedQty = Math.max(1, Number(options.quantity) || 1);
    const key = buildCartItemKey(product.id, color, size);

    setCart((prev) => {
      const existing = prev.find((entry) => entry.key === key);
      if (existing) {
        const nextQty = Math.min(product.stock, existing.quantity + requestedQty);
        return prev.map((entry) =>
          entry.key === key ? { ...entry, quantity: nextQty } : entry
        );
      }
      return [
        ...prev,
        {
          key,
          productId: product.id,
          variantColor: color,
          variantSize: size,
          quantity: Math.min(product.stock, requestedQty),
        },
      ];
    });

    setToastMessage(`Added "${product.name}" to your bag.`);
  }, []);

  const applyAddKitToCart = useCallback((kitTitle, kitItems = []) => {
    setCart((prev) => {
      let updated = [...prev];
      kitItems.forEach(({ product, quantity }) => {
        if (!product || product.stock <= 0) return;
        const color = product.colors?.[0] || 'Default';
        const size = product.sizes?.[0] || 'Standard';
        const key = buildCartItemKey(product.id, color, size);
        const existing = updated.find((entry) => entry.key === key);
        if (existing) {
          const nextQty = Math.min(product.stock, existing.quantity + quantity);
          updated = updated.map((entry) =>
            entry.key === key ? { ...entry, quantity: nextQty } : entry
          );
        } else {
          updated.push({
            key,
            productId: product.id,
            variantColor: color,
            variantSize: size,
            quantity: Math.min(product.stock, quantity),
          });
        }
      });
      return updated;
    });

    setToastMessage(`Added customised "${kitTitle}" to your bag.`);
  }, []);

  const applyToggleWishlist = useCallback((product) => {
    setWishlist((prev) => {
      const exists = prev.includes(product.id);
      setToastMessage(
        exists
          ? `Removed "${product.name}" from your wishlist.`
          : `Saved "${product.name}" to your wishlist.`
      );
      return exists ? prev.filter((id) => id !== product.id) : [...prev, product.id];
    });
  }, []);

  const userEmailKey = user?.email?.toLowerCase() || '';

  const activateBirthdayPrivilege = useCallback(() => {
    if (!isAuthenticated) {
      openSignInModal({ type: 'CLAIM_BIRTHDAY', payload: {} });
      return { status: 'auth-required' };
    }
    if (!birthdayInfo) {
      return { status: 'missing-birthdate' };
    }
    if (birthdayInfo.isBirthdayMonth) {
      setBirthdayClaimedByEmail((prev) => ({ ...prev, [userEmailKey]: true }));
      setToastMessage(
        birthdayInfo.isActualBirthday
          ? `Happy Birthday! ${birthdayInfo.discountPercent}% discount + complimentary birthday gift activated.`
          : `${birthdayInfo.monthName} Birthday Privilege (${birthdayInfo.discountPercent}% off) activated.`
      );
      return { status: 'activated', ...birthdayInfo };
    }
    return { status: 'upcoming', ...birthdayInfo };
  }, [isAuthenticated, birthdayInfo, openSignInModal, userEmailKey]);

  useEffect(() => {
    if (!isAuthenticated || !pendingAction) {
      return;
    }

    const { type, payload } = pendingAction;
    if (type === 'ADD_TO_CART' && payload?.product) {
      applyAddToCart(payload.product, payload.options);
    } else if (type === 'ADD_KIT_TO_CART' && payload?.items) {
      applyAddKitToCart(payload.kitTitle || 'Stationery Kit', payload.items);
    } else if (type === 'TOGGLE_WISHLIST' && payload?.product) {
      applyToggleWishlist(payload.product);
    } else if (type === 'CLAIM_BIRTHDAY') {
      if (birthdayInfo?.isBirthdayMonth && userEmailKey) {
        setBirthdayClaimedByEmail((prev) => ({ ...prev, [userEmailKey]: true }));
        setToastMessage(
          `${birthdayInfo.monthName} Birthday Privilege (${birthdayInfo.discountPercent}% off) activated.`
        );
      }
    }

    clearPendingAction();
  }, [
    isAuthenticated,
    pendingAction,
    birthdayInfo,
    userEmailKey,
    applyAddToCart,
    applyAddKitToCart,
    applyToggleWishlist,
    clearPendingAction,
  ]);

  const addToCart = useCallback(
    (product, options = {}) => {
      if (!product || product.stock <= 0) return;
      if (!isAuthenticated) {
        openSignInModal({
          type: 'ADD_TO_CART',
          payload: { product, options },
        });
        return;
      }
      applyAddToCart(product, options);
    },
    [isAuthenticated, openSignInModal, applyAddToCart]
  );

  const addKitToCart = useCallback(
    (kitTitle, items) => {
      if (!items?.length) return;
      if (!isAuthenticated) {
        openSignInModal({
          type: 'ADD_KIT_TO_CART',
          payload: { kitTitle, items },
        });
        return;
      }
      applyAddKitToCart(kitTitle, items);
    },
    [isAuthenticated, openSignInModal, applyAddKitToCart]
  );

  const toggleWishlist = useCallback(
    (product) => {
      if (!product) return;
      if (!isAuthenticated) {
        openSignInModal({
          type: 'TOGGLE_WISHLIST',
          payload: { product },
        });
        return;
      }
      applyToggleWishlist(product);
    },
    [isAuthenticated, openSignInModal, applyToggleWishlist]
  );

  const updateCartQuantity = useCallback((key, nextQuantity) => {
    setCart((prev) =>
      prev.map((entry) => {
        if (entry.key !== key) return entry;
        const product = getProductBySlugOrId(entry.productId);
        const maxStock = product ? product.stock : 99;
        const clamped = Math.max(1, Math.min(maxStock, Number(nextQuantity) || 1));
        return { ...entry, quantity: clamped };
      })
    );
  }, []);

  const removeFromCart = useCallback((key) => {
    setCart((prev) => prev.filter((entry) => entry.key !== key));
  }, []);

  const clearCart = useCallback(() => {
    setCart([]);
    setGiftWrap(false);
    setGiftNote('');
  }, []);

  const isInWishlist = useCallback(
    (productId) => wishlist.includes(productId),
    [wishlist]
  );

  const cartItems = useMemo(
    () =>
      cart
        .map((entry) => {
          const product = getProductBySlugOrId(entry.productId);
          if (!product) return null;
          return {
            ...entry,
            product,
            lineTotal: product.price * entry.quantity,
          };
        })
        .filter(Boolean),
    [cart]
  );

  const wishlistProducts = useMemo(
    () => wishlist.map((id) => getProductBySlugOrId(id)).filter(Boolean),
    [wishlist]
  );

  const cartCount = useMemo(
    () => cartItems.reduce((sum, item) => sum + item.quantity, 0),
    [cartItems]
  );

  const cartSubtotal = useMemo(
    () => cartItems.reduce((sum, item) => sum + item.lineTotal, 0),
    [cartItems]
  );

  const isBirthdayDiscountActive = Boolean(
    isAuthenticated &&
      userEmailKey &&
      birthdayClaimedByEmail[userEmailKey] &&
      birthdayInfo?.isBirthdayMonth
  );

  const birthdayDiscountRate = isBirthdayDiscountActive ? birthdayInfo.discountPercent : 0;
  const birthdayDiscountAmount = Math.round((cartSubtotal * birthdayDiscountRate) / 100);
  const hasComplimentaryBirthdayGift = Boolean(
    isAuthenticated &&
      birthdayInfo?.isActualBirthday &&
      cartItems.length > 0
  );

  const giftWrapCost = cartItems.length > 0 && giftWrap ? GIFT_WRAP_FEE : 0;
  const cartTotal = Math.max(0, cartSubtotal - birthdayDiscountAmount) + giftWrapCost;

  const value = useMemo(
    () => ({
      cartItems,
      wishlistProducts,
      cartCount,
      wishlistCount: wishlistProducts.length,
      cartSubtotal,
      giftWrap,
      setGiftWrap,
      giftWrapCost,
      giftNote,
      setGiftNote,
      isBirthdayDiscountActive,
      birthdayDiscountRate,
      birthdayDiscountAmount,
      hasComplimentaryBirthdayGift,
      cartTotal,
      addToCart,
      addKitToCart,
      activateBirthdayPrivilege,
      updateCartQuantity,
      removeFromCart,
      clearCart,
      toggleWishlist,
      isInWishlist,
    }),
    [
      cartItems,
      wishlistProducts,
      cartCount,
      cartSubtotal,
      giftWrap,
      giftWrapCost,
      giftNote,
      isBirthdayDiscountActive,
      birthdayDiscountRate,
      birthdayDiscountAmount,
      hasComplimentaryBirthdayGift,
      cartTotal,
      addToCart,
      addKitToCart,
      activateBirthdayPrivilege,
      updateCartQuantity,
      removeFromCart,
      clearCart,
      toggleWishlist,
      isInWishlist,
    ]
  );

  return (
    <ShopContext.Provider value={value}>
      {children}
      {toastMessage && (
        <div className="shop-toast" role="status" aria-live="polite">
          <span>{toastMessage}</span>
          <button
            type="button"
            className="shop-toast__close"
            aria-label="Dismiss notification"
            onClick={() => setToastMessage('')}
          >
            ×
          </button>
        </div>
      )}
    </ShopContext.Provider>
  );
}
