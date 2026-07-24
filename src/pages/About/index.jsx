import React from 'react';
import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  IoDiamondOutline,
  IoRocketOutline,
  IoSyncOutline,
  IoShieldCheckmarkOutline,
  IoCheckmarkCircleOutline,
  IoSparklesOutline,
  IoArrowForwardOutline
} from 'react-icons/io5';

// Why us cards details
const whyUsCards = [
  {
    title: 'Premium Quality',
    desc: 'Handcrafted frames engineered from Italian block acetate and Japanese raw beta-titanium.',
    icon: <IoDiamondOutline size={28} className="text-accent" />,
  },
  {
    title: 'Express Delivery',
    desc: 'Free insured shipping across India. Order dispatch timelines within 24 hours.',
    icon: <IoRocketOutline size={28} className="text-accent" />,
  },
  {
    title: 'Easy Returns',
    desc: '30-days reverse pickup policy. Hassle-free exchanges or complete refunds.',
    icon: <IoSyncOutline size={28} className="text-accent" />,
  },
  {
    title: 'Secure Payments',
    desc: 'Fully encrypted Secure Socket Layer checkout supporting UPI, cards, and COD.',
    icon: <IoShieldCheckmarkOutline size={28} className="text-accent" />,
  },
];

export default function About() {
  return (
    <>
      <Helmet>
        <title>Our Story | Premium Handcrafted Eyewear | VisionVault</title>
        <meta
          name="description"
          content="Learn about VisionVault's dedication to premium eyewear craftsmanship. Engineered comfort, Japanese titanium, and cotton-based acetates."
        />
      </Helmet>

      <div className="font-sans text-primary bg-white">
        
        {/* SECTION 1: HERO ABOUT */}
        <section className="relative w-full min-h-[70vh] flex items-center border-b border-border py-16 px-6 overflow-hidden bg-gradient-to-br from-light-gray via-white to-white">
          {/* Subtle gold background glow */}
          <div className="absolute top-1/4 left-1/3 w-[300px] h-[300px] bg-accent/3 rounded-full blur-[100px] pointer-events-none" />

          <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center w-full relative z-10">
            {/* Left side text */}
            <div className="lg:col-span-6 space-y-6 text-center lg:text-left">
              <span className="text-[10px] text-accent bg-accent/10 border border-accent/20 uppercase font-black tracking-widest px-3 py-1 rounded-full inline-block">
                About VisionVault
              </span>
              <h1 className="text-4xl md:text-6xl font-serif font-black text-primary leading-tight tracking-tight">
                Crafting Clear Vision,<br />
                <span className="text-accent">Designed for Everyday Life</span>
              </h1>
              <p className="text-xs md:text-sm text-gray-500 max-w-md leading-relaxed mx-auto lg:mx-0">
                Premium eyewear that combines comfort, durability and timeless style. Engineered for digital focus and daily confidence.
              </p>
              <div className="pt-2 flex justify-center lg:justify-start">
                <Link to="/shop" className="btn-primary inline-flex items-center gap-2 text-xs uppercase tracking-widest font-bold">
                  <span>Shop Collection</span>
                  <IoArrowForwardOutline size={14} />
                </Link>
              </div>
            </div>

            {/* Right side image */}
            <div className="lg:col-span-6 flex justify-center relative">
              <div className="w-[280px] h-[280px] sm:w-[350px] sm:h-[350px] bg-accent/5 rounded-full absolute z-0" />
              
              <img
                src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=500&q=80"
                alt="VisionVault lifestyle"
                className="max-h-[300px] sm:max-h-[380px] w-auto object-cover rounded-2xl border border-border shadow-lg relative z-10 select-none pointer-events-none"
              />

              {/* Floating Glass effect card */}
              <motion.div
                animate={{ y: [0, -8, 0] }}
                transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
                className="absolute top-8 right-6 lg:right-12 z-20 bg-white/80 backdrop-blur-md border border-border px-4 py-3 rounded-2xl shadow-md hidden sm:flex items-center gap-2.5"
              >
                <IoSparklesOutline className="text-accent animate-pulse" size={16} />
                <div className="text-left">
                  <span className="text-[8px] font-black text-gray-400 block uppercase tracking-wider">Vision Shield</span>
                  <span className="text-[10px] font-bold text-primary block">Blue Cut Lenses</span>
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* STATS ROW (PREMIUM TOUCH) */}
        <section className="bg-light-gray border-b border-border py-12 px-6">
          <div className="max-w-7xl mx-auto grid grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { stat: '10,000+', label: '👓 Happy Customers' },
              { stat: '4.9/5.0', label: '⭐ Average Rating' },
              { stat: '500+', label: '🛍️ Premium Frames' },
              { stat: 'Insured', label: '🚚 Delivery Across India' }
            ].map((item, idx) => (
              <div key={idx} className="text-center font-sans">
                <span className="text-2xl md:text-3xl font-bold font-sans text-primary block mb-1">
                  {item.stat}
                </span>
                <span className="text-[10px] text-gray-400 uppercase font-black tracking-widest block">
                  {item.label}
                </span>
              </div>
            ))}
          </div>
        </section>

        {/* SECTION 2: OUR STORY */}
        <section className="py-20 px-6 bg-white border-b border-border">
          <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            {/* Left Image */}
            <div className="lg:col-span-6 flex justify-center">
              <div className="relative rounded-3xl overflow-hidden border border-border max-w-md shadow-sm aspect-square bg-light-gray">
                <img
                  src="https://images.unsplash.com/photo-1591076482161-42ce6da69f67?auto=format&fit=crop&w=600&q=80"
                  alt="Eyewear artisan workshop"
                  className="w-full h-full object-cover select-none"
                />
              </div>
            </div>

            {/* Right Story content */}
            <div className="lg:col-span-6 space-y-6">
              <div className="flex items-center gap-1 text-accent font-black tracking-widest text-[9px] uppercase">
                <span>Authentic Craft</span>
              </div>
              <h2 className="text-3xl font-serif font-black text-primary leading-tight tracking-tight">
                Our Story
              </h2>
              <p className="text-xs md:text-sm text-gray-500 leading-relaxed">
                VisionVault was created with one goal—to make premium handcrafted eyewear accessible to everyone. We cut out optical middlemen markups to deliver lightweight, highly-durable frames directly to your screen.
              </p>
              <p className="text-xs md:text-sm text-gray-500 leading-relaxed">
                From stylish everyday block acetates to advanced titanium blue-light protective screen blockers, every product in our catalog is engineered with strict quality inspection parameters. We believe eyewear is more than vision correction—it is an extension of your creative personality.
              </p>

              {/* Specifications check marks */}
              <div className="grid grid-cols-2 gap-4 text-xs font-bold pt-4 border-t border-border">
                {[
                  { text: 'Premium Materials' },
                  { text: 'Lightweight Frames' },
                  { text: 'UV Protection' },
                  { text: 'Trusted Quality' }
                ].map((spec, idx) => (
                  <div key={idx} className="flex items-center gap-2">
                    <IoCheckmarkCircleOutline className="text-accent" size={18} />
                    <span>{spec.text}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 3: WHY CHOOSE VISIONVAULT */}
        <section className="py-20 px-6 bg-white">
          <div className="max-w-7xl mx-auto">
            {/* Header */}
            <div className="text-center max-w-lg mx-auto mb-16">
              <span className="text-[10px] text-accent uppercase font-bold tracking-widest block mb-2">
                Brand Core
              </span>
              <h2 className="text-3xl font-serif font-black text-primary">
                Why Customers Choose Us
              </h2>
              <div className="h-0.5 w-10 bg-accent mx-auto mt-3" />
            </div>

            {/* Why Us Cards Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {whyUsCards.map((card, idx) => (
                <div
                  key={idx}
                  className="p-8 border border-border bg-light-gray rounded-2xl flex flex-col items-center text-center justify-between hover:shadow-lg hover:-translate-y-1 hover:border-accent transition-all duration-300 group"
                >
                  <div className="mb-4 text-accent transition-transform duration-300 group-hover:scale-110">
                    {card.icon}
                  </div>
                  <div>
                    <h3 className="font-bold text-sm text-primary mb-2">
                      {card.title}
                    </h3>
                    <p className="text-[11px] text-gray-500 leading-relaxed">
                      {card.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

      </div>
    </>
  );
}
