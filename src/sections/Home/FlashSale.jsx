import React, { useState, useEffect } from 'react';
import useProducts from '../../hooks/useProducts';
import ProductCard from '../../components/cards/ProductCard';

export default function FlashSale({ onQuickView }) {
  const { data: saleProducts } = useProducts({ isFlashSale: true });
  
  // Flash sale target: 24 hours from today
  const [timeLeft, setTimeLeft] = useState({
    hours: 23,
    minutes: 59,
    seconds: 59,
  });

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev.seconds > 0) {
          return { ...prev, seconds: prev.seconds - 1 };
        } else if (prev.minutes > 0) {
          return { ...prev, minutes: prev.minutes - 1, seconds: 59 };
        } else if (prev.hours > 0) {
          return { hours: prev.hours - 1, minutes: 59, seconds: 59 };
        } else {
          clearInterval(timer);
          return { hours: 0, minutes: 0, seconds: 0 };
        }
      });
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  if (saleProducts.length === 0) return null;

  return (
    <section className="py-16 px-6 bg-[#F8F8F8] border-b border-border font-sans">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-center justify-between mb-12 gap-6">
          <div>
            <span className="text-[10px] text-accent uppercase font-bold tracking-widest block mb-2">
              Limited Time Offer
            </span>
            <h2 className="text-3xl font-serif font-bold text-primary">
              Flash Sale
            </h2>
          </div>

          {/* Countdown Clock */}
          <div className="flex items-center gap-3">
            <span className="text-xs uppercase tracking-widest text-muted-text font-bold text-gray-500 mr-2">
              ENDS IN:
            </span>
            <div className="flex gap-2">
              <div className="bg-primary text-white font-bold w-12 h-12 rounded-lg flex flex-col items-center justify-center">
                <span className="text-lg leading-none">{String(timeLeft.hours).padStart(2, '0')}</span>
                <span className="text-[8px] uppercase tracking-wider">Hrs</span>
              </div>
              <span className="text-primary text-xl font-bold self-center">:</span>
              <div className="bg-primary text-white font-bold w-12 h-12 rounded-lg flex flex-col items-center justify-center">
                <span className="text-lg leading-none">{String(timeLeft.minutes).padStart(2, '0')}</span>
                <span className="text-[8px] uppercase tracking-wider">Min</span>
              </div>
              <span className="text-primary text-xl font-bold self-center">:</span>
              <div className="bg-primary text-white font-bold w-12 h-12 rounded-lg flex flex-col items-center justify-center">
                <span className="text-lg leading-none">{String(timeLeft.seconds).padStart(2, '0')}</span>
                <span className="text-[8px] uppercase tracking-wider">Sec</span>
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
          {saleProducts.slice(0, 4).map((product) => (
            <ProductCard key={product.id} product={product} onQuickView={onQuickView} />
          ))}
        </div>
      </div>
    </section>
  );
}
