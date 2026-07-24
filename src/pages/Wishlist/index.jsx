import React from 'react';
import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import useWishlist from '../../hooks/useWishlist';
import ProductCard from '../../components/cards/ProductCard';

export default function Wishlist() {
  const { items } = useWishlist();

  return (
    <>
      <Helmet>
        <title>My Wishlist | VisionVault</title>
        <meta name="description" content="View your bookmarked premium frames and add them to your cart." />
      </Helmet>

      <div className="max-w-7xl mx-auto px-6 py-12 font-sans">
        <h1 className="text-3xl font-serif font-black text-primary mb-8 border-b border-border pb-4">
          My Wishlist
        </h1>

        {items.length === 0 ? (
          <div className="text-center py-20 bg-light-gray rounded-xl border border-border px-6">
            <span className="text-4xl mb-4 block">🖤</span>
            <h2 className="text-lg font-serif font-bold text-primary mb-2">Wishlist is Empty</h2>
            <p className="text-xs text-gray-400 max-w-sm mx-auto mb-6">
              You haven't bookmarked any premium frames yet. Fill it with luxury style accents.
            </p>
            <Link to="/shop" className="btn-primary inline-block text-xs font-semibold py-2.5 px-6">
              Discover Products
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {items.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}
      </div>
    </>
  );
}
