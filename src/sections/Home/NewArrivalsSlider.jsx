import React, { useRef } from 'react';
import useProducts from '../../hooks/useProducts';
import ProductCard from '../../components/cards/ProductCard';
import { IoChevronBackOutline, IoChevronForwardOutline } from 'react-icons/io5';

export default function NewArrivalsSlider({ onQuickView }) {
  const { data: newProducts } = useProducts({ tag: 'new' });
  const scrollRef = useRef(null);

  const handleScroll = (direction) => {
    if (scrollRef.current) {
      const { scrollLeft, clientWidth } = scrollRef.current;
      const scrollAmount = clientWidth * 0.75;
      scrollRef.current.scrollTo({
        left: direction === 'left' ? scrollLeft - scrollAmount : scrollLeft + scrollAmount,
        behavior: 'smooth',
      });
    }
  };

  if (newProducts.length === 0) return null;

  return (
    <section className="py-16 px-6 bg-white border-b border-border font-sans">
      <div className="max-w-7xl mx-auto relative">
        {/* Header with Navigation arrows */}
        <div className="flex justify-between items-end mb-12">
          <div>
            <span className="text-[10px] text-accent uppercase font-bold tracking-widest block mb-2">
              Fresh Drops
            </span>
            <h2 className="text-3xl font-serif font-bold text-primary">
              New Arrivals
            </h2>
          </div>

          <div className="flex gap-2">
            <button
              onClick={() => handleScroll('left')}
              className="w-10 h-10 border border-border hover:border-primary rounded-xl flex items-center justify-center text-primary transition-colors cursor-pointer"
              aria-label="Scroll left"
            >
              <IoChevronBackOutline size={20} />
            </button>
            <button
              onClick={() => handleScroll('right')}
              className="w-10 h-10 border border-border hover:border-primary rounded-xl flex items-center justify-center text-primary transition-colors cursor-pointer"
              aria-label="Scroll right"
            >
              <IoChevronForwardOutline size={20} />
            </button>
          </div>
        </div>

        {/* Horizontal Scroll wrapper */}
        <div
          ref={scrollRef}
          className="flex gap-6 overflow-x-auto scrollbar-none pb-4 snap-x snap-mandatory"
          style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
        >
          {newProducts.map((product) => (
            <div
              key={product.id}
              className="w-[260px] md:w-[290px] flex-shrink-0 snap-start"
            >
              <ProductCard product={product} onQuickView={onQuickView} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
