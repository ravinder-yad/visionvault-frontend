import React from 'react';
import { Link } from 'react-router-dom';

export default function LuxuryBanner() {
  return (
    <section className="relative w-full h-[50vh] min-h-[300px] flex items-center justify-center overflow-hidden font-sans border-b border-border">
      {/* Background Image */}
      <div className="absolute inset-0">
        <img
          src="https://images.unsplash.com/photo-1473496169904-658ba7c44d8a?auto=format&fit=crop&w=1200&q=80"
          alt="Luxury Eyewear Lifestyle"
          className="w-full h-full object-cover select-none pointer-events-none"
        />
        <div className="absolute inset-0 bg-black/60 backdrop-blur-[1px]" />
      </div>

      {/* Narrative */}
      <div className="relative z-10 text-center max-w-xl px-6 text-white animate-fade-in">
        <span className="text-[10px] text-accent uppercase font-bold tracking-widest block mb-3">
          Limited Edition Releases
        </span>
        <h2 className="text-3xl md:text-5xl font-serif font-bold text-white mb-4 tracking-wide leading-normal">
          Uncompromised Luxury
        </h2>
        <p className="text-xs md:text-sm text-gray-300 leading-relaxed mb-8 max-w-md mx-auto">
          Frames machined from single blocks of Japanese titanium. Complete with 18k yellow gold platings and custom anti-glare polarization.
        </p>
        <Link to="/shop?tag=luxury" className="btn-primary inline-block text-xs uppercase tracking-widest font-bold">
          Explore The Collection
        </Link>
      </div>
    </section>
  );
}
