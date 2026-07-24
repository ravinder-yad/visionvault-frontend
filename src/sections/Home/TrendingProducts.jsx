import React, { useState } from 'react';
import useProducts from '../../hooks/useProducts';
import ProductCard from '../../components/cards/ProductCard';

const tabs = [
  { id: 'men', label: 'Men' },
  { id: 'women', label: 'Women' },
  { id: 'computer', label: 'Computer Glasses' },
  { id: 'sunglasses', label: 'Sunglasses' },
];

export default function TrendingProducts({ onQuickView }) {
  const [activeTab, setActiveTab] = useState('men');
  
  // Custom filter mapping
  const getFilter = () => {
    switch (activeTab) {
      case 'men':
        return { gender: 'men' };
      case 'women':
        return { gender: 'women' };
      case 'computer':
        return { category: 'computer-glasses' };
      case 'sunglasses':
        return { category: 'sunglasses' };
      default:
        return {};
    }
  };

  const { data: products, loading } = useProducts(getFilter());

  return (
    <section className="py-16 px-6 bg-white border-b border-border font-sans">
      <div className="max-w-7xl mx-auto">
        <div className="text-center max-w-lg mx-auto mb-10">
          <span className="text-[10px] text-accent uppercase font-bold tracking-widest block mb-2">
            Trending Collection
          </span>
          <h2 className="text-3xl font-serif font-bold text-primary">
            Curated Styles
          </h2>
          <div className="h-0.5 w-10 bg-accent mx-auto mt-3" />
        </div>

        {/* Dynamic Tab Switchers */}
        <div className="flex justify-center gap-2 sm:gap-4 mb-10 overflow-x-auto pb-2 scrollbar-none">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`px-4 sm:px-6 py-2.5 rounded-full text-xs font-semibold tracking-wide border cursor-pointer whitespace-nowrap transition-all duration-300 ${
                activeTab === tab.id
                  ? 'border-primary bg-primary text-white shadow-sm'
                  : 'border-border text-gray-500 hover:border-gray-400 bg-white'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Tab product grid */}
        {loading ? (
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {Array(4)
              .fill(0)
              .map((_, idx) => (
                <div key={idx} className="animate-pulse bg-light-gray aspect-[3/4] rounded-xl" />
              ))}
          </div>
        ) : products.length === 0 ? (
          <div className="text-center py-12 text-gray-400 text-xs font-semibold">
            No frames matching this category.
          </div>
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 animate-fade-in">
            {products.slice(0, 8).map((product) => (
              <ProductCard key={product.id} product={product} onQuickView={onQuickView} />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
