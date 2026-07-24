import React from 'react';
import {
  IoDiamondOutline,
  IoRocketOutline,
  IoShieldCheckmarkOutline,
  IoSyncOutline,
} from 'react-icons/io5';

const cards = [
  {
    icon: <IoDiamondOutline size={32} />,
    title: 'Premium Quality',
    desc: 'Handcrafted frames from Italian block acetate and Japanese aerospace block titanium.',
  },
  {
    icon: <IoRocketOutline size={32} />,
    title: 'Express Delivery',
    desc: 'Free insured shipping across India. Order dispatch timelines within 24 hours.',
  },
  {
    icon: <IoSyncOutline size={32} />,
    title: 'Easy Returns',
    desc: '30-days return policy. Complete reverse pickup coordinates provided free of charge.',
  },
  {
    icon: <IoShieldCheckmarkOutline size={32} />,
    title: 'Secure Payments',
    desc: 'Fully encrypted secure checkouts supporting UPI, cards, and Cash on Delivery.',
  },
];

export default function WhyUs() {
  return (
    <section className="py-16 px-6 bg-white border-b border-border font-sans">
      <div className="max-w-7xl mx-auto">
        <div className="text-center max-w-lg mx-auto mb-12">
          <span className="text-[10px] text-accent uppercase font-bold tracking-widest block mb-2">
            Brand Values
          </span>
          <h2 className="text-3xl font-serif font-bold text-primary">
            Why VisionVault?
          </h2>
          <div className="h-0.5 w-10 bg-accent mx-auto mt-3" />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {cards.map((card, idx) => (
            <div
              key={idx}
              className="p-8 border border-border bg-light-gray rounded-xl flex flex-col items-center text-center transition-all duration-300 hover:shadow-lg hover:-translate-y-1 hover:border-accent group"
            >
              <div className="text-accent mb-4 transition-transform duration-300 group-hover:scale-110">
                {card.icon}
              </div>
              <h3 className="font-serif font-bold text-sm text-primary mb-2">
                {card.title}
              </h3>
              <p className="text-xs text-gray-500 leading-relaxed">
                {card.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
