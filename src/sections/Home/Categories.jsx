import React from 'react';
import { Link } from 'react-router-dom';
import { categories } from '../../data/categories';
import { IoArrowForwardOutline } from 'react-icons/io5';

export default function Categories() {
  return (
    <section className="py-16 px-6 bg-white border-b border-border font-sans">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center max-w-lg mx-auto mb-12">
          <span className="text-[10px] text-accent uppercase font-bold tracking-widest block mb-2">
            Curated Collections
          </span>
          <h2 className="text-3xl font-serif font-black text-primary">
            Curated Collections
          </h2>
          <div className="h-0.5 w-10 bg-accent mx-auto mt-3" />
        </div>

        {/* 5-Column Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6">
          {categories.map((cat) => (
            <Link
              key={cat.id}
              to={`/shop?category=${cat.slug}`}
              className="group flex flex-col items-center text-center"
            >
              {/* Image box */}
              <div className="w-full aspect-square overflow-hidden rounded-2xl bg-light-gray mb-4 border border-border transition-all duration-300 group-hover:border-accent group-hover:shadow-md relative">
                <img
                  src={cat.image}
                  alt={cat.name}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105 select-none pointer-events-none"
                />
                {/* Overlay transition */}
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/5 transition-colors duration-300" />
              </div>
              
              {/* Text */}
              <h3 className="font-serif font-bold text-sm text-primary group-hover:text-accent transition-colors flex items-center gap-1 justify-center">
                <span>{cat.name}</span>
              </h3>
              <span className="text-[10px] text-gray-400 font-semibold tracking-wide uppercase mt-1">
                {cat.count} Frames
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
