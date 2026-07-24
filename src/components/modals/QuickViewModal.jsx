import React, { useState } from 'react';
import { Dialog, IconButton } from '@mui/material';
import { IoCloseOutline, IoCartOutline } from 'react-icons/io5';
import formatCurrency from '../../utils/formatCurrency';
import useCart from '../../hooks/useCart';
import { showToast } from '../../utils/toast';

export default function QuickViewModal({ product, isOpen, onClose }) {
  const { addToCart } = useCart();
  const [quantity, setQuantity] = useState(1);

  if (!product) return null;

  const handleAddToCart = () => {
    addToCart(product, quantity);
    showToast.success(`${quantity}x ${product.name} added to cart!`);
    onClose();
  };

  return (
    <Dialog
      open={isOpen}
      onClose={onClose}
      maxWidth="md"
      fullWidth
      PaperProps={{
        style: {
          borderRadius: '16px',
          padding: '0',
          overflow: 'hidden',
          backgroundColor: '#FFFFFF',
        },
      }}
    >
      <div className="relative grid grid-cols-1 md:grid-cols-2 max-h-[90vh] md:max-h-none overflow-y-auto">
        {/* Close Button */}
        <div className="absolute top-4 right-4 z-10">
          <IconButton onClick={onClose} className="bg-white/80 hover:bg-white text-primary shadow-sm">
            <IoCloseOutline size={24} />
          </IconButton>
        </div>

        {/* Left Side: Product Image */}
        <div className="bg-light-gray flex items-center justify-center p-6 md:p-12 aspect-square">
          <img
            src={product.image}
            alt={product.name}
            className="max-h-[300px] md:max-h-[400px] w-full object-contain mix-blend-multiply"
          />
        </div>

        {/* Right Side: Product Details */}
        <div className="p-8 flex flex-col justify-between font-sans">
          <div>
            <span className="text-xs text-accent uppercase font-bold tracking-widest block mb-2">
              {product.brand}
            </span>
            <h2 className="text-2xl font-serif font-black text-primary mb-3">
              {product.name}
            </h2>

            {/* Price */}
            <div className="flex items-center gap-3 mb-6">
              <span className="text-2xl font-bold text-primary font-sans">
                {formatCurrency(product.price)}
              </span>
              {product.originalPrice > product.price && (
                <span className="text-md text-gray-400 line-through font-sans">
                  {formatCurrency(product.originalPrice)}
                </span>
              )}
            </div>

            {/* Description */}
            <p className="text-sm text-gray-600 leading-relaxed mb-6">
              {product.description}
            </p>

            {/* Specs */}
            {product.specs && (
              <div className="mb-6 bg-light-gray p-4 rounded-xl">
                <h4 className="text-xs uppercase font-bold text-primary tracking-wider mb-2">
                  Specifications
                </h4>
                <ul className="text-xs text-gray-500 space-y-1">
                  {product.specs.map((spec) => (
                    <li key={spec}>• {spec}</li>
                  ))}
                </ul>
              </div>
            )}
          </div>

          {/* Checkout Controls */}
          <div>
            <div className="flex items-center gap-4 mb-4">
              <div className="flex items-center border border-border rounded-lg overflow-hidden bg-white">
                <button
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  className="px-3 py-2 text-primary hover:bg-light-gray font-bold cursor-pointer"
                >
                  -
                </button>
                <span className="px-4 text-sm font-semibold">{quantity}</span>
                <button
                  onClick={() => setQuantity((q) => q + 1)}
                  className="px-3 py-2 text-primary hover:bg-light-gray font-bold cursor-pointer"
                >
                  +
                </button>
              </div>

              <button
                onClick={handleAddToCart}
                className="flex-1 bg-primary hover:bg-[#222222] text-white py-3 rounded-lg text-sm font-semibold flex items-center justify-center gap-2 transition-colors cursor-pointer"
              >
                <IoCartOutline size={18} />
                <span>Add to Cart</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </Dialog>
  );
}
