import React, { createContext, useContext, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import {
  addToCart,
  removeFromCart,
  updateQuantity,
  clearCart,
  selectCartItems,
  selectCartTotalCount,
  selectCartSubtotal,
} from '../redux/slices/cartSlice';

const CartContext = createContext();

export const CartProvider = ({ children }) => {
  const dispatch = useDispatch();
  const items = useSelector(selectCartItems);
  const totalItems = useSelector(selectCartTotalCount);
  const subtotal = useSelector(selectCartSubtotal);
  
  // Drawer UI state
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);

  const add = (product, quantity) => {
    dispatch(addToCart({ product, quantity }));
    setIsDrawerOpen(true); // Auto expand drawer on item addition (Premium UX!)
  };

  const remove = (productId) => dispatch(removeFromCart(productId));
  const updateQty = (productId, quantity) => dispatch(updateQuantity({ productId, quantity }));
  const clear = () => dispatch(clearCart());

  const openDrawer = () => setIsDrawerOpen(true);
  const closeDrawer = () => setIsDrawerOpen(false);

  return (
    <CartContext.Provider
      value={{
        items,
        totalItems,
        subtotal,
        isDrawerOpen,
        openCartDrawer: openDrawer,
        closeCartDrawer: closeDrawer,
        addToCart: add,
        removeFromCart: remove,
        updateQuantity: updateQty,
        clearCart: clear,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
};
