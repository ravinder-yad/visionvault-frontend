import React from 'react';
import useProducts from '../../hooks/useProducts';
import ProductCard from '../../components/cards/ProductCard';

export default function FeaturedProducts({ onQuickView }) {
  const { data: featured } = useProducts({ tag: 'new' });

  return (
    <section className="py-16 px-6 bg-white border-b border-border font-sans">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-12">
          <div>
            <span className="text-[10px] text-accent uppercase font-bold tracking-widest block mb-2">
              New Releases
            </span>
            <h2 className="text-3xl font-serif font-bold text-primary">
              Featured Collection
            </h2>
          </div>
          <div className="h-[1px] flex-grow bg-border mx-6 hidden sm:block" />
          <p className="text-xs text-gray-500 uppercase tracking-widest font-semibold mt-2 sm:mt-0">
            Hand-Crafted Italian Acetate
          </p>
        </div>

        {featured.length === 0 ? (
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {Array(4)
              .fill(0)
              .map((_, idx) => (
                <div key={idx} className="animate-pulse bg-light-gray aspect-[3/4] rounded-xl" />
              ))}
          </div>
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {featured.slice(0, 4).map((product) => (
              <ProductCard key={product.id} product={product} onQuickView={onQuickView} />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
