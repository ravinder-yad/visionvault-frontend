import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { heroBanners } from '../../data/banners';
import { IoChevronBackOutline, IoChevronForwardOutline, IoSparklesOutline, IoHeartOutline } from 'react-icons/io5';

export default function Hero() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [direction, setDirection] = useState(1); // 1 = forward, -1 = backward

  useEffect(() => {
    const timer = setInterval(() => {
      handleNext();
    }, 7000);
    return () => clearInterval(timer);
  }, []);

  const handleNext = () => {
    setDirection(1);
    setCurrentSlide((prev) => (prev + 1) % heroBanners.length);
  };

  const handlePrev = () => {
    setDirection(-1);
    setCurrentSlide((prev) => (prev - 1 + heroBanners.length) % heroBanners.length);
  };

  const slide = heroBanners[currentSlide];

  // Animation variants
  const slideVariants = {
    enter: (dir) => ({
      opacity: 0,
      x: dir > 0 ? 100 : -100,
    }),
    center: {
      opacity: 1,
      x: 0,
      transition: {
        duration: 0.6,
        ease: [0.16, 1, 0.3, 1],
      },
    },
    exit: (dir) => ({
      opacity: 0,
      x: dir > 0 ? -100 : 100,
      transition: {
        duration: 0.4,
        ease: [0.16, 1, 0.3, 1],
      },
    }),
  };

  return (
    <section className="relative w-full h-auto lg:h-[88vh] py-10 lg:py-0 bg-white overflow-hidden flex items-center border-b border-gray-200 font-sans">
      
      {/* Background Subtle Accent Gradients */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-[400px] h-[400px] bg-accent/3 rounded-full blur-[100px] origin-center" />
        <div className="absolute bottom-1/4 right-1/4 w-[350px] h-[350px] bg-primary/2 rounded-full blur-[80px] origin-center" />
      </div>

      {/* Manual Slide Navigation Arrows (Desktop) */}
      <button
        onClick={handlePrev}
        className="absolute left-6 z-20 w-11 h-11 rounded-full border border-border bg-white/70 hover:bg-white text-primary flex items-center justify-center shadow-sm hover:shadow hover:border-accent transition-all cursor-pointer hidden md:flex"
        aria-label="Previous slide"
      >
        <IoChevronBackOutline size={20} />
      </button>

      <button
        onClick={handleNext}
        className="absolute right-6 z-20 w-11 h-11 rounded-full border border-border bg-white/70 hover:bg-white text-primary flex items-center justify-center shadow-sm hover:shadow hover:border-accent transition-all cursor-pointer hidden md:flex"
      >
        <IoChevronForwardOutline size={20} />
      </button>

      {/* Slide Content Frame */}
      <div className="max-w-7xl mx-auto px-6 w-full h-full relative z-10 flex items-center">
        <AnimatePresence initial={false} custom={direction} mode="wait">
          <motion.div
            key={currentSlide}
            custom={direction}
            variants={slideVariants}
            initial="enter"
            animate="center"
            exit="exit"
            className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center w-full"
          >
            {/* Left Column: Heading Copy (Span 6) */}
            <div className="lg:col-span-6 flex flex-col justify-center order-2 lg:order-1 text-center lg:text-left">
              <div className="inline-flex items-center gap-1.5 self-center lg:self-start bg-accent/10 border border-accent/20 px-3 py-1 rounded-full mb-4">
                <IoSparklesOutline size={12} className="text-accent animate-pulse" />
                <span className="text-[9px] font-black tracking-widest text-accent uppercase">
                  {slide.title}
                </span>
              </div>

              <h1 className="text-4xl md:text-6xl font-serif font-black leading-tight text-primary mb-4 tracking-tight">
                {slide.subtitle}
              </h1>

              <p className="text-xs md:text-sm text-gray-500 max-w-md leading-relaxed mb-8 mx-auto lg:mx-0">
                {slide.description}
              </p>

              <div className="flex flex-wrap items-center justify-center lg:justify-start gap-3">
                <Link to={slide.primaryBtnLink} className="btn-primary text-[10px] sm:text-xs uppercase tracking-widest px-4 sm:px-6 py-2.5 sm:py-3.5">
                  {slide.primaryBtnText}
                </Link>
                <Link to={slide.secondaryBtnLink} className="btn-secondary text-[10px] sm:text-xs uppercase tracking-widest px-4 sm:px-6 py-2.5 sm:py-3.5">
                  {slide.secondaryBtnText}
                </Link>
              </div>
            </div>

            {/* Right Column: Visual Product and Floating Cards (Span 6) */}
            <div className="lg:col-span-6 order-1 lg:order-2 flex items-center justify-center relative h-[280px] sm:h-[350px] lg:h-[450px]">
              
              {/* Gold backing blob shape */}
              <div className="absolute inset-0 flex items-center justify-center z-0">
                <div className="w-[260px] h-[260px] sm:w-[320px] sm:h-[320px] lg:w-[380px] lg:h-[380px] bg-accent/5 rounded-full scale-90" />
              </div>

              {/* Product Image */}
              <div className="relative z-10 w-full max-w-[280px] sm:max-w-[360px] h-full flex items-center justify-center">
                <img
                  src={slide.image}
                  alt={slide.subtitle}
                  className="max-h-[180px] sm:max-h-[240px] lg:max-h-[290px] w-auto object-contain mix-blend-multiply transition-transform duration-700 hover:scale-105 select-none pointer-events-none"
                />
              </div>

              {/* Floating Card 1: Top Right */}
              <motion.div
                animate={{ y: [0, -8, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
                className="absolute top-4 right-4 sm:right-10 lg:right-16 z-20 bg-white/90 backdrop-blur-sm border border-border px-3 py-2 rounded-xl shadow-md hidden sm:flex items-center gap-2"
              >
                <div className="w-6 h-6 bg-accent/15 rounded-full flex items-center justify-center text-accent">
                  <IoSparklesOutline size={12} />
                </div>
                <div className="text-left font-sans">
                  <span className="text-[8px] font-black text-gray-400 block uppercase tracking-wider">Premium Tech</span>
                  <span className="text-[10px] font-bold text-primary block">Japanese Titanium</span>
                </div>
              </motion.div>

              {/* Floating Card 2: Bottom Left */}
              <motion.div
                animate={{ y: [0, 8, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
                className="absolute bottom-4 left-4 sm:left-10 lg:left-12 z-20 bg-white/90 backdrop-blur-sm border border-border px-3 py-2 rounded-xl shadow-md hidden sm:flex items-center gap-2"
              >
                <div className="w-6 h-6 bg-primary/10 rounded-full flex items-center justify-center text-primary">
                  <IoHeartOutline size={12} />
                </div>
                <div className="text-left font-sans">
                  <span className="text-[8px] font-black text-gray-400 block uppercase tracking-wider">Craftsmanship</span>
                  <span className="text-[10px] font-bold text-primary block">Italian Block Acetate</span>
                </div>
              </motion.div>

            </div>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Slide indicators at bottom */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex gap-2.5 z-25">
        {heroBanners.map((_, idx) => (
          <button
            key={idx}
            onClick={() => setCurrentSlide(idx)}
            className={`h-1.5 rounded-full transition-all duration-300 cursor-pointer ${
              idx === currentSlide ? 'bg-primary w-6' : 'bg-gray-300 w-1.5'
            }`}
            aria-label={`Go to slide ${idx + 1}`}
          />
        ))}
      </div>

    </section>
  );
}
