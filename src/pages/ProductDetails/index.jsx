import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { products } from '../../data/products';
import useCart from '../../hooks/useCart';
import useWishlist from '../../hooks/useWishlist';
import formatCurrency from '../../utils/formatCurrency';
import { showToast } from '../../utils/toast';
import { Rating } from '@mui/material';
import { IoHeartOutline, IoHeart, IoCartOutline, IoShieldCheckmarkOutline, IoArrowUndoOutline } from 'react-icons/io5';
import ProductCard from '../../components/cards/ProductCard';

export default function ProductDetails() {
  const { id } = useParams();
  const { addToCart } = useCart();
  const { toggleWishlist, inWishlist } = useWishlist();

  const product = products.find((p) => p.id === id);
  const [quantity, setQuantity] = useState(1);
  const [activeImage, setActiveImage] = useState(product ? product.image : '');

  const isLiked = product ? inWishlist(product.id) : false;

  useEffect(() => {
    if (product) {
      setActiveImage(product.image);
      setQuantity(1);
    }
  }, [id, product]);

  if (!product) {
    return (
      <div className="max-w-7xl mx-auto px-6 py-20 text-center font-sans">
        <h2 className="text-2xl font-serif font-bold text-primary mb-4">Product Not Found</h2>
        <Link to="/shop" className="btn-primary py-2 px-6">
          Back to Shop
        </Link>
      </div>
    );
  }



  const handleAddToCart = () => {
    addToCart(product, quantity);
    showToast.success(`${quantity}x ${product.name} added to cart!`);
  };

  const handleWishlistToggle = () => {
    toggleWishlist(product);
    if (!isLiked) {
      showToast.success(`Added to wishlist!`);
    } else {
      showToast.info(`Removed from wishlist`);
    }
  };

  // Filter 4 related products in the same category
  const relatedProducts = products.filter((p) => p.category === product.category && p.id !== product.id).slice(0, 4);

  return (
    <>
      <Helmet>
        <title>{product.name} | Premium Eyewear | VisionVault</title>
        <meta name="description" content={product.description} />
      </Helmet>

      <div className="max-w-7xl mx-auto px-6 py-12 font-sans">
        {/* Back Link */}
        <Link
          to="/shop"
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-accent mb-8 hover:underline"
        >
          <IoArrowUndoOutline />
          <span>Back to Shop</span>
        </Link>

        {/* Main Split Layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-16 items-start">
          
          {/* Left Column: Image Gallery */}
          <div className="space-y-4">
            <div className="bg-light-gray rounded-xl overflow-hidden aspect-square border border-border flex items-center justify-center p-6 md:p-12">
              <img
                src={activeImage}
                alt={product.name}
                className="max-h-[350px] md:max-h-[450px] w-full object-contain mix-blend-multiply transition-transform duration-500 hover:scale-105"
              />
            </div>

            {/* Thumbnail Selectors */}
            {product.hoverImage && (
              <div className="flex gap-4">
                <button
                  onClick={() => setActiveImage(product.image)}
                  className={`w-20 h-20 bg-light-gray border rounded-lg p-2 flex items-center justify-center ${
                    activeImage === product.image ? 'border-accent' : 'border-border'
                  }`}
                >
                  <img src={product.image} alt={product.name} className="max-h-full object-contain mix-blend-multiply" />
                </button>
                <button
                  onClick={() => setActiveImage(product.hoverImage)}
                  className={`w-20 h-20 bg-light-gray border rounded-lg p-2 flex items-center justify-center ${
                    activeImage === product.hoverImage ? 'border-accent' : 'border-border'
                  }`}
                >
                  <img src={product.hoverImage} alt={`${product.name} alternate view`} className="max-h-full object-contain mix-blend-multiply" />
                </button>
              </div>
            )}
          </div>

          {/* Right Column: Spec sheet & purchasing controls */}
          <div className="flex flex-col justify-between h-full">
            <div>
              <span className="text-xs text-accent uppercase font-bold tracking-widest block mb-2">
                {product.brand}
              </span>
              <h1 className="text-3xl md:text-4xl font-serif font-black text-primary mb-4 leading-tight">
                {product.name}
              </h1>

              {/* Rating */}
              <div className="flex items-center gap-2 mb-6">
                <Rating name="read-only" value={product.rating} precision={0.1} readOnly size="small" />
                <span className="text-xs text-gray-400 font-semibold">({product.reviewsCount} Customer Reviews)</span>
              </div>

              {/* Price */}
              <div className="flex items-center gap-3 mb-6">
                <span className="text-3xl font-bold text-primary">
                  {formatCurrency(product.price)}
                </span>
                {product.originalPrice > product.price && (
                  <span className="text-lg text-gray-400 line-through">
                    {formatCurrency(product.originalPrice)}
                  </span>
                )}
              </div>

              {/* Description */}
              <p className="text-sm text-gray-600 leading-relaxed mb-8">
                {product.description}
              </p>

              {/* Specifications Box */}
              {product.specs && (
                <div className="bg-light-gray p-5 rounded-xl border border-border mb-8">
                  <h3 className="text-xs uppercase font-bold tracking-wider text-primary mb-3">
                    Specifications
                  </h3>
                  <ul className="text-xs text-gray-500 space-y-2">
                    {product.specs.map((spec) => (
                      <li key={spec} className="flex items-center gap-2">
                        <span className="text-accent">•</span>
                        <span>{spec}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>

            {/* CTA controls */}
            <div className="space-y-4">
              <div className="flex items-center gap-4">
                {/* Quantity */}
                <div className="flex items-center border border-border rounded-lg overflow-hidden bg-white">
                  <button
                    onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                    className="px-3.5 py-2.5 text-primary hover:bg-light-gray font-bold cursor-pointer"
                  >
                    -
                  </button>
                  <span className="px-5 text-sm font-semibold">{quantity}</span>
                  <button
                    onClick={() => setQuantity((q) => q + 1)}
                    className="px-3.5 py-2.5 text-primary hover:bg-light-gray font-bold cursor-pointer"
                  >
                    +
                  </button>
                </div>

                {/* Add to Cart */}
                <button
                  onClick={handleAddToCart}
                  className="flex-grow btn-primary flex items-center justify-center gap-2 cursor-pointer"
                >
                  <IoCartOutline size={20} />
                  <span>Add to Cart</span>
                </button>

                {/* Wishlist */}
                <button
                  onClick={handleWishlistToggle}
                  className="w-12 h-12 border border-border hover:border-accent hover:bg-light-gray rounded-xl flex items-center justify-center text-primary hover:text-accent transition-all cursor-pointer"
                  aria-label="Wishlist"
                >
                  {isLiked ? <IoHeart className="text-red-500" size={20} /> : <IoHeartOutline size={20} />}
                </button>
              </div>

              {/* Safety banner */}
              <div className="flex items-center gap-2 text-xs text-gray-400 pt-2 border-t border-border">
                <IoShieldCheckmarkOutline className="text-green-600" size={16} />
                <span>100% Authentic Products. 30 Days Return Coverage. Free Delivery.</span>
              </div>
            </div>
          </div>
        </div>

        {/* Related Products Grid */}
        {relatedProducts.length > 0 && (
          <div className="border-t border-border pt-16">
            <h2 className="text-2xl font-serif font-bold text-primary mb-8 text-center sm:text-left">
              You May Also Like
            </h2>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
              {relatedProducts.map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          </div>
        )}
      </div>
    </>
  );
}
