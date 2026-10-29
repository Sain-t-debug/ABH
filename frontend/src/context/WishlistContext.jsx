import React, { createContext, useContext, useState, useEffect } from 'react';
import { useAuth } from './AuthContext';
import api from '../services/api';

const WishlistContext = createContext();

export const WishlistProvider = ({ children }) => {
  const { user, isAuthenticated } = useAuth();
  const [wishlist, setWishlist] = useState(() => {
    try {
      const saved = localStorage.getItem('abh_wishlist');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  // Sync with user's backend wishlist upon login
  useEffect(() => {
    if (isAuthenticated && user?.wishlist) {
      setWishlist(user.wishlist);
    }
  }, [isAuthenticated, user]);

  useEffect(() => {
    localStorage.setItem('abh_wishlist', JSON.stringify(wishlist));
  }, [wishlist]);

  const isInWishlist = (productId) => {
    return wishlist.some((item) => (item._id || item) === productId);
  };

  const toggleWishlist = async (product) => {
    const productId = product._id || product;
    const exists = isInWishlist(productId);

    // Optimistic UI update
    if (exists) {
      setWishlist((prev) => prev.filter((item) => (item._id || item) !== productId));
    } else {
      setWishlist((prev) => [...prev, product]);
    }

    // Backend sync if logged in
    if (isAuthenticated) {
      try {
        await api.toggleWishlist(productId);
      } catch (err) {
        console.warn('Could not sync wishlist with server:', err.message);
      }
    }
  };

  const removeFromWishlist = (productId) => {
    setWishlist((prev) => prev.filter((item) => (item._id || item) !== productId));
    if (isAuthenticated) {
      api.toggleWishlist(productId).catch(() => {});
    }
  };

  return (
    <WishlistContext.Provider
      value={{
        wishlist,
        isInWishlist,
        toggleWishlist,
        removeFromWishlist,
        wishlistCount: wishlist.length
      }}
    >
      {children}
    </WishlistContext.Provider>
  );
};

export const useWishlist = () => useContext(WishlistContext);

