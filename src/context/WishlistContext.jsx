import React, { createContext, useContext, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import {
  toggleWishlist,
  removeFromWishlist,
  clearWishlist,
  selectWishlistItems,
} from '../redux/slices/wishlistSlice';

const WishlistContext = createContext();

export const WishlistProvider = ({ children }) => {
  const dispatch = useDispatch();
  const items = useSelector(selectWishlistItems);

  // Drawer UI state
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);

  const toggle = (product) => dispatch(toggleWishlist(product));
  const remove = (productId) => dispatch(removeFromWishlist(productId));
  const clear = () => dispatch(clearWishlist());
  const inWishlist = (productId) => items.some((item) => item.id === productId);

  const openDrawer = () => setIsDrawerOpen(true);
  const closeDrawer = () => setIsDrawerOpen(false);

  return (
    <WishlistContext.Provider
      value={{
        items,
        isDrawerOpen,
        openWishlistDrawer: openDrawer,
        closeWishlistDrawer: closeDrawer,
        toggleWishlist: toggle,
        removeFromWishlist: remove,
        clearWishlist: clear,
        inWishlist,
      }}
    >
      {children}
    </WishlistContext.Provider>
  );
};

export const useWishlist = () => {
  const context = useContext(WishlistContext);
  if (!context) {
    throw new Error('useWishlist must be used within a WishlistProvider');
  }
  return context;
};
