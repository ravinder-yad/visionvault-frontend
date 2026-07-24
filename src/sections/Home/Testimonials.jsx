import React from 'react';
import { testimonials } from '../../data/testimonials';
import { Rating } from '@mui/material';

export default function Testimonials() {
  return (
    <section className="py-16 px-6 bg-white border-b border-border font-sans">
      <div className="max-w-7xl mx-auto">
        <div className="text-center max-w-lg mx-auto mb-12">
          <span className="text-[10px] text-accent uppercase font-bold tracking-widest block mb-2">
            Testimonials
          </span>
          <h2 className="text-3xl font-serif font-bold text-primary">
            Customer Journals
          </h2>
          <div className="h-0.5 w-10 bg-accent mx-auto mt-3" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {testimonials.map((t) => (
            <div
              key={t.id}
              className="bg-light-gray border border-border p-6 rounded-xl flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center gap-1 mb-4">
                  <Rating name="read-only" value={t.rating} readOnly size="small" />
                </div>
                <p className="text-sm text-primary leading-relaxed mb-6 font-serif italic">
                  "{t.comment}"
                </p>
              </div>

              <div className="flex items-center gap-3">
                <img
                  src={t.avatar}
                  alt={t.name}
                  className="w-10 h-10 rounded-full object-cover border border-border"
                />
                <div>
                  <h4 className="font-semibold text-primary text-xs">{t.name}</h4>
                  <span className="text-[10px] text-accent uppercase tracking-wider block">
                    {t.role}
                  </span>
                  <span className="text-[9px] text-gray-400 block mt-0.5">Purchased: {t.product}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
