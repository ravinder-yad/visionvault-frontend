import React from 'react';
import useProducts from '../../hooks/useProducts';
import ProductCard from '../../components/cards/ProductCard';
import { Link } from 'react-router-dom';
import { IoArrowForward } from 'react-icons/io5';

export default function LuxuryCollection({ onQuickView }) {
  const { data: luxuryProducts } = useProducts({ tag: 'luxury' });

  return (
    <section className="bg-primary text-white py-20 px-6 border-b border-[#222222] font-sans overflow-hidden">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-12 items-center">
        {/* Left Column: Branding / CTA */}
        <div className="lg:pr-8">
          <span className="text-[10px] text-accent uppercase font-bold tracking-widest block mb-3">
            Pure Titanium & 18K Accents
          </span>
          <h2 className="text-4xl font-serif font-bold text-white mb-6 leading-tight">
            The Luxury Collection
          </h2>
          <p className="text-sm text-gray-400 leading-relaxed mb-8">
            Experience the ultimate expression of modern eyewear design. Handcrafted with aerospace-grade beta-titanium and fitted with customized HD polarizing filters. Weightless. Timeless. Perfect.
          </p>
          <Link
            to="/shop?tag=luxury"
            className="inline-flex items-center gap-2 text-sm text-accent hover:text-accent/80 font-semibold border-b border-accent pb-1 transition-all hover:gap-3 cursor-pointer"
          >
            <span>Explore Collection</span>
            <IoArrowForward />
          </Link>
        </div>

        {/* Right Columns: Grid of 2 Products */}
        <div className="lg:col-span-2 grid grid-cols-1 sm:grid-cols-2 gap-6">
          {luxuryProducts.slice(0, 2).map((product) => (
            <div key={product.id} className="text-primary">
              <ProductCard product={product} onQuickView={onQuickView} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
