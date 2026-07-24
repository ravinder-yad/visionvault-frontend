import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function BrandLoader() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 1600); // 1.6s load cycle
    return () => clearTimeout(timer);
  }, []);

  return (
    <AnimatePresence>
      {loading && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.5, ease: 'easeInOut' }}
          className="fixed inset-0 z-50 bg-primary flex flex-col items-center justify-center font-serif text-white select-none pointer-events-none"
        >
          <div className="text-center">
            <motion.h1
              initial={{ opacity: 0, letterSpacing: '0.15em' }}
              animate={{ opacity: 1, letterSpacing: '0.25em' }}
              transition={{ duration: 1.2, ease: 'easeOut' }}
              className="text-3xl md:text-5xl font-black text-white mb-4 tracking-widest uppercase"
            >
              VISIONVAULT
            </motion.h1>
            <motion.div
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ delay: 0.3, duration: 0.8, ease: 'easeInOut' }}
              className="h-0.5 w-16 bg-accent mx-auto origin-center"
            />
            <motion.span
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.6 }}
              transition={{ delay: 0.8, duration: 0.5 }}
              className="text-[10px] uppercase font-sans tracking-widest text-gray-400 block mt-4"
            >
              Curated Eyewear
            </motion.span>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
