import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import useCart from '../../hooks/useCart';
import formatCurrency from '../../utils/formatCurrency';
import { SHIPPING_THRESHOLD, SHIPPING_FEE, TAX_RATE } from '../../utils/constants';
import { IoTrashOutline, IoCartOutline, IoArrowForwardOutline } from 'react-icons/io5';

export default function Cart() {
  const navigate = useNavigate();
  const { items, subtotal, updateQuantity, removeFromCart } = useCart();

  const isFreeShipping = subtotal >= SHIPPING_THRESHOLD;
  const shipping = subtotal === 0 ? 0 : isFreeShipping ? 0 : SHIPPING_FEE;
  const gstTax = subtotal * TAX_RATE;
  const total = subtotal + shipping + gstTax;

  const handleCheckout = () => {
    navigate('/checkout');
  };

  return (
    <>
      <Helmet>
        <title>Shopping Cart | VisionVault</title>
        <meta name="description" content="View your selected frames in the cart and proceed to checkout." />
      </Helmet>

      <div className="max-w-7xl mx-auto px-6 py-12 font-sans">
        <h1 className="text-3xl font-serif font-black text-primary mb-8 border-b border-border pb-4">
          Shopping Cart
        </h1>

        {items.length === 0 ? (
          <div className="text-center py-20 bg-light-gray rounded-xl border border-border px-6">
            <span className="text-4xl mb-4 block">🛒</span>
            <h2 className="text-lg font-serif font-bold text-primary mb-2">Your Cart is Empty</h2>
            <p className="text-xs text-gray-400 max-w-sm mx-auto mb-6">
              You haven't added any luxury frames to your cart yet. Explore our latest drops.
            </p>
            <Link to="/shop" className="btn-primary inline-block text-xs font-semibold py-2.5 px-6">
              Continue Shopping
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
            {/* Cart Items List */}
            <div className="lg:col-span-2 space-y-4">
              {items.map((item) => (
                <div
                  key={item.product.id}
                  className="flex flex-col sm:flex-row items-center gap-4 bg-white border border-border p-4 rounded-xl shadow-sm hover:shadow-md transition-all justify-between"
                >
                  {/* Product Visual */}
                  <div className="flex items-center gap-4 w-full sm:w-auto">
                    <div className="w-20 h-20 bg-light-gray border border-border p-2 rounded-lg flex items-center justify-center flex-shrink-0">
                      <img
                        src={item.product.image}
                        alt={item.product.name}
                        className="max-h-full object-contain mix-blend-multiply"
                      />
                    </div>
                    <div>
                      <span className="text-[10px] text-accent uppercase font-bold tracking-widest block">
                        {item.product.brand}
                      </span>
                      <Link
                        to={`/shop/${item.product.id}`}
                        className="font-serif font-bold text-sm text-primary hover:text-accent transition-colors line-clamp-1"
                      >
                        {item.product.name}
                      </Link>
                      <span className="text-xs text-gray-400 block mt-0.5">
                        Unit Price: {formatCurrency(item.product.price)}
                      </span>
                    </div>
                  </div>

                  {/* Quantity and Actions */}
                  <div className="flex items-center justify-between w-full sm:w-auto gap-6 border-t sm:border-t-0 pt-3 sm:pt-0">
                    {/* Quantity Selector */}
                    <div className="flex items-center border border-border rounded-lg overflow-hidden bg-white">
                      <button
                        onClick={() => updateQuantity(item.product.id, item.quantity - 1)}
                        className="px-2.5 py-1 text-primary hover:bg-light-gray font-bold cursor-pointer"
                      >
                        -
                      </button>
                      <span className="px-3 text-xs font-semibold">{item.quantity}</span>
                      <button
                        onClick={() => updateQuantity(item.product.id, item.quantity + 1)}
                        className="px-2.5 py-1 text-primary hover:bg-light-gray font-bold cursor-pointer"
                      >
                        +
                      </button>
                    </div>

                    {/* Total Price */}
                    <span className="font-semibold text-sm text-primary font-sans w-20 text-right">
                      {formatCurrency(item.product.price * item.quantity)}
                    </span>

                    {/* Delete Icon */}
                    <button
                      onClick={() => removeFromCart(item.product.id)}
                      className="text-gray-400 hover:text-red-600 transition-colors p-2 cursor-pointer"
                      aria-label="Remove item"
                    >
                      <IoTrashOutline size={18} />
                    </button>
                  </div>
                </div>
              ))}
            </div>

            {/* Order Summary Billing Block */}
            <div className="bg-white border border-border rounded-xl p-6 shadow-sm">
              <h3 className="font-serif font-bold text-lg text-primary pb-3 border-b border-border mb-4">
                Summary
              </h3>
              
              <div className="space-y-3 text-xs text-gray-500 font-sans pb-4 border-b border-border">
                <div className="flex justify-between">
                  <span>Subtotal</span>
                  <span className="text-primary font-semibold">{formatCurrency(subtotal)}</span>
                </div>
                <div className="flex justify-between">
                  <span>Estimated Tax (18% GST)</span>
                  <span className="text-primary font-semibold">{formatCurrency(gstTax)}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span>Shipping Fee</span>
                  {shipping === 0 ? (
                    <span className="text-green-600 font-bold uppercase tracking-wider text-[10px]">
                      FREE
                    </span>
                  ) : (
                    <span className="text-primary font-semibold">{formatCurrency(shipping)}</span>
                  )}
                </div>
                {!isFreeShipping && (
                  <p className="text-[10px] text-accent font-semibold leading-relaxed mt-1">
                    * Add {formatCurrency(SHIPPING_THRESHOLD - subtotal)} more for free delivery!
                  </p>
                )}
              </div>

              <div className="flex justify-between items-center py-4 text-sm font-bold text-primary font-sans mb-6">
                <span>Total Amount</span>
                <span>{formatCurrency(total)}</span>
              </div>

              <button
                onClick={handleCheckout}
                className="w-full btn-primary py-3 text-sm font-semibold flex items-center justify-center gap-1.5 cursor-pointer"
              >
                <span>Proceed to Checkout</span>
                <IoArrowForwardOutline size={16} />
              </button>

              <Link
                to="/shop"
                className="block text-center text-xs text-gray-400 hover:text-accent font-medium mt-4 hover:underline"
              >
                Continue Shopping
              </Link>
            </div>
          </div>
        )}
      </div>
    </>
  );
}
