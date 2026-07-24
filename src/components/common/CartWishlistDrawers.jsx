import React from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { IoCloseOutline, IoTrashOutline, IoCartOutline, IoBagCheckOutline, IoHeartOutline } from 'react-icons/io5';
import { useCart } from '../../context/CartContext';
import { useWishlist } from '../../context/WishlistContext';
import formatCurrency from '../../utils/formatCurrency';

export default function CartWishlistDrawers() {
  const navigate = useNavigate();
  const {
    items: cartItems,
    isDrawerOpen: isCartOpen,
    closeCartDrawer,
    updateQuantity,
    removeFromCart,
    subtotal,
  } = useCart();

  const {
    items: wishlistItems,
    isDrawerOpen: isWishlistOpen,
    closeWishlistDrawer,
    removeFromWishlist,
    toggleWishlist,
  } = useWishlist();

  const handleCheckout = () => {
    closeCartDrawer();
    navigate('/checkout');
  };

  const handleAddToCartFromWishlist = (product) => {
    // Add to cart logic is handled inside context
    // It will automatically trigger cart drawer opening
    closeWishlistDrawer();
    // Simulate slight delay to make transition feel native
    setTimeout(() => {
      // Toggle it from wishlist if desired, or keep it. Let's just add to cart.
      const addEvent = new CustomEvent('add-to-cart', { detail: product });
      window.dispatchEvent(addEvent);
    }, 200);
  };

  return (
    <>
      {/* 1. SHOPPING CART DRAWER */}
      <AnimatePresence>
        {isCartOpen && (
          <div className="fixed inset-0 z-50 flex justify-end font-sans">
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={closeCartDrawer}
              className="absolute inset-0 bg-black/40 backdrop-blur-xs"
            />

            {/* Panel */}
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ duration: 0.35, ease: 'easeOut' }}
              className="relative w-full max-w-md h-full bg-white shadow-2xl z-10 flex flex-col justify-between"
            >
              {/* Header */}
              <div className="flex items-center justify-between p-6 border-b border-border">
                <h3 className="font-serif font-black text-lg text-primary flex items-center gap-2">
                  <IoCartOutline size={20} className="text-accent" />
                  <span>Shopping Cart</span>
                </h3>
                <button
                  onClick={closeCartDrawer}
                  className="text-primary hover:text-accent cursor-pointer p-1"
                >
                  <IoCloseOutline size={24} />
                </button>
              </div>

              {/* Items List */}
              <div className="flex-1 overflow-y-auto p-6 space-y-4">
                {cartItems.length === 0 ? (
                  <div className="text-center py-20 text-gray-400">
                    <span className="text-3xl mb-2 block">🛒</span>
                    <p className="text-xs font-semibold">Your cart is empty.</p>
                  </div>
                ) : (
                  cartItems.map((item) => (
                    <div
                      key={item.product.id}
                      className="flex gap-4 p-3 border border-border rounded-xl bg-light-gray items-center justify-between"
                    >
                      <div className="flex items-center gap-3">
                        <img
                          src={item.product.image}
                          alt={item.product.name}
                          className="w-12 h-12 object-contain bg-white rounded border p-0.5 mix-blend-multiply flex-shrink-0"
                        />
                        <div>
                          <h4 className="font-bold text-xs text-primary truncate max-w-[150px]">
                            {item.product.name}
                          </h4>
                          <span className="text-[10px] text-gray-400 block mt-0.5">
                            {formatCurrency(item.product.price)}
                          </span>
                        </div>
                      </div>

                      <div className="flex items-center gap-3">
                        {/* Qty edit */}
                        <div className="flex items-center border border-border rounded bg-white overflow-hidden">
                          <button
                            onClick={() => updateQuantity(item.product.id, item.quantity - 1)}
                            className="px-1.5 py-0.5 text-xs text-primary font-bold hover:bg-light-gray"
                          >
                            -
                          </button>
                          <span className="px-2 text-xs font-semibold">{item.quantity}</span>
                          <button
                            onClick={() => updateQuantity(item.product.id, item.quantity + 1)}
                            className="px-1.5 py-0.5 text-xs text-primary font-bold hover:bg-light-gray"
                          >
                            +
                          </button>
                        </div>

                        {/* Trash */}
                        <button
                          onClick={() => removeFromCart(item.product.id)}
                          className="text-gray-400 hover:text-red-600 transition-colors p-1"
                        >
                          <IoTrashOutline size={16} />
                        </button>
                      </div>
                    </div>
                  ))
                )}
              </div>

              {/* Checkout / Footer summary */}
              {cartItems.length > 0 && (
                <div className="p-6 border-t border-border bg-light-gray/50 space-y-4">
                  <div className="flex justify-between items-center text-sm font-bold text-primary">
                    <span>Subtotal</span>
                    <span>{formatCurrency(subtotal)}</span>
                  </div>
                  <p className="text-[10px] text-gray-400 leading-relaxed">
                    * Taxes and shipping rates calculated during secure checkout process.
                  </p>
                  <div className="grid grid-cols-2 gap-3">
                    <button
                      onClick={closeCartDrawer}
                      className="btn-secondary py-3 text-xs font-semibold text-center cursor-pointer"
                    >
                      View Cart
                    </button>
                    <button
                      onClick={handleCheckout}
                      className="btn-primary py-3 text-xs font-semibold text-center flex items-center justify-center gap-1.5 cursor-pointer"
                    >
                      <IoBagHandleOutline size={14} />
                      <span>Checkout</span>
                    </button>
                  </div>
                </div>
              )}
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* 2. FAVORITES WISHLIST DRAWER */}
      <AnimatePresence>
        {isWishlistOpen && (
          <div className="fixed inset-0 z-50 flex justify-end font-sans">
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={closeWishlistDrawer}
              className="absolute inset-0 bg-black/40 backdrop-blur-xs"
            />

            {/* Panel */}
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ duration: 0.35, ease: 'easeOut' }}
              className="relative w-full max-w-md h-full bg-white shadow-2xl z-10 flex flex-col justify-between"
            >
              {/* Header */}
              <div className="flex items-center justify-between p-6 border-b border-border">
                <h3 className="font-serif font-black text-lg text-primary flex items-center gap-2">
                  <IoHeartOutline size={20} className="text-red-500" />
                  <span>My Wishlist</span>
                </h3>
                <button
                  onClick={closeWishlistDrawer}
                  className="text-primary hover:text-accent cursor-pointer p-1"
                >
                  <IoCloseOutline size={24} />
                </button>
              </div>

              {/* Items list */}
              <div className="flex-grow overflow-y-auto p-6 space-y-4">
                {wishlistItems.length === 0 ? (
                  <div className="text-center py-20 text-gray-400">
                    <span className="text-3xl mb-2 block">🖤</span>
                    <p className="text-xs font-semibold">Wishlist is empty.</p>
                  </div>
                ) : (
                  wishlistItems.map((item) => (
                    <div
                      key={item.id}
                      className="flex gap-4 p-3 border border-border rounded-xl bg-light-gray items-center justify-between"
                    >
                      <div className="flex items-center gap-3">
                        <img
                          src={item.image}
                          alt={item.name}
                          className="w-12 h-12 object-contain bg-white rounded border p-0.5 mix-blend-multiply flex-shrink-0"
                        />
                        <div>
                          <h4 className="font-bold text-xs text-primary truncate max-w-[130px]">
                            {item.name}
                          </h4>
                          <span className="text-[10px] text-gray-400 block mt-0.5 font-sans">
                            {formatCurrency(item.price)}
                          </span>
                        </div>
                      </div>

                      <div className="flex items-center gap-2">
                        {/* Remove item */}
                        <button
                          onClick={() => toggleWishlist(item)}
                          className="text-gray-400 hover:text-red-500 transition-colors p-1.5"
                          aria-label="Remove wishlist"
                        >
                          <IoTrashOutline size={16} />
                        </button>
                      </div>
                    </div>
                  ))
                )}
              </div>

              {/* Footer navigation */}
              <div className="p-6 border-t border-border bg-light-gray/50 text-center">
                <Link
                  to="/wishlist"
                  onClick={closeWishlistDrawer}
                  className="text-xs font-bold text-accent hover:underline"
                >
                  Go to Wishlist Page
                </Link>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}

// Simple layout alias helper
const IoBagHandleOutline = IoBagCheckOutline;
