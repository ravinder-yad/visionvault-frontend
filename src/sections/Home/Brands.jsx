import React from 'react';
import MarqueeComponent from 'react-fast-marquee';
import { brands } from '../../data/brands';

// Resolve CJS double-default module wrapper under Vite dev / ESM imports
const Marquee = (() => {
  if (!MarqueeComponent) return null;
  if (MarqueeComponent.$$typeof || typeof MarqueeComponent === 'string' || typeof MarqueeComponent === 'function') {
    return MarqueeComponent;
  }
  if (MarqueeComponent.default) {
    if (MarqueeComponent.default.$$typeof || typeof MarqueeComponent.default === 'function') {
      return MarqueeComponent.default;
    }
    if (MarqueeComponent.default.default) {
      return MarqueeComponent.default.default;
    }
  }
  return MarqueeComponent;
})();

// Vector typography SVGs that mimic the actual luxury logos without hotlink issues
const BrandLogo = ({ id, name }) => {
  switch (id) {
    case 'rayban':
      return (
        <svg viewBox="0 0 160 40" className="h-8 w-auto text-primary/45 hover:text-primary transition-all duration-300" fill="currentColor">
          <text x="50%" y="68%" textAnchor="middle" fontFamily="'Georgia', serif" fontStyle="italic" fontWeight="bold" fontSize="23">
            Ray·Ban
          </text>
        </svg>
      );
    case 'oakley':
      return (
        <svg viewBox="0 0 160 40" className="h-8 w-auto text-primary/45 hover:text-primary transition-all duration-300" fill="currentColor">
          <ellipse cx="28" cy="20" rx="14" ry="8" fill="none" stroke="currentColor" strokeWidth="2.5" />
          <text x="100" y="27" textAnchor="middle" fontFamily="'Impact', 'Arial Black', sans-serif" fontWeight="900" fontSize="19" fontStyle="italic" letterSpacing="0.05em">
            OAKLEY
          </text>
        </svg>
      );
    case 'gucci':
      return (
        <svg viewBox="0 0 160 40" className="h-8 w-auto text-primary/45 hover:text-primary transition-all duration-300" fill="currentColor">
          <text x="50%" y="64%" textAnchor="middle" fontFamily="'Times New Roman', Didot, serif" fontSize="21" letterSpacing="0.25em">
            GUCCI
          </text>
        </svg>
      );
    case 'prada':
      return (
        <svg viewBox="0 0 160 40" className="h-8 w-auto text-primary/45 hover:text-primary transition-all duration-300" fill="currentColor">
          <text x="50%" y="64%" textAnchor="middle" fontFamily="'Times New Roman', Didot, serif" fontWeight="bold" fontSize="21" letterSpacing="0.28em">
            PRADA
          </text>
        </svg>
      );
    case 'carrera':
      return (
        <svg viewBox="0 0 160 40" className="h-8 w-auto text-primary/45 hover:text-primary transition-all duration-300" fill="currentColor">
          <text x="50%" y="65%" textAnchor="middle" fontFamily="'Helvetica Neue', Arial, sans-serif" fontWeight="900" fontSize="20" fontStyle="italic" letterSpacing="0.05em">
            CARRERA
          </text>
          <line x1="22" y1="30" x2="138" y2="30" stroke="currentColor" strokeWidth="2" />
        </svg>
      );
    case 'gentlemonster':
      return (
        <svg viewBox="0 0 200 40" className="h-8 w-auto text-primary/45 hover:text-primary transition-all duration-300" fill="currentColor">
          <text x="50%" y="62%" textAnchor="middle" fontFamily="'Helvetica Neue', Arial, sans-serif" fontWeight="300" fontSize="12" letterSpacing="0.32em">
            GENTLE MONSTER
          </text>
        </svg>
      );
    default:
      return <span className="font-bold tracking-widest text-xs uppercase text-gray-400">{name}</span>;
  }
};

export default function Brands() {
  return (
    <section className="py-12 bg-white border-b border-border overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 mb-8 text-center">
        <span className="text-[10px] text-accent uppercase font-bold tracking-widest block mb-2 font-sans">
          Authorized Retailer
        </span>
        <h3 className="text-xs font-sans font-bold text-primary uppercase tracking-widest">
          Premium Brand Partnerships
        </h3>
        <div className="h-[1px] w-8 bg-accent mx-auto mt-2" />
      </div>

      <div className="w-full py-4 bg-[#F8F8F8] border-y border-border">
        <Marquee speed={30} gradient={true} gradientWidth={80} autoFill={true}>
          {brands.map((brand) => (
            <div
              key={brand.id}
              className="mx-12 flex items-center justify-center h-12 select-none"
            >
              <BrandLogo id={brand.id} name={brand.name} />
            </div>
          ))}
        </Marquee>
      </div>
    </section>
  );
}
