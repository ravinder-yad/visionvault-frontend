import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import useCart from '../../hooks/useCart';
import useWishlist from '../../hooks/useWishlist';
import formatCurrency from '../../utils/formatCurrency';
import { calculateDiscount } from '../../utils/helpers';
import { showToast } from '../../utils/toast';
import { IoHeartOutline, IoHeart, IoEyeOutline, IoCartOutline } from 'react-icons/io5';
import { Rating } from '@mui/material';

export default function ProductCard({ product, onQuickView }) {
  const { addToCart } = useCart();
  const { toggleWishlist, inWishlist } = useWishlist();
  const [hovered, setHovered] = useState(false);

  const isLiked = inWishlist(product.id);
  const discount = calculateDiscount(product.originalPrice, product.price);

  const handleAddToCart = (e) => {
    e.preventDefault();
    addToCart(product, 1);
    showToast.success(`${product.name} added to cart!`);
  };

  const handleWishlistToggle = (e) => {
    e.preventDefault();
    toggleWishlist(product);
    if (!isLiked) {
      showToast.success(`Added ${product.name} to wishlist!`);
    } else {
      showToast.info(`Removed ${product.name} from wishlist`);
    }
  };

  return (
    <div
      className="group relative bg-white border border-border rounded-xl overflow-hidden transition-all duration-300 hover:shadow-xl hover:border-gray-300 font-sans flex flex-col justify-between"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      {/* Product Image Section */}
      <div className="relative aspect-square overflow-hidden bg-light-gray">
        {/* Badges */}
        <div className="absolute top-3 left-3 z-10 flex flex-col gap-1.5">
          {discount > 0 && (
            <span className="bg-red-500 text-white text-[10px] font-bold px-2 py-1 rounded tracking-wide uppercase">
              {discount}% OFF
            </span>
          )}
          {product.tag === 'new' && (
            <span className="bg-accent text-primary text-[10px] font-bold px-2 py-1 rounded tracking-wide uppercase">
              New
            </span>
          )}
          {product.tag === 'best-seller' && (
            <span className="bg-primary text-secondary text-[10px] font-bold px-2 py-1 rounded tracking-wide uppercase">
              Best Seller
            </span>
          )}
        </div>

        {/* Favorite Icon */}
        <button
          onClick={handleWishlistToggle}
          className="absolute top-3 right-3 z-10 w-9 h-9 bg-white hover:bg-light-gray rounded-full flex items-center justify-center shadow-md text-primary hover:text-accent transition-colors duration-300 cursor-pointer"
          aria-label="Add to wishlist"
        >
          {isLiked ? <IoHeart className="text-red-500" size={18} /> : <IoHeartOutline size={18} />}
        </button>

        {/* Quick View Icon */}
        <button
          onClick={() => onQuickView && onQuickView(product)}
          className="absolute bottom-3 right-3 z-10 w-9 h-9 bg-white hover:bg-light-gray rounded-full flex items-center justify-center shadow-md text-primary hover:text-accent opacity-0 group-hover:opacity-100 transition-opacity duration-300 cursor-pointer"
          aria-label="Quick View"
        >
          <IoEyeOutline size={18} />
        </button>

        {/* Image link */}
        <Link to={`/shop/${product.id}`} className="block w-full h-full">
          <img
            src={product.image}
            alt={product.name}
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
          />
        </Link>

        {/* Add to Cart Slider (Desktop Only) */}
        <div className="absolute inset-x-0 bottom-0 p-3 hidden md:block translate-y-full group-hover:translate-y-0 transition-transform duration-300 z-10">
          <button
            onClick={handleAddToCart}
            className="w-full bg-primary hover:bg-[#222222] text-white py-2.5 rounded-lg text-xs font-semibold flex items-center justify-center gap-1.5 shadow-md cursor-pointer transition-colors"
          >
            <IoCartOutline size={16} />
            <span>Add to Cart</span>
          </button>
        </div>
      </div>

      {/* Info Section */}
      <div className="p-4 flex-grow flex flex-col justify-between">
        <div>
          <span className="text-[10px] text-accent uppercase font-bold tracking-widest block mb-1">
            {product.brand}
          </span>
          <Link
            to={`/shop/${product.id}`}
            className="font-serif font-bold text-sm text-primary hover:text-accent transition-colors line-clamp-1 block mb-1"
          >
            {product.name}
          </Link>
          <div className="flex items-center gap-1 mb-2">
            <Rating name="read-only" value={product.rating} precision={0.1} readOnly size="small" />
            <span className="text-[10px] text-gray-400">({product.reviewsCount})</span>
          </div>
        </div>

        <div>
          <div className="flex items-center gap-2 mb-3">
            <span className="font-sans font-bold text-sm text-primary">
              {formatCurrency(product.price)}
            </span>
            {product.originalPrice > product.price && (
              <span className="font-sans text-xs text-gray-400 line-through">
                {formatCurrency(product.originalPrice)}
              </span>
            )}
          </div>

          {/* Add to Cart for Mobile */}
          <button
            onClick={handleAddToCart}
            className="md:hidden w-full bg-primary hover:bg-[#222222] text-white py-2 rounded-lg text-xs font-semibold flex items-center justify-center gap-1.5 cursor-pointer transition-colors"
          >
            <IoCartOutline size={14} />
            <span>Add to Cart</span>
          </button>
        </div>
      </div>
    </div>
  );
}
